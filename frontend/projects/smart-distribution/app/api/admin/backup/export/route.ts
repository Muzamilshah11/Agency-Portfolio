import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import ExcelJS from 'exceljs'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(req.url)
    const format = searchParams.get('format') || 'excel'
    const type = searchParams.get('type') || 'all'
    const range = searchParams.get('range') || 'month'
    const startDate = searchParams.get('startDate')
    const endDate = searchParams.get('endDate')

    // Calculate date range
    const now = new Date()
    let dateFilter: Date | undefined

    if (range === 'today') {
      dateFilter = new Date(now.setHours(0, 0, 0, 0))
    } else if (range === 'week') {
      dateFilter = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
    } else if (range === 'month') {
      dateFilter = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
    } else if (range === 'custom' && startDate) {
      dateFilter = new Date(startDate)
    }

    // Fetch data based on type
    let data: any = {}

    if (type === 'all' || type === 'distributors') {
      data.distributors = await prisma.distributor.findMany({
        include: {
          User: {
            select: { name: true, email: true, phone: true }
          }
        }
      })
    }

    if (type === 'all' || type === 'shops') {
      data.shops = await prisma.shop.findMany({
        include: {
          ShopAssignment: {
            include: {
              Distributor: {
                include: { User: { select: { name: true } } }
              }
            }
          }
        }
      })
    }

    if (type === 'all' || type === 'visits') {
      data.visits = await prisma.visit.findMany({
        where: dateFilter ? { visitedAt: { gte: dateFilter } } : undefined,
        include: {
          Shop: { select: { name: true } },
          Distributor: { include: { User: { select: { name: true } } } }
        },
        orderBy: { visitedAt: 'desc' }
      })
    }

    if (type === 'all' || type === 'ledger') {
      data.ledger = await prisma.ledgerEntry.findMany({
        where: dateFilter ? { createdAt: { gte: dateFilter } } : undefined,
        include: {
          Shop: { select: { name: true } },
          Distributor: { include: { User: { select: { name: true } } } }
        },
        orderBy: { createdAt: 'desc' }
      })
    }

    // Generate file based on format
    const timestamp = new Date().toISOString().split('T')[0]

    if (format === 'excel') {
      const buffer = await generateExcel(data, type)
      return new NextResponse(buffer as any, {
        headers: {
          'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
          'Content-Disposition': `attachment; filename=backup-${type}-${timestamp}.xlsx`
        }
      })
    } else if (format === 'csv') {
      const csv = generateCSV(data, type)
      return new NextResponse(csv, {
        headers: {
          'Content-Type': 'text/csv',
          'Content-Disposition': `attachment; filename=backup-${type}-${timestamp}.csv`
        }
      })
    } else if (format === 'pdf') {
      const buffer = await generatePDF(data, type)
      return new NextResponse(buffer as any, {
        headers: {
          'Content-Type': 'application/pdf',
          'Content-Disposition': `attachment; filename=backup-${type}-${timestamp}.pdf`
        }
      })
    }

    return NextResponse.json({ error: 'Invalid format' }, { status: 400 })
  } catch (error) {
    console.error('Export error:', error)
    return NextResponse.json({ error: 'Export failed' }, { status: 500 })
  }
}

