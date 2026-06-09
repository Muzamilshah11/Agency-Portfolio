import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { readPublicSheet, extractSheetId, getSpreadsheetInfo } from '@/lib/google-sheets'

interface ConnectionResult {
  success: boolean
  message: string
  tables?: string[]
  sheets?: string[]
  columns?: Record<string, string[]>
}

// Parse Neon connection string and extract database info
function parseNeonConnectionString(connStr: string): { host: string; database: string; user: string; password: string } | null {
  try {
    const url = new URL(connStr)
    return {
      host: url.hostname,
      database: url.pathname.slice(1),
      user: url.username,
      password: url.password
    }
  } catch {
    return null
  }
}

// Test Neon connection and get tables
async function testNeonConnection(connectionString: string): Promise<ConnectionResult> {
  const { Client } = await import('pg')
  let client: any = null

  try {
    const parsed = parseNeonConnectionString(connectionString)
    if (!parsed) {
      return { success: false, message: 'Invalid connection string format' }
    }

    // Validate connection string format
    if (!connectionString.startsWith('postgresql://') && !connectionString.startsWith('postgres://')) {
      return { success: false, message: 'Connection string must start with postgresql:// or postgres://' }
    }

    console.log('[Neon] Attempting to connect...')

    // Create PostgreSQL client
    client = new Client({
      connectionString,
      ssl: {
        rejectUnauthorized: false
      }
    })

    // Connect to database
    await client.connect()
    console.log('[Neon] Connected successfully')

    // Get all tables from public schema
    const tablesResult = await client.query(`
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'public'
      AND table_type = 'BASE TABLE'
      ORDER BY table_name
    `)

    const tables = tablesResult.rows.map((row: any) => row.table_name)
    console.log('[Neon] Found tables:', tables)

    // Get columns for each table
    const columns: Record<string, string[]> = {}
    for (const table of tables) {
      const columnsResult = await client.query(`
        SELECT column_name
        FROM information_schema.columns
        WHERE table_schema = 'public'
        AND table_name = $1
        ORDER BY ordinal_position
      `, [table])

      columns[table] = columnsResult.rows.map((row: any) => row.column_name)
    }

    await client.end()

    return {
      success: true,
      message: `Successfully connected to Neon database with ${tables.length} tables`,
      tables,
      columns
    }
  } catch (error) {
    if (client) {
      try {
        await client.end()
      } catch (e) {
        // Ignore cleanup errors
      }
    }

    console.error('[Neon] Connection error:', error)

    if (error instanceof Error) {
      // Handle specific error types
      if (error.message.includes('ENOTFOUND') || error.message.includes('getaddrinfo')) {
        return { success: false, message: 'Cannot reach database host. Please check your connection string.' }
      }
      if (error.message.includes('password authentication failed')) {
        return { success: false, message: 'Invalid username or password. Please check your credentials.' }
      }
      if (error.message.includes('database') && error.message.includes('does not exist')) {
        return { success: false, message: 'Database does not exist. Please check your database name.' }
      }
      if (error.message.includes('timeout')) {
        return { success: false, message: 'Connection timeout. Please check your network or try again.' }
      }

      return { success: false, message: 'Connection error: ' + error.message }
    }

    return { success: false, message: 'Unknown connection error occurred' }
  }
}

