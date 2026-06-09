import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import prisma from '@/lib/prisma'

export async function GET() {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session || (session.user.role !== 'ADMIN' && session.user.role !== 'SUPER_ADMIN')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Calculate outstanding from ledger entries since that's where the amounts are stored
    const totalAmountDue = await prisma.ledgerEntry.aggregate({
      _sum: {
        amountDue: true
      }
    })

    const totalCashReceived = await prisma.ledgerEntry.aggregate({
      _sum: {
        cashReceived: true
      }
    })

    const outstanding = (totalAmountDue._sum.amountDue || 0) - (totalCashReceived._sum.cashReceived || 0)

    const activeDistributors = await prisma.distributor.count({
      where: { isActive: true }
    })

    const totalShops = await prisma.shop.count()

    const now = new Date()
    const todayStart = new Date(now.setHours(0, 0, 0, 0))
    const weekStart = new Date(now.setDate(now.getDate() - 7))
    const monthStart = new Date(now.setDate(now.getDate() - 30))

    const [todayVisits, weekVisits, monthVisits] = await Promise.all([
      prisma.visit.count({
        where: { visitedAt: { gte: todayStart } }
      }),
      prisma.visit.count({
        where: { visitedAt: { gte: weekStart } }
      }),
      prisma.visit.count({
        where: { visitedAt: { gte: monthStart } }
      })
    ])

    // Remove settings check - not needed for dashboard
    const defaultThreshold = 7

    const shopsWithThreshold = await prisma.shopAssignment.findMany({
      include: {
        Distributor: true,
        Shop: {
          include: {
            Visit: {
              orderBy: { visitedAt: 'desc' },
              take: 1
            }
          }
        }
      }
    })

    let inactiveShops = 0
    for (const assignment of shopsWithThreshold) {
      const threshold = assignment.Distributor.visitThreshold || defaultThreshold
      const lastVisit = assignment.Shop.Visit[0]?.visitedAt

      if (!lastVisit) {
        inactiveShops++
      } else {
        const daysSince = Math.floor((Date.now() - new Date(lastVisit).getTime()) / (1000 * 60 * 60 * 24))
        if (daysSince > threshold) {
          inactiveShops++
        }
      }
    }

    return NextResponse.json({
      totalOutstanding: outstanding,
      activeDistributors,
      totalShops,
      inactiveShops,
      todayVisits,
      weekVisits,
      monthVisits
    })
  } catch (error) {
    console.error('Dashboard error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}