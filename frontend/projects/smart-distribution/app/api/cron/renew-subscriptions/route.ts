import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

// POST /api/cron/renew-subscriptions - Auto-renew subscriptions with autoRenew enabled
export async function POST(req: NextRequest) {
  try {
    // Verify cron secret
    const secret = req.headers.get('x-cron-secret')
    if (secret !== process.env.CRON_SECRET) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const now = new Date()

    // Find subscriptions that should auto-renew (expired and autoRenew enabled)
    const toRenew = await prisma.subscription.findMany({
      where: {
        status: 'EXPIRED',
        autoRenew: true,
        endDate: { lte: now }
      },
      include: { plan: true }
    })

    // Renew subscriptions
    for (const subscription of toRenew) {
      const newEndDate = new Date()
      if (subscription.plan.billingCycle === 'monthly') {
        newEndDate.setMonth(newEndDate.getMonth() + 1)
      } else if (subscription.plan.billingCycle === 'yearly') {
        newEndDate.setFullYear(newEndDate.getFullYear() + 1)
      }

      await prisma.subscription.update({
        where: { id: subscription.id },
        data: {
          status: 'PAYMENT_REQUIRED',
          endDate: newEndDate,
          startDate: now
        }
      })

      await prisma.tenant.update({
        where: { id: subscription.tenantId },
        data: { subscriptionStatus: 'PAYMENT_REQUIRED' }
      })
    }

    return NextResponse.json({
      success: true,
      renewedCount: toRenew.length,
      message: `Renewed ${toRenew.length} subscriptions`
    })
  } catch (error) {
    console.error('[Subscription Renewal Cron] Error:', error)
    return NextResponse.json(
      { error: 'Failed to renew subscriptions' },
      { status: 500 }
    )
  }
}
