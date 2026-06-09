import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import prisma from '@/lib/prisma'

// GET /api/developer/payments - Get all pending payments (Developer only)
export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user || session.user.role !== 'DEVELOPER') {
      return NextResponse.json({ error: 'Unauthorized - Developer access required' }, { status: 403 })
    }

    const { searchParams } = new URL(req.url)
    const status = searchParams.get('status') || 'PENDING'

    const payments = await prisma.payment.findMany({
      where: {
        ...(status && { status: status as any })
      },
      include: {
        subscription: {
          include: {
            plan: true
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    })

    // Get tenant details for each payment
    const paymentsWithDetails = await Promise.all(
      payments.map(async (payment) => {
        const tenant = await prisma.tenant.findUnique({
          where: { id: payment.tenantId },
          select: { businessName: true }
        })

        return {
          ...payment,
          tenant
        }
      })
    )

    return NextResponse.json({ payments: paymentsWithDetails })
  } catch (error) {
    console.error('[Developer Payments] Error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch payments' },
      { status: 500 }
    )
  }
}
