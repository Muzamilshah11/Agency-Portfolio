import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import prisma from '@/lib/prisma'
import { sendPaymentVerifiedEmail } from '@/lib/email'

// POST /api/billing/payment/verify - Verify payment (Admin/Developer only)
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Only ADMIN and DEVELOPER can verify payments
    if (session.user.role !== 'ADMIN' && session.user.role !== 'DEVELOPER') {
      return NextResponse.json(
        { error: 'Only Admin or Developer can verify payments' },
        { status: 403 }
      )
    }

    const body = await req.json()
    const { paymentId } = body

    if (!paymentId) {
      return NextResponse.json({ error: 'Payment ID is required' }, { status: 400 })
    }

    const payment = await prisma.payment.findUnique({
      where: { id: paymentId },
      include: {
        subscription: {
          include: {
            plan: true,
            tenant: {
              include: {
                users: {
                  where: { role: 'ADMIN' },
                  take: 1
                }
              }
            }
          }
        }
      }
    })

    if (!payment) {
      return NextResponse.json({ error: 'Payment not found' }, { status: 404 })
    }

    if (payment.status !== 'PENDING') {
      return NextResponse.json({ error: 'Payment already processed' }, { status: 400 })
    }

    // Update payment status
    const updatedPayment = await prisma.payment.update({
      where: { id: paymentId },
      data: {
        status: 'COMPLETED',
        verifiedAt: new Date(),
        verifiedBy: session.user.id
      }
    })

    // Calculate new end date based on billing cycle
    const subscription = payment.subscription
    const plan = subscription.plan
    const newEndDate = new Date()

    if (plan.billingCycle === 'monthly') {
      newEndDate.setMonth(newEndDate.getMonth() + 1)
    } else if (plan.billingCycle === 'yearly') {
      newEndDate.setFullYear(newEndDate.getFullYear() + 1)
    }

    // Update subscription status to ACTIVE
    await prisma.subscription.update({
      where: { id: subscription.id },
      data: {
        status: 'ACTIVE',
        endDate: newEndDate,
        paymentMethod: payment.paymentMethod,
        activatedAt: new Date()
      }
    })

    // Update tenant subscription status
    await prisma.tenant.update({
      where: { id: subscription.tenantId },
      data: { subscriptionStatus: 'ACTIVE' }
    })

    // Create invoice
    const invoiceNumber = `INV-${Date.now()}`
    await prisma.invoice.create({
      data: {
        invoiceNumber,
        tenantId: subscription.tenantId,
        subscriptionId: subscription.id,
        amount: payment.amount,
        currency: 'PKR',
        status: 'PAID',
        dueDate: newEndDate,
        paidAt: new Date(),
        pdfUrl: null
      }
    })

    // Send payment verified email
    await sendPaymentVerifiedEmail({
      businessName: subscription.tenant.businessName,
      email: subscription.tenant.users[0]?.email || '',
      planName: plan.name,
      amount: payment.amount,
      endDate: newEndDate
    })

    return NextResponse.json({ payment: updatedPayment })
  } catch (error) {
    console.error('[Payment Verify] Error:', error)
    return NextResponse.json(
      { error: 'Failed to verify payment' },
      { status: 500 }
    )
  }
}
