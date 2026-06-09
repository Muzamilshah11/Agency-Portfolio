import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import prisma from '@/lib/prisma'

// POST /api/super-admin/subscription-requests/[id]/approve
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user || session.user.role !== 'SUPER_ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
    }

    const { id: requestId } = await params

    // Get the approval request
    const request = await prisma.planApprovalRequest.findUnique({
      where: { id: requestId },
      include: {
        BillingPlan: true
      }
    })

    if (!request) {
      return NextResponse.json({ error: 'Request not found' }, { status: 404 })
    }

    if (request.status !== 'PENDING') {
      return NextResponse.json({ error: 'Request already processed' }, { status: 400 })
    }

    const plan = request.BillingPlan

    // Calculate subscription dates
    const startDate = new Date()
    const endDate = new Date()

    if (plan.billingCycle === 'MONTHLY') {
      endDate.setMonth(endDate.getMonth() + 1)
    } else if (plan.billingCycle === 'YEARLY') {
      endDate.setFullYear(endDate.getFullYear() + 1)
    } else if (plan.billingCycle === 'TRIAL') {
      endDate.setDate(endDate.getDate() + (plan.trialDays || 14))
    }

    // Check if subscription exists
    const existingSubscription = await prisma.subscription.findUnique({
      where: { tenantId: request.tenantId }
    })

    // Create or update subscription with ACTIVE status
    const subscriptionId = existingSubscription?.id || `sub-${Date.now()}`

    if (existingSubscription) {
      // Update existing subscription
      await prisma.subscription.update({
        where: { tenantId: request.tenantId },
        data: {
          planId: plan.id,
          status: 'ACTIVE', // Always set to ACTIVE after approval
          startDate,
          endDate,
          trialEndDate: null, // Clear trial date since it's now paid
          autoRenew: true,
          paymentMethod: request.paymentMethod as any,
          updatedAt: new Date()
        }
      })
    } else {
      // Create new subscription
      await prisma.subscription.create({
        data: {
          id: subscriptionId,
          tenantId: request.tenantId,
          planId: plan.id,
          status: 'ACTIVE', // Set to ACTIVE after approval
          startDate,
          endDate,
          trialEndDate: null,
          isTrialUsed: false,
          autoRenew: true,
          paymentMethod: request.paymentMethod as any,
          updatedAt: new Date()
        }
      })
    }

    // Create payment record for tracking
    await prisma.payment.create({
      data: {
        id: `pay-${Date.now()}`,
        subscriptionId: subscriptionId,
        tenantId: request.tenantId,
        amount: plan.price,
        paymentMethod: request.paymentMethod as any || 'BANK_TRANSFER',
        status: 'COMPLETED',
        transactionId: request.transactionId,
        paymentProof: request.paymentProof,
        paidAt: new Date(),
        verifiedAt: new Date(),
        verifiedBy: session.user.id,
        updatedAt: new Date()
      }
    })

    // Update approval request
    await prisma.planApprovalRequest.update({
      where: { id: requestId },
      data: {
        status: 'APPROVED',
        approvedBy: session.user.id,
        respondedAt: new Date()
      }
    })

    return NextResponse.json({
      success: true,
      message: 'Subscription request approved successfully'
    })
  } catch (error) {
    console.error('[Approve Subscription] Error:', error)
    return NextResponse.json(
      { error: 'Failed to approve subscription request' },
      { status: 500 }
    )
  }
}