async function generateExcel(data: any, type: string): Promise<Buffer> {
  const workbook = new ExcelJS.Workbook()

  workbook.creator = 'SDMS'
  workbook.created = new Date()

  // Add sheets based on data type
  if (data.distributors) {
    const sheet = workbook.addWorksheet('Distributors')
    sheet.columns = [
      { header: 'ID', key: 'id', width: 25 },
      { header: 'Name', key: 'name', width: 25 },
      { header: 'Email', key: 'email', width: 30 },
      { header: 'Phone', key: 'phone', width: 15 },
      { header: 'Active', key: 'isActive', width: 12 }
    ]

    const rows = data.distributors.map((d: any) => ({
      id: d.id,
      name: d.user.name,
      email: d.user.email,
      phone: d.user.phone || '-',
      isActive: d.isActive ? 'Yes' : 'No'
    }))
    sheet.addRows(rows)

    // Style header
    sheet.getRow(1).font = { bold: true }
    sheet.getRow(1).fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FFF59E0B' }
    }
  }

  if (data.shops) {
    const sheet = workbook.addWorksheet('Shops')
    sheet.columns = [
      { header: 'ID', key: 'id', width: 25 },
      { header: 'Name', key: 'name', width: 25 },
      { header: 'Owner', key: 'ownerName', width: 25 },
      { header: 'Phone', key: 'phone', width: 15 },
      { header: 'Address', key: 'address', width: 35 },
      { header: 'Balance', key: 'balance', width: 15 },
      { header: 'Distributor', key: 'distributor', width: 25 }
    ]

    const rows = data.shops.map((s: any) => ({
      id: s.id,
      name: s.name,
      ownerName: s.ownerName,
      phone: s.phone || '-',
      address: s.address,
      balance: s.currentBalance,
      distributor: s.assignments[0]?.distributor.user.name || 'Unassigned'
    }))
    sheet.addRows(rows)

    sheet.getRow(1).font = { bold: true }
    sheet.getRow(1).fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FFF59E0B' }
    }
  }

  if (data.visits) {
    const sheet = workbook.addWorksheet('Visits')
    sheet.columns = [
      { header: 'ID', key: 'id', width: 25 },
      { header: 'Shop', key: 'shop', width: 25 },
      { header: 'Distributor', key: 'distributor', width: 25 },
      { header: 'Date', key: 'date', width: 20 },
      { header: 'Notes', key: 'notes', width: 40 }
    ]

    const rows = data.visits.map((v: any) => ({
      id: v.id,
      shop: v.shop.name,
      distributor: v.distributor.user.name,
      date: new Date(v.visitedAt).toLocaleString(),
      notes: v.notes || '-'
    }))
    sheet.addRows(rows)

    sheet.getRow(1).font = { bold: true }
    sheet.getRow(1).fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FFF59E0B' }
    }
  }

  if (data.ledger) {
    const sheet = workbook.addWorksheet('Ledger')
    sheet.columns = [
      { header: 'ID', key: 'id', width: 25 },
      { header: 'Shop', key: 'shop', width: 25 },
      { header: 'Distributor', key: 'distributor', width: 25 },
      { header: 'Date', key: 'date', width: 20 },
      { header: 'Amount Due', key: 'amountDue', width: 15 },
      { header: 'Cash Received', key: 'cashReceived', width: 15 },
      { header: 'Balance', key: 'balance', width: 15 },
      { header: 'Description', key: 'description', width: 40 }
    ]

    const rows = data.ledger.map((l: any) => ({
      id: l.id,
      shop: l.shop.name,
      distributor: l.distributor.user.name,
      date: new Date(l.createdAt).toLocaleString(),
      amountDue: l.amountDue,
      cashReceived: l.cashReceived,
      balance: l.balance,
      description: l.description || '-'
    }))
    sheet.addRows(rows)

    sheet.getRow(1).font = { bold: true }
    sheet.getRow(1).fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FFF59E0B' }
    }
  }

  return await workbook.xlsx.writeBuffer() as any
}

function generateCSV(data: any, type: string): string {
  let csv = ''

  if (data.distributors) {
    csv += 'DISTRIBUTORS\n'
    csv += 'ID,Name,Email,Phone,Active\n'
    data.distributors.forEach((d: any) => {
      csv += `"${d.id}","${d.user.name}","${d.user.email}","${d.user.phone || '-'}","${d.isActive ? 'Yes' : 'No'}"\n`
    })
    csv += '\n'
  }

  if (data.shops) {
    csv += 'SHOPS\n'
    csv += 'ID,Name,Owner,Phone,Address,Balance,Distributor\n'
    data.shops.forEach((s: any) => {
      csv += `"${s.id}","${s.name}","${s.ownerName}","${s.phone || '-'}","${s.address}",${s.currentBalance},"${s.assignments[0]?.distributor.user.name || 'Unassigned'}"\n`
    })
    csv += '\n'
  }

  if (data.visits) {
    csv += 'VISITS\n'
    csv += 'ID,Shop,Distributor,Date,Notes\n'
    data.visits.forEach((v: any) => {
      csv += `"${v.id}","${v.shop.name}","${v.distributor.user.name}","${new Date(v.visitedAt).toLocaleString()}","${v.notes || '-'}"\n`
    })
    csv += '\n'
  }

  if (data.ledger) {
    csv += 'LEDGER\n'
    csv += 'ID,Shop,Distributor,Date,Amount Due,Cash Received,Balance,Description\n'
    data.ledger.forEach((l: any) => {
      csv += `"${l.id}","${l.shop.name}","${l.distributor.user.name}","${new Date(l.createdAt).toLocaleString()}",${l.amountDue},${l.cashReceived},${l.balance},"${l.description || '-'}"\n`
    })
  }

  return csv
}

