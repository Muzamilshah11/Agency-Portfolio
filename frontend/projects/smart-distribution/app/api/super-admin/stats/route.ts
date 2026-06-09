import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import prisma from '@/lib/prisma'

// GET /api/super-admin/stats - Get platform statistics
export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user || session.user.role !== 'SUPER_ADMIN') {
      return NextResponse.json({ error: 'Unauthorized - Super Admin access required' }, { status: 403 })
    }

    // Get tenant stats
    const totalTenants = await prisma.tenant.count()
    const activeTenants = await prisma.tenant.count({
      where: { subscriptionStatus: { equals: 'ACTIVE' } }
    })
    const trialTenants = await prisma.tenant.count({
      where: { subscriptionStatus: { equals: 'TRIAL' } }
    })

    // Get subscription stats
    const activeSubscriptions = await prisma.subscription.count({
      where: { status: 'ACTIVE' }
    })

    // Get revenue stats
    const totalRevenue = await prisma.payment.aggregate({
      where: { status: 'COMPLETED' },
      _sum: { amount: true }
    })

    // Get monthly revenue (current month)
    const startOfMonth = new Date()
    startOfMonth.setDate(1)
    startOfMonth.setHours(0, 0, 0, 0)

    const monthlyRevenue = await prisma.payment.aggregate({
      where: {
        status: 'COMPLETED',
        paidAt: { gte: startOfMonth }
      },
      _sum: { amount: true }
    })

    // Get pending payments
    const pendingPayments = await prisma.payment.count({
      where: { status: 'PENDING' }
    })

    return NextResponse.json({
      totalTenants,
      activeTenants,
      trialTenants,
      totalRevenue: totalRevenue._sum.amount || 0,
      monthlyRevenue: monthlyRevenue._sum.amount || 0,
      pendingPayments,
      activeSubscriptions
    })
  } catch (error) {
    console.error('[Super Admin Stats] Error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch statistics' },
      { status: 500 }
    )
  }
}
