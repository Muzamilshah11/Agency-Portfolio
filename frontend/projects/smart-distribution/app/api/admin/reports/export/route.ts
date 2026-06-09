import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { subDays } from 'date-fns'

export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type') || 'ledger'
    const range = searchParams.get('range') || '30'
    const format = searchParams.get('format') || 'csv'

    const days = parseInt(range)
    const startDate = subDays(new Date(), days)

    let data: any[] = []
    let headers: string[] = []

    if (type === 'ledger') {
      const entries = await prisma.ledgerEntry.findMany({
        where: { createdAt: { gte: startDate } },
        include: {
          Shop: { select: { name: true, ownerName: true } },
          Distributor: { include: { User: { select: { name: true } } } }
        },
        orderBy: { createdAt: 'desc' }
      })

      headers = ['Date', 'Shop', 'Owner', 'Distributor', 'Description', 'Amount Due', 'Cash Received', 'Balance']
      data = entries.map(e => [
        new Date(e.createdAt).toLocaleDateString(),
        e.Shop?.name || 'N/A',
        e.Shop?.ownerName || 'N/A',
        e.Distributor?.User?.name || 'N/A',
        e.description || '-',
        e.amountDue,
        e.cashReceived,
        e.balance
      ])
    } else if (type === 'visits') {
      const visits = await prisma.visit.findMany({
        where: { visitedAt: { gte: startDate } },
        include: {
          Shop: { select: { name: true, ownerName: true } },
          Distributor: { include: { User: { select: { name: true } } } }
        },
        orderBy: { visitedAt: 'desc' }
      })

      headers = ['Date', 'Time', 'Shop', 'Owner', 'Distributor', 'Notes']
      data = visits.map(v => [
        new Date(v.visitedAt).toLocaleDateString(),
        new Date(v.visitedAt).toLocaleTimeString(),
        v.Shop?.name || 'N/A',
        v.Shop?.ownerName || 'N/A',
        v.Distributor?.User?.name || 'N/A',
        v.notes || '-'
      ])
    } else if (type === 'shops') {
      const shops = await prisma.shop.findMany({
        include: {
          ShopAssignment: {
            include: {
              Distributor: { include: { User: { select: { name: true } } } }
            }
          },
          Visit: {
            orderBy: { visitedAt: 'desc' },
            take: 1
          }
        }
      })

      headers = ['Shop Name', 'Owner', 'Phone', 'Address', 'Balance', 'Distributor', 'Last Visit']
      data = shops.map(s => [
        s.name,
        s.ownerName,
        s.phone || '-',
        s.address || '-',
        s.currentBalance || 0,
        s.ShopAssignment?.[0]?.Distributor?.User?.name || 'Unassigned',
        s.Visit?.[0]?.visitedAt ? new Date(s.Visit[0].visitedAt).toLocaleDateString() : 'Never'
      ])
    }

    if (format === 'csv') {
      const csv = [
        headers.join(','),
        ...data.map(row => row.map((cell: any) => `"${cell}"`).join(','))
      ].join('\n')

      return new NextResponse(csv, {
        headers: {
          'Content-Type': 'text/csv',
          'Content-Disposition': `attachment; filename="${type}-report-${new Date().toISOString().split('T')[0]}.csv"`
        }
      })
    }

    return NextResponse.json({ headers, data })
  } catch (error) {
    console.error('Export error:', error)
    return NextResponse.json({ error: 'Failed to export data' }, { status: 500 })
  }
}