async function generatePDF(data: any, type: string): Promise<Buffer> {
  const doc = new jsPDF()
  let yPos = 20

  // Header
  doc.setFontSize(18)
  doc.setFont('helvetica', 'bold')
  doc.text('Data Backup Report', 14, yPos)
  yPos += 10

  doc.setFontSize(10)
  doc.setFont('helvetica', 'normal')
  doc.text(`Generated: ${new Date().toLocaleString()}`, 14, yPos)
  yPos += 15

  if (data.distributors && data.distributors.length > 0) {
    doc.setFontSize(14)
    doc.setFont('helvetica', 'bold')
    doc.text('Distributors', 14, yPos)
    yPos += 5

    const tableData = data.distributors.map((d: any) => [
      d.user.name,
      d.user.email,
      d.user.phone || '-',
      d.isActive ? 'Active' : 'Inactive'
    ])

    autoTable(doc, {
      startY: yPos,
      head: [['Name', 'Email', 'Phone', 'Status']],
      body: tableData,
      theme: 'grid',
      headStyles: { fillColor: [245, 158, 11], fontStyle: 'bold' },
      styles: { fontSize: 9 }
    })

    yPos = (doc as any).lastAutoTable.finalY + 15
  }

  if (data.shops && data.shops.length > 0) {
    if (yPos > 200) {
      doc.addPage()
      yPos = 20
    }

    doc.setFontSize(14)
    doc.setFont('helvetica', 'bold')
    doc.text('Shops', 14, yPos)
    yPos += 5

    const tableData = data.shops.map((s: any) => [
      s.name,
      s.ownerName,
      s.phone || '-',
      s.currentBalance.toFixed(2),
      s.assignments[0]?.distributor.user.name || 'Unassigned'
    ])

    autoTable(doc, {
      startY: yPos,
      head: [['Shop Name', 'Owner', 'Phone', 'Balance', 'Distributor']],
      body: tableData,
      theme: 'grid',
      headStyles: { fillColor: [245, 158, 11], fontStyle: 'bold' },
      styles: { fontSize: 9 }
    })

    yPos = (doc as any).lastAutoTable.finalY + 15
  }

  if (data.visits && data.visits.length > 0) {
    if (yPos > 200) {
      doc.addPage()
      yPos = 20
    }

    doc.setFontSize(14)
    doc.setFont('helvetica', 'bold')
    doc.text('Visits', 14, yPos)
    yPos += 5

    const tableData = data.visits.slice(0, 50).map((v: any) => [
      v.shop.name,
      v.distributor.user.name,
      new Date(v.visitedAt).toLocaleDateString(),
      v.notes || '-'
    ])

    autoTable(doc, {
      startY: yPos,
      head: [['Shop', 'Distributor', 'Date', 'Notes']],
      body: tableData,
      theme: 'grid',
      headStyles: { fillColor: [245, 158, 11], fontStyle: 'bold' },
      styles: { fontSize: 8 }
    })

    yPos = (doc as any).lastAutoTable.finalY + 15
  }

  if (data.ledger && data.ledger.length > 0) {
    if (yPos > 200) {
      doc.addPage()
      yPos = 20
    }

    doc.setFontSize(14)
    doc.setFont('helvetica', 'bold')
    doc.text('Ledger Entries', 14, yPos)
    yPos += 5

    const tableData = data.ledger.slice(0, 50).map((l: any) => [
      l.shop.name,
      l.distributor.user.name,
      new Date(l.createdAt).toLocaleDateString(),
      l.amountDue.toFixed(2),
      l.cashReceived.toFixed(2),
      l.balance.toFixed(2)
    ])

    autoTable(doc, {
      startY: yPos,
      head: [['Shop', 'Distributor', 'Date', 'Due', 'Received', 'Balance']],
      body: tableData,
      theme: 'grid',
      headStyles: { fillColor: [245, 158, 11], fontStyle: 'bold' },
      styles: { fontSize: 8 }
    })
  }

  return Buffer.from(doc.output('arraybuffer'))
}
