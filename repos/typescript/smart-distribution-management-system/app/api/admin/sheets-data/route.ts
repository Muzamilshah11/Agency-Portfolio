import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { readPublicSheet, sheetDataToObjects } from '@/lib/google-sheets'
import prisma from '@/lib/prisma'

// Fetch data from connected Google Sheet
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || session.user?.role !== 'ADMIN') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      )
    }

    const tenantId = session.user?.tenantId

    if (!tenantId) {
      return NextResponse.json(
        { success: false, message: 'Tenant not found' },
        { status: 400 }
      )
    }

    // Get active Google Sheets connection
    const connection = await prisma.externalConnection.findFirst({
      where: {
        tenantId,
        connectionType: 'google-sheets',
        isActive: true
      }
    })

    if (!connection) {
      return NextResponse.json(
        { success: false, message: 'No active Google Sheets connection found' },
        { status: 404 }
      )
    }

    // Read sheet data
    const sheetData = await readPublicSheet(connection.connectionString)

    if (!sheetData) {
      return NextResponse.json(
        { success: false, error: 'Failed to read sheet data' },
        { status: 400 }
      )
    }

    // Convert to JSON objects
    const data = sheetDataToObjects(sheetData)

    return NextResponse.json({
      success: true,
      sheetName: sheetData.sheetName,
      headers: sheetData.headers,
      data,
      totalRows: data.length
    })
  } catch (error) {
    console.error('Error fetching sheet data:', error)
    return NextResponse.json(
      { success: false, message: 'Server error occurred' },
      { status: 500 }
    )
  }
}

// Import data from Google Sheet to database
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session || session.user?.role !== 'ADMIN') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      )
    }

    const tenantId = session.user?.tenantId

    if (!tenantId) {
      return NextResponse.json(
        { success: false, message: 'Tenant not found' },
        { status: 400 }
      )
    }

    const body = await request.json()
    const { importType } = body // 'shops', 'distributors', etc.

    // Get active Google Sheets connection
    const connection = await prisma.externalConnection.findFirst({
      where: {
        tenantId,
        connectionType: 'google-sheets',
        isActive: true
      }
    })

    if (!connection) {
      return NextResponse.json(
        { success: false, message: 'No active Google Sheets connection found' },
        { status: 404 }
      )
    }

    // Read sheet data
    const sheetData = await readPublicSheet(connection.connectionString)

    if (!sheetData) {
      return NextResponse.json(
        { success: false, error: 'Failed to read sheet data' },
        { status: 400 }
      )
    }

    const data = sheetDataToObjects(sheetData)
    let imported = 0
    let errors = 0

    // Import based on type
    if (importType === 'shops') {
      for (const row of data) {
        try {
          // Map sheet columns to database fields
          await prisma.shop.create({
            data: {
              name: row['Name'] || row['Shop Name'] || 'Unknown',
              ownerName: row['Owner'] || row['Owner Name'] || 'Unknown',
              phone: row['Phone'] || row['Contact'] || null,
              address: row['Address'] || row['Location'] || 'N/A',
              tenantId
            }
          })
          imported++
        } catch (error) {
          console.error('Error importing shop:', error)
          errors++
        }
      }
    }

    return NextResponse.json({
      success: true,
      message: `Imported ${imported} records successfully`,
      imported,
      errors,
      total: data.length
    })
  } catch (error) {
    console.error('Error importing sheet data:', error)
    return NextResponse.json(
      { success: false, message: 'Server error occurred' },
      { status: 500 }
    )
  }
}
