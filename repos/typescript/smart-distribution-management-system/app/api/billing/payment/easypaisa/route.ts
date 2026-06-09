import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import prisma from '@/lib/prisma'

// POST /api/billing/payment/easypaisa - Process EasyPaisa payment
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await req.json()
    const { subscriptionId, amount, phoneNumber, transactionId } = body

    if (!subscriptionId || !amount || !phoneNumber || !transactionId) {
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
        paymentMethod: 'EASYPAISA',
        status: 'PENDING',
        transactionId,
        paymentDetails: JSON.stringify({
          phoneNumber,
          timestamp: new Date().toISOString()
        }),
        paidAt: new Date()
      }
    })

    // In production, integrate with EasyPaisa API here
    // For now, payment is pending manual verification

    return NextResponse.json({
      payment,
      message: 'Payment submitted successfully. Awaiting verification.'
    }, { status: 201 })
  } catch (error) {
    console.error('[EasyPaisa Payment] Error:', error)
    return NextResponse.json(
      { error: 'Failed to process EasyPaisa payment' },
      { status: 500 }
    )
  }
}
