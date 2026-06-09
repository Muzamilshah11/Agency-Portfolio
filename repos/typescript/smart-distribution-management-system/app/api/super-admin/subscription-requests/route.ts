import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import prisma from '@/lib/prisma'

// GET /api/super-admin/subscription-requests - Get all subscription requests
export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user || session.user.role !== 'SUPER_ADMIN') {
      return NextResponse.json({ error: 'Unauthorized - Super Admin access required' }, { status: 403 })
    }

    const requests = await prisma.planApprovalRequest.findMany({
      include: {
        BillingPlan: true
      },
      orderBy: {
        requestedAt: 'desc'
      }
    })

    // Get tenant and user details for each request
    const requestsWithDetails = await Promise.all(
      requests.map(async (request) => {
        const tenant = await prisma.tenant.findUnique({
          where: { id: request.tenantId }
        })

        const user = await prisma.user.findUnique({
          where: { id: request.requestedBy }
        })

        return {
          id: request.id,
          tenantId: request.tenantId,
          tenantName: tenant?.businessName || 'Unknown',
          tenantEmail: user?.email || 'Unknown',
          planId: request.planId,
          planName: request.BillingPlan.name,
          amount: request.BillingPlan.price,
          currency: request.BillingPlan.currency,
          status: request.status.toLowerCase(),
          paymentMethod: request.paymentMethod || 'N/A',
          paymentProof: request.paymentProof,
          transactionId: request.transactionId,
          requestedAt: request.requestedAt,
          processedAt: request.respondedAt,
          notes: request.notes
        }
      })
    )

    return NextResponse.json({ requests: requestsWithDetails })
  } catch (error) {
    console.error('[Super Admin Subscription Requests] Error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch subscription requests' },
      { status: 500 }
    )
  }
}
