import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { startOfDay, endOfDay, subDays, startOfWeek, startOfMonth } from 'date-fns'

export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const range = searchParams.get('range') || '30' // days

    const days = parseInt(range)
    const startDate = subDays(new Date(), days)

    // Sales trend data
    const salesTrend = await prisma.$queryRaw<Array<{ date: Date; revenue: number; transactions: number }>>`
      SELECT
        DATE(created_at) as date,
        SUM(CASE WHEN cash_received > 0 THEN cash_received ELSE 0 END) as revenue,
        COUNT(*) as transactions
      FROM "LedgerEntry"
      WHERE created_at >= ${startDate}
      GROUP BY DATE(created_at)
      ORDER BY date ASC
    `

    // Distributor performance
    const distributorPerformance = await prisma.distributor.findMany({
      where: { isActive: true },
      include: {
        User: { select: { name: true } },
        Visit: {
          where: { visitedAt: { gte: startDate } },
          select: { id: true }
        },
        LedgerEntry: {
          where: { createdAt: { gte: startDate } },
          select: { cashReceived: true, amountDue: true }
        }
      }
    })

    const performanceData = distributorPerformance.map(d => ({
      name: d.User.name,
      visits: d.Visit.length,
      revenue: d.LedgerEntry.reduce((sum, e) => sum + (e.cashReceived || 0), 0),
      sales: d.LedgerEntry.reduce((sum, e) => sum + (e.amountDue || 0), 0)
    }))

    // Top shops by revenue
    const topShops = await prisma.shop.findMany({
      include: {
        LedgerEntry: {
          where: { createdAt: { gte: startDate } },
          select: { cashReceived: true, amountDue: true }
        }
      }
    })

    const shopsData = topShops
      .map(shop => ({
        name: shop.name,
        revenue: shop.LedgerEntry.reduce((sum, e) => sum + (e.cashReceived || 0), 0),
        sales: shop.LedgerEntry.reduce((sum, e) => sum + (e.amountDue || 0), 0)
      }))
      .filter(s => s.revenue > 0)
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 10)

    // Visit trends
    const visitTrend = await prisma.$queryRaw<Array<{ date: Date; visits: number }>>`
      SELECT
        DATE(visited_at) as date,
        COUNT(*) as visits
      FROM "Visit"
      WHERE visited_at >= ${startDate}
      GROUP BY DATE(visited_at)
      ORDER BY date ASC
    `

    // Payment collection rate
    const paymentStats = await prisma.ledgerEntry.aggregate({
      where: { createdAt: { gte: startDate } },
      _sum: {
        amountDue: true,
        cashReceived: true
      }
    })

    const collectionRate = paymentStats._sum.amountDue
      ? (paymentStats._sum.cashReceived! / paymentStats._sum.amountDue! * 100)
      : 0

    return NextResponse.json({
      salesTrend,
      distributorPerformance: performanceData,
      topShops: shopsData,
      visitTrend,
      collectionRate: Math.round(collectionRate * 100) / 100,
      totalRevenue: paymentStats._sum.cashReceived || 0,
      totalSales: paymentStats._sum.amountDue || 0
    })
  } catch (error) {
    console.error('Analytics error:', error)
    return NextResponse.json({ error: 'Failed to fetch analytics' }, { status: 500 })
  }
}
