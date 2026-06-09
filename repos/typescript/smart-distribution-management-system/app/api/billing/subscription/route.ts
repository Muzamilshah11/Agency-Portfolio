import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import prisma from '@/lib/prisma'

// GET /api/billing/subscription - Get tenant's subscription
export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const subscription = await prisma.subscription.findUnique({
      where: { tenantId: session.user.tenantId },
      include: {
        BillingPlan: true,
        Payment: {
          orderBy: { createdAt: 'desc' },
          take: 10
        }
      }
    })

    return NextResponse.json({ subscription })
  } catch (error) {
    console.error('[Subscription] Error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch subscription' },
      { status: 500 }
    )
  }
}

// POST /api/billing/subscription - Create subscription with trial
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await req.json()
    const { planId } = body

    if (!planId) {
      return NextResponse.json({ error: 'Plan ID is required' }, { status: 400 })
    }

    // Check if subscription already exists
    const existingSubscription = await prisma.subscription.findUnique({
      where: { tenantId: session.user.tenantId }
    })

    if (existingSubscription) {
      return NextResponse.json({ error: 'Subscription already exists' }, { status: 400 })
    }

    // Get plan details
    const plan = await prisma.billingPlan.findUnique({
      where: { id: planId }
    })

    if (!plan || !plan.isActive) {
      return NextResponse.json({ error: 'Invalid or inactive plan' }, { status: 400 })
    }

    // Calculate trial end date
    const trialEndDate = new Date()
    trialEndDate.setDate(trialEndDate.getDate() + plan.trialDays)

    // Create subscription with trial
    const subscription = await prisma.subscription.create({
      data: {
        tenantId: session.user.tenantId,
        planId,
        status: 'TRIAL',
        startDate: new Date(),
        endDate: trialEndDate,
        trialEndDate: trialEndDate,
        isTrialUsed: true
      },
      include: {
        BillingPlan: true
      }
    })

    return NextResponse.json({ subscription }, { status: 201 })
  } catch (error) {
    console.error('[Subscription] Create error:', error)
    return NextResponse.json(
      { error: 'Failed to create subscription' },
      { status: 500 }
    )
  }
}
