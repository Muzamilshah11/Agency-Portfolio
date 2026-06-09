import { google } from 'googleapis'
import * as XLSX from 'xlsx'

export interface SheetData {
  sheetName: string
  headers: string[]
  rows: any[][]
}

export interface SheetInfo {
  spreadsheetId: string
  title: string
  sheets: string[]
}

// Extract sheet ID from URL
export function extractSheetId(url: string): string | null {
  const patterns = [
    /\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/,
    /^([a-zA-Z0-9-_]+)$/
  ]

  for (const pattern of patterns) {
    const match = url.match(pattern)
    if (match) return match[1]
  }

  return null
}

// Initialize Google Sheets API client
function getGoogleSheetsClient() {
  const auth = new google.auth.GoogleAuth({
    credentials: process.env.GOOGLE_SERVICE_ACCOUNT_KEY
      ? JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_KEY)
      : undefined,
    scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly']
  })

  return google.sheets({ version: 'v4', auth })
}

// Get spreadsheet info
export async function getSpreadsheetInfo(spreadsheetId: string): Promise<SheetInfo | null> {
  try {
    const sheets = getGoogleSheetsClient()

    const response = await sheets.spreadsheets.get({
      spreadsheetId,
      fields: 'spreadsheetId,properties.title,sheets.properties.title'
    })

    if (!response.data) return null

    return {
      spreadsheetId: response.data.spreadsheetId || spreadsheetId,
      title: response.data.properties?.title || 'Untitled',
      sheets: response.data.sheets?.map(s => s.properties?.title || 'Sheet1') || []
    }
  } catch (error) {
    console.error('Error getting spreadsheet info:', error)
    return null
  }
}

// Read data from a specific sheet
export async function readSheetData(
  spreadsheetId: string,
  sheetName: string = 'Sheet1'
): Promise<SheetData | null> {
  try {
    const sheets = getGoogleSheetsClient()

    const response = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: `${sheetName}!A1:ZZ`,
    })

    const rows = response.data.values || []

    if (rows.length === 0) {
      return {
        sheetName,
        headers: [],
        rows: []
      }
    }

    const headers = rows[0] as string[]
    const dataRows = rows.slice(1)

    return {
      sheetName,
      headers,
      rows: dataRows
    }
  } catch (error) {
    console.error('Error reading sheet data:', error)
    return null
  }
}

// Read all sheets from spreadsheet
export async function readAllSheets(spreadsheetId: string): Promise<SheetData[]> {
  try {
    const info = await getSpreadsheetInfo(spreadsheetId)
    if (!info) return []

    const allData: SheetData[] = []

    for (const sheetName of info.sheets) {
      const data = await readSheetData(spreadsheetId, sheetName)
      if (data) {
        allData.push(data)
      }
    }

    return allData
  } catch (error) {
    console.error('Error reading all sheets:', error)
    return []
  }
}

// Convert sheet data to JSON objects
export function sheetDataToObjects(data: SheetData): Record<string, any>[] {
  return data.rows.map(row => {
    const obj: Record<string, any> = {}
    data.headers.forEach((header, index) => {
      obj[header] = row[index] || null
    })
    return obj
  })
}

// Public API fallback (no authentication required, but sheet must be public)
export async function readPublicSheet(url: string): Promise<SheetData | null> {
  try {
    const sheetId = extractSheetId(url)
    if (!sheetId) {
      console.error('Invalid sheet ID extracted from URL')
      throw new Error('Invalid Google Sheets URL format')
    }

    console.log('Attempting to read sheet ID:', sheetId)

    // Try XLSX format first (more reliable than CSV)
    const xlsxUrl = `https://docs.google.com/spreadsheets/d/${sheetId}/export?format=xlsx`

    const response = await fetch(xlsxUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Accept': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      },
      redirect: 'follow'
    })

    console.log('Response status:', response.status)
    console.log('Response headers:', Object.fromEntries(response.headers.entries()))

    // Check for specific error responses
    if (!response.ok) {
      if (response.status === 401 || response.status === 403) {
        console.error('Sheet is not publicly accessible. Status:', response.status)
        throw new Error('UNAUTHORIZED')
      }
      console.error('Failed to fetch sheet. Status:', response.status)
      throw new Error(`Failed to access sheet (Status: ${response.status})`)
    }

    const buffer = await response.arrayBuffer()
    console.log('Buffer size:', buffer.byteLength)

    if (buffer.byteLength === 0) {
      console.error('Empty response from Google Sheets')
      throw new Error('Sheet returned empty data')
    }

    // Parse XLSX
    const workbook = XLSX.read(buffer, { type: 'array' })
    if (!workbook.SheetNames || workbook.SheetNames.length === 0) {
      console.error('No sheets found in workbook')
      throw new Error('No sheets found in the spreadsheet')
    }

    const sheetName = workbook.SheetNames[0]
    const worksheet = workbook.Sheets[sheetName]
    if (!worksheet) {
      console.error('Worksheet not found')
      throw new Error('Could not read worksheet data')
    }

    // Convert to JSON to get headers and rows
    const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 }) as any[][]

    console.log('Parsed rows:', jsonData.length)

    // Allow empty sheets but return with empty data
    const headers = jsonData.length > 0
      ? (jsonData[0] || []).map(h => String(h || '').trim()).filter(h => h !== '')
      : []

    const rows = jsonData.length > 1
      ? jsonData.slice(1)
          .filter(row => row && row.length > 0) // Filter out completely empty rows
          .map(row =>
            row.map(cell => cell === undefined || cell === null ? '' : String(cell).trim())
          )
      : []

    console.log('Headers:', headers)
    console.log('Data rows:', rows.length)

    return {
      sheetName,
      headers,
      rows
    }
  } catch (error) {
    if (error instanceof Error && error.message === 'UNAUTHORIZED') {
      throw error
    }
    console.error('Error reading public sheet:', error)
    throw error instanceof Error ? error : new Error('Unknown error occurred')
  }
}