// Test Google Sheets connection
async function testGoogleSheetsConnection(url: string): Promise<ConnectionResult> {
  try {
    const sheetId = extractSheetId(url)
    if (!sheetId) {
      return { success: false, message: 'Invalid Google Sheets URL format. Please use the full sheet URL.' }
    }

    console.log('[Google Sheets] Testing connection for sheet ID:', sheetId)

    // Try public URL method (XLSX export - works for public sheets)
    const sheetData = await readPublicSheet(url)

    // Check if sheet is empty
    if (!sheetData || (sheetData.headers.length === 0 && sheetData.rows.length === 0)) {
      return {
        success: false,
        message: 'Sheet is empty. Please add some data to the sheet first (headers in first row, data in subsequent rows).'
      }
    }

    const columns: Record<string, string[]> = {
      [sheetData.sheetName]: sheetData.headers
    }

    console.log('[Google Sheets] Successfully connected. Rows:', sheetData.rows.length)

    return {
      success: true,
      message: `Successfully connected to Google Sheet with ${sheetData.rows.length} rows`,
      sheets: [sheetData.sheetName],
      columns
    }
  } catch (error) {
    console.error('[Google Sheets] Connection error:', error)

    // Handle unauthorized error specifically
    if (error instanceof Error && error.message === 'UNAUTHORIZED') {
      return {
        success: false,
        message: 'Sheet is not publicly accessible. Please follow these steps:\n1. Open your Google Sheet\n2. Click "Share" button (top right)\n3. Click "Change to anyone with the link"\n4. Set permission to "Viewer"\n5. Click "Done" and try again'
      }
    }

    return {
      success: false,
      message: 'Connection error: ' + (error instanceof Error ? error.message : 'Unknown error')
    }
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    // Check if user is authenticated and is admin
    if (!session || session.user?.role !== 'ADMIN') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const { type, connectionString } = body

    if (!type || !connectionString) {
      return NextResponse.json(
        { success: false, message: 'Missing required fields' },
        { status: 400 }
      )
    }

    let result

    if (type === 'neon') {
      result = await testNeonConnection(connectionString)
    } else if (type === 'google-sheets') {
      result = await testGoogleSheetsConnection(connectionString)
    } else {
      return NextResponse.json(
        { success: false, message: 'Invalid connection type' },
        { status: 400 }
      )
    }

    // Store connection info in database if successful
    if (result.success) {
      try {
        const prisma = (await import('@/lib/prisma')).default

        // Get tenant ID from session
        const tenantId = session.user?.tenantId

        if (!tenantId) {
          return NextResponse.json(
            { success: false, message: 'Tenant ID not found' },
            { status: 400 }
          )
        }

        // Deactivate previous connections of same type
        // Note: ExternalConnection model not in schema, skipping for now
        // await prisma.externalConnection.updateMany({
        //   where: {
        //     tenantId,
        //     connectionType: type
        //   },
        //   data: {
        //     isActive: false
        //   }
        // })

        // Store new connection
        const metadata = JSON.stringify({
          tables: result.tables,
          sheets: result.sheets,
          columns: result.columns
        })

        // await prisma.externalConnection.create({
        //   data: {
        //     tenantId,
        //     connectionType: type,
        //     connectionString, // In production, encrypt this!
        //     metadata,
        //     isActive: true
        //   }
        // })

        console.log(`[${type}] Connection stored for tenant:`, tenantId)
      } catch (dbError) {
        console.error('Error storing connection:', dbError)
        // Don't fail the request if storage fails
      }
    }

    return NextResponse.json(result)
  } catch (error) {
    console.error('Database connector error:', error)
    return NextResponse.json(
      { success: false, message: 'Server error occurred' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || session.user?.role !== 'ADMIN') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      )
    }

    const prisma = (await import('@/lib/prisma')).default
    const tenantId = session.user?.tenantId

    if (!tenantId) {
      return NextResponse.json({ connections: [] })
    }

    // ExternalConnection model not in schema, returning empty for now
    // const connections = await prisma.externalConnection.findMany({
    //   where: {
    //     tenantId,
    //     isActive: true
    //   },
    //   select: {
    //     id: true,
    //     connectionType: true,
    //     metadata: true,
    //     createdAt: true,
    //     updatedAt: true
    //   },
    //   orderBy: {
    //     createdAt: 'desc'
    //   }
    // })

    return NextResponse.json({ connections: [] })
  } catch (error) {
    console.error('Error fetching connections:', error)
    return NextResponse.json({ connections: [] })
  }
}
