import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { sendTrialReminderEmail, sendSubscriptionExpiryEmail } from '@/lib/email'

// POST /api/cron/send-reminders - Send trial and subscription reminders
export async function POST(req: NextRequest) {
  try {
    // Verify cron secret
    const secret = req.headers.get('x-cron-secret')
    if (secret !== process.env.CRON_SECRET) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const now = new Date()
    let trialRemindersSent = 0
    let expiryRemindersSent = 0

    // Find trial subscriptions ending in 1, 2, or 3 days
    const trialEndingSoon = new Date()
    trialEndingSoon.setDate(trialEndingSoon.getDate() + 3)

    const trialSubscriptions = await prisma.subscription.findMany({
      where: {
        status: 'TRIAL',
        trialEndsAt: { lte: trialEndingSoon, gt: now }
      },
      include: {
        tenant: {
          include: {
            users: {
              where: { role: 'ADMIN' },
              take: 1
            }
          }
        }
      }
    })

    // Send trial reminders
    for (const subscription of trialSubscriptions) {
      const adminUser = subscription.tenant.users[0]
      if (!adminUser || !subscription.trialEndsAt) continue

      const daysLeft = Math.ceil(
        (subscription.trialEndsAt.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
      )

      if (daysLeft >= 1 && daysLeft <= 3) {
        await sendTrialReminderEmail({
          businessName: subscription.tenant.businessName,
          email: adminUser.email,
          daysLeft,
          upgradeUrl: `${process.env.NEXTAUTH_URL || 'http://localhost:3002'}/billing/upgrade`
        })
        trialRemindersSent++
      }
    }

    // Find active subscriptions ending in 7 days or less
    const expiryWarningDate = new Date()
    expiryWarningDate.setDate(expiryWarningDate.getDate() + 7)

    const expiringSubscriptions = await prisma.subscription.findMany({
      where: {
        status: 'ACTIVE',
        endDate: { lte: expiryWarningDate, gt: now }
      },
      include: {
        tenant: {
          include: {
            users: {
              where: { role: 'ADMIN' },
              take: 1
            }
          }
        }
      }
    })

    // Send expiry reminders
    for (const subscription of expiringSubscriptions) {
      const adminUser = subscription.tenant.users[0]
      if (!adminUser) continue

      const daysLeft = Math.ceil(
        (subscription.endDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
      )

      if (daysLeft >= 1 && daysLeft <= 7) {
        await sendSubscriptionExpiryEmail({
          businessName: subscription.tenant.businessName,
          email: adminUser.email,
          daysLeft,
          renewUrl: `${process.env.NEXTAUTH_URL || 'http://localhost:3002'}/billing`
        })
        expiryRemindersSent++
      }
    }

    return NextResponse.json({
      success: true,
      trialRemindersSent,
      expiryRemindersSent,
      message: `Sent ${trialRemindersSent} trial reminders and ${expiryRemindersSent} expiry reminders`
    })
  } catch (error) {
    console.error('[Reminder Cron] Error:', error)
    return NextResponse.json(
      { error: 'Failed to send reminders' },
      { status: 500 }
    )
  }
}
