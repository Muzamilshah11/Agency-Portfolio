import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import prisma from '@/lib/prisma'
import { randomUUID } from 'crypto'

// POST /api/billing/subscription/upgrade - Request plan upgrade/change
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Only ADMIN can request upgrades
    if (session.user.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'Only Admin can request plan changes' },
        { status: 403 }
      )
    }

    const body = await req.json()
    const { planId, paymentMethod, transactionId, paymentProof, notes } = body

    if (!planId) {
      return NextResponse.json({ error: 'Plan ID is required' }, { status: 400 })
    }

    // Verify plan exists and is active
    const plan = await prisma.billingPlan.findUnique({
      where: { id: planId }
    })

    if (!plan || !plan.isActive) {
      return NextResponse.json({ error: 'Invalid or inactive plan' }, { status: 400 })
    }

    // Check if there's already a pending request
    const existingRequest = await prisma.planApprovalRequest.findFirst({
      where: {
        tenantId: session.user.tenantId,
        status: 'PENDING'
      }
    })

    if (existingRequest) {
      return NextResponse.json(
        { error: 'You already have a pending plan request' },
        { status: 400 }
      )
    }

    // For trial plans, validate no payment details required
    if (plan.isTrial) {
      // Create approval request for trial (auto-approve or pending based on business logic)
      const approvalRequest = await prisma.planApprovalRequest.create({
        data: {
          id: randomUUID(),
          tenantId: session.user.tenantId,
          planId: plan.id,
          requestedBy: session.user.id,
          status: 'PENDING',
          notes: 'Free trial plan request',
          requestedAt: new Date()
        }
      })

      return NextResponse.json({
        success: true,
        message: 'Free trial request submitted. Awaiting Super Admin approval.',
        request: approvalRequest
      }, { status: 200 })
    }

    // For paid plans, validate payment details
    if (!paymentMethod || !transactionId) {
      return NextResponse.json(
        { error: 'Payment method and transaction ID are required for paid plans' },
        { status: 400 }
      )
    }

    // Create approval request with payment details
    const approvalRequest = await prisma.planApprovalRequest.create({
      data: {
        id: randomUUID(),
        tenantId: session.user.tenantId,
        planId: plan.id,
        requestedBy: session.user.id,
        status: 'PENDING',
        paymentMethod,
        transactionId,
        paymentProof: paymentProof || null,
        notes: notes || null,
        requestedAt: new Date()
      }
    })

    return NextResponse.json({
      success: true,
      message: 'Plan upgrade request submitted. Awaiting Super Admin approval.',
      request: approvalRequest
    }, { status: 200 })
  } catch (error) {
    console.error('[Subscription Upgrade] Error:', error)
    return NextResponse.json(
      { error: 'Failed to request plan upgrade' },
      { status: 500 }
    )
  }
}
