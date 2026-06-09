import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

// POST /api/cron/check-subscriptions - Check and handle expired subscriptions
export async function POST(req: NextRequest) {
  try {
    // Verify cron secret
    const secret = req.headers.get('x-cron-secret')
    if (secret !== process.env.CRON_SECRET) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const now = new Date()

    // Find subscriptions that have expired
    const expiredSubscriptions = await prisma.subscription.findMany({
      where: {
        status: 'ACTIVE',
        endDate: { lte: now }
      }
    })

    // Update expired subscriptions
    for (const subscription of expiredSubscriptions) {
      await prisma.subscription.update({
        where: { id: subscription.id },
        data: { status: 'EXPIRED' }
      })

      await prisma.tenant.update({
        where: { id: subscription.tenantId },
        data: { subscriptionStatus: 'EXPIRED' }
      })
    }

    // Find subscriptions ending soon (within 7 days)
    const endingSoon = new Date()
    endingSoon.setDate(endingSoon.getDate() + 7)

    const soonToExpire = await prisma.subscription.findMany({
      where: {
        status: 'ACTIVE',
        endDate: { lte: endingSoon, gt: now }
      }
    })

    return NextResponse.json({
      success: true,
      expiredCount: expiredSubscriptions.length,
      expiringCount: soonToExpire.length,
      message: `Processed ${expiredSubscriptions.length} expired and ${soonToExpire.length} expiring subscriptions`
    })
  } catch (error) {
    console.error('[Subscription Check Cron] Error:', error)
    return NextResponse.json(
      { error: 'Failed to check subscriptions' },
      { status: 500 }
    )
  }
}
