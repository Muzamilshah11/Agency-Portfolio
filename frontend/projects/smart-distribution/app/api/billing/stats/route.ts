import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import prisma from '@/lib/prisma'

// GET /api/billing/stats - Get billing statistics (Developer only)
export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user || session.user.role !== 'DEVELOPER') {
      return NextResponse.json({ error: 'Unauthorized - Developer access required' }, { status: 403 })
    }

    // Get subscription statistics
    const totalSubscriptions = await prisma.subscription.count()
    const activeSubscriptions = await prisma.subscription.count({
      where: { status: 'ACTIVE' }
    })
    const trialSubscriptions = await prisma.subscription.count({
      where: { status: 'TRIAL' }
    })
    const expiredSubscriptions = await prisma.subscription.count({
      where: { status: 'EXPIRED' }
    })

    // Get payment statistics
    const totalRevenue = await prisma.payment.aggregate({
      where: { status: 'COMPLETED' },
      _sum: { amount: true }
    })

    const pendingPayments = await prisma.payment.count({
      where: { status: 'PENDING' }
    })

    const completedPayments = await prisma.payment.count({
      where: { status: 'COMPLETED' }
    })

    // Get monthly revenue (last 6 months)
    const sixMonthsAgo = new Date()
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6)

    const monthlyRevenue = await prisma.payment.groupBy({
      by: ['createdAt'],
      where: {
        status: 'COMPLETED',
        createdAt: { gte: sixMonthsAgo }
      },
      _sum: { amount: true }
    })

    return NextResponse.json({
      subscriptions: {
        total: totalSubscriptions,
        active: activeSubscriptions,
        trial: trialSubscriptions,
        expired: expiredSubscriptions
      },
      payments: {
        totalRevenue: totalRevenue._sum.amount || 0,
        pending: pendingPayments,
        completed: completedPayments
      },
      monthlyRevenue
    })
  } catch (error) {
    console.error('[Billing Stats] Error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch billing statistics' },
      { status: 500 }
    )
  }
}
