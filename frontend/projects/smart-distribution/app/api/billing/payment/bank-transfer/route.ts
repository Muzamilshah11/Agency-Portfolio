import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import prisma from '@/lib/prisma'

// POST /api/billing/payment/bank-transfer - Submit bank transfer payment
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await req.json()
    const { subscriptionId, amount, bankName, accountNumber, transactionId, paymentProof } = body

    if (!subscriptionId || !amount || !bankName || !transactionId) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Verify subscription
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
        paymentMethod: 'BANK_TRANSFER',
        status: 'PENDING',
        transactionId,
        paymentProof,
        paymentDetails: JSON.stringify({
          bankName,
          accountNumber,
          timestamp: new Date().toISOString()
        }),
        paidAt: new Date()
      }
    })

    return NextResponse.json({
      payment,
      message: 'Bank transfer details submitted successfully. Awaiting verification.'
    }, { status: 201 })
  } catch (error) {
    console.error('[Bank Transfer Payment] Error:', error)
    return NextResponse.json(
      { error: 'Failed to submit bank transfer payment' },
      { status: 500 }
    )
  }
}
