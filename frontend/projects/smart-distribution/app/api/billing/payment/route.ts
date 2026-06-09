import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import prisma from '@/lib/prisma'

// POST /api/billing/payment - Create payment
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await req.json()
    const { subscriptionId, amount, paymentMethod, transactionId, paymentProof } = body

    if (!subscriptionId || !amount || !paymentMethod) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Verify subscription exists and belongs to tenant
    const subscription = await prisma.subscription.findUnique({
      where: { id: subscriptionId }
    })

    if (!subscription || subscription.tenantId !== session.user.tenantId) {
      return NextResponse.json({ error: 'Invalid subscription' }, { status: 400 })
    }

    // Create payment record
    const payment = await prisma.payment.create({
      data: {
        subscriptionId,
        tenantId: session.user.tenantId,
        amount,
        paymentMethod,
        status: 'PENDING',
        transactionId,
        paymentProof,
        paidAt: new Date()
      }
    })

    return NextResponse.json({ payment }, { status: 201 })
  } catch (error) {
    console.error('[Payment] Create error:', error)
    return NextResponse.json(
      { error: 'Failed to create payment' },
      { status: 500 }
    )
  }
}

// GET /api/billing/payment - Get payments for tenant
export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const payments = await prisma.payment.findMany({
      where: { tenantId: session.user.tenantId },
      include: {
        subscription: {
          include: {
            plan: true
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    })

    return NextResponse.json({ payments })
  } catch (error) {
    console.error('[Payment] Error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch payments' },
      { status: 500 }
    )
  }
}
