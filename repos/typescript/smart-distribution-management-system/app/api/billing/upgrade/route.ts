import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import prisma from '@/lib/prisma'

// POST /api/billing/upgrade - Change subscription plan
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Only ADMIN can change plans
    if (session.user.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'Only admins can change subscription plans' },
        { status: 403 }
      )
    }

    const body = await req.json()
    const { planId } = body

    if (!planId) {
      return NextResponse.json({ error: 'Plan ID is required' }, { status: 400 })
    }

    // Verify plan exists
    const plan = await prisma.billingPlan.findUnique({
      where: { id: planId, isActive: true }
    })

    if (!plan) {
      return NextResponse.json({ error: 'Invalid or inactive plan' }, { status: 400 })
    }

    // Get current subscription
    const currentSubscription = await prisma.subscription.findUnique({
      where: { tenantId: session.user.tenantId },
      include: { plan: true }
    })

    if (!currentSubscription) {
      return NextResponse.json({ error: 'No active subscription' }, { status: 400 })
    }

    // Check if it's the same plan
    if (currentSubscription.planId === planId) {
      return NextResponse.json({ error: 'Already on this plan' }, { status: 400 })
    }

    const isUpgrade = plan.price > currentSubscription.plan.price

    // Update subscription
    const updatedSubscription = await prisma.subscription.update({
      where: { id: currentSubscription.id },
      data: {
        planId,
        status: 'PAYMENT_REQUIRED', // Requires payment for upgrade
        updatedAt: new Date()
      },
      include: {
        plan: true
      }
    })

    // Update tenant subscription status
    await prisma.tenant.update({
      where: { id: session.user.tenantId },
      data: {
        subscriptionStatus: 'PAYMENT_REQUIRED'
      }
    })

    return NextResponse.json({
      subscription: updatedSubscription,
      message: isUpgrade
        ? 'Plan upgraded. Please complete payment to activate.'
        : 'Plan changed. Changes will take effect at the end of current billing period.'
    })
  } catch (error) {
    console.error('[Billing Upgrade] Error:', error)
    return NextResponse.json(
      { error: 'Failed to change plan' },
      { status: 500 }
    )
  }
}
