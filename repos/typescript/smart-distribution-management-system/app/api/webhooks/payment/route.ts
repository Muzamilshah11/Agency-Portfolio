import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { sendPaymentConfirmationEmail } from '@/lib/email'

// POST /api/webhooks/payment - Handle payment webhooks from payment gateways
export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { paymentId, status, transactionId } = body

    if (!paymentId || !status) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Find payment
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

    // Update payment status
    const updatedPayment = await prisma.payment.update({
      where: { id: paymentId },
      data: {
        status: status as any,
        transactionId: transactionId || payment.transactionId,
        verifiedAt: status === 'COMPLETED' ? new Date() : null
      }
    })

    // If payment completed, activate subscription
    if (status === 'COMPLETED' && payment.subscription.status !== 'ACTIVE') {
      const plan = payment.subscription.plan

      // Calculate new end date based on billing cycle
      const newEndDate = new Date()
      if (plan.billingCycle === 'monthly') {
        newEndDate.setMonth(newEndDate.getMonth() + 1)
      } else if (plan.billingCycle === 'yearly') {
        newEndDate.setFullYear(newEndDate.getFullYear() + 1)
      }

      // Update subscription to ACTIVE
      await prisma.subscription.update({
        where: { id: payment.subscription.id },
        data: {
          status: 'ACTIVE',
          endDate: newEndDate,
          activatedAt: new Date(),
          paymentMethod: payment.paymentMethod
        }
      })

      // Update tenant subscription status
      await prisma.tenant.update({
        where: { id: payment.subscription.tenantId },
        data: {
          subscriptionStatus: 'ACTIVE'
        }
      })

      // Create invoice
      const invoiceNumber = `INV-${Date.now()}`
      await prisma.invoice.create({
        data: {
          invoiceNumber,
          tenantId: payment.subscription.tenantId,
          subscriptionId: payment.subscription.id,
          amount: payment.amount,
          currency: 'PKR',
          status: 'PAID',
          dueDate: newEndDate,
          paidAt: new Date(),
          pdfUrl: null // PDF generation can be added later
        }
      })

      // Send payment confirmation email
      const adminUser = payment.subscription.tenant.users[0]
      if (adminUser) {
        await sendPaymentConfirmationEmail({
          businessName: payment.subscription.tenant.businessName,
          email: adminUser.email,
          amount: payment.amount,
          planName: payment.subscription.plan.name,
          invoiceUrl: `${process.env.NEXTAUTH_URL || 'http://localhost:3002'}/billing/invoices`
        })
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Payment webhook processed',
      payment: updatedPayment
    })
  } catch (error) {
    console.error('[Payment Webhook] Error:', error)
    return NextResponse.json(
      { error: 'Failed to process webhook' },
      { status: 500 }
    )
  }
}
