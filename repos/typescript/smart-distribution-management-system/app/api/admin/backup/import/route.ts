import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import * as XLSX from 'xlsx'
import { hash } from 'bcryptjs'

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const formData = await req.formData()
    const file = formData.get('file') as File
    const type = formData.get('type') as string

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    const buffer = await file.arrayBuffer()
    const workbook = XLSX.read(buffer, { type: 'buffer' })

    let imported = 0
    let skipped = 0

    if (type === 'distributors') {
      const sheet = workbook.Sheets[workbook.SheetNames[0]]
      const data = XLSX.utils.sheet_to_json(sheet)

      for (const row of data as any[]) {
        try {
          const hashedPassword = await hash('password123', 10)

          await prisma.user.create({
            data: {
              id: `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
              name: row.Name || row.name,
              email: row.Email || row.email,
              phone: row.Phone || row.phone,
              password: hashedPassword,
              role: 'DISTRIBUTOR',
              tenantId: session.user.tenantId,
              updatedAt: new Date(),
              Distributor: {
                create: {
                  id: `dist-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
                  tenantId: session.user.tenantId,
                  isActive: (row.Active || row.active || 'Yes') === 'Yes',
                  updatedAt: new Date()
                }
              }
            }
          })
          imported++
        } catch (err) {
          skipped++
          console.error('Skip row:', err)
        }
      }
    } else if (type === 'shops') {
      const sheet = workbook.Sheets[workbook.SheetNames[0]]
      const data = XLSX.utils.sheet_to_json(sheet)

      for (const row of data as any[]) {
        try {
          await prisma.shop.create({
            data: {
              id: `shop-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
              name: row.Name || row.name,
              ownerName: row.Owner || row.ownerName || row.owner,
              phone: row.Phone || row.phone,
              address: row.Address || row.address,
              currentBalance: parseFloat(row.Balance || row.balance || '0'),
              tenantId: session.user.tenantId,
              updatedAt: new Date()
            }
          })
          imported++
        } catch (err) {
          skipped++
          console.error('Skip row:', err)
        }
      }
    } else if (type === 'visits') {
      const sheet = workbook.Sheets[workbook.SheetNames[0]]
      const data = XLSX.utils.sheet_to_json(sheet)

      for (const row of data as any[]) {
        try {
          await prisma.visit.create({
            data: {
              id: `visit-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
              shopId: row['Shop ID'] || row.shopId,
              distributorId: row['Distributor ID'] || row.distributorId,
              visitedAt: new Date(row.Date || row.date),
              latitude: 0,
              longitude: 0,
              notes: row.Notes || row.notes || ''
            }
          })
          imported++
        } catch (err) {
          skipped++
          console.error('Skip row:', err)
        }
      }
    } else if (type === 'ledger') {
      const sheet = workbook.Sheets[workbook.SheetNames[0]]
      const data = XLSX.utils.sheet_to_json(sheet)

      for (const row of data as any[]) {
        try {
          await prisma.ledgerEntry.create({
            data: {
              id: `ledger-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
              shopId: row['Shop ID'] || row.shopId,
              distributorId: row['Distributor ID'] || row.distributorId,
              recordedById: session.user.id,
              createdAt: new Date(row.Date || row.date),
              amountDue: parseFloat(row['Amount Due'] || row.amountDue || '0'),
              cashReceived: parseFloat(row['Cash Received'] || row.cashReceived || '0'),
              balance: parseFloat(row.Balance || row.balance || '0'),
              description: row.Description || row.description || ''
            }
          })
          imported++
        } catch (err) {
          skipped++
          console.error('Skip row:', err)
        }
      }
    }

    return NextResponse.json({
      success: true,
      imported,
      skipped,
      message: `Successfully imported ${imported} records. ${skipped} records skipped.`
    })
  } catch (error) {
    console.error('Import error:', error)
    return NextResponse.json({ error: 'Import failed' }, { status: 500 })
  }
}
