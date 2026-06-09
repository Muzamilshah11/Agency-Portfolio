import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import prisma from '@/lib/prisma'

// POST /api/super-admin/subscription-requests/[id]/reject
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
    const body = await req.json()
    const { reason } = body

    // Get the approval request
    const request = await prisma.planApprovalRequest.findUnique({
      where: { id: requestId }
    })

    if (!request) {
      return NextResponse.json({ error: 'Request not found' }, { status: 404 })
    }

    if (request.status !== 'PENDING') {
      return NextResponse.json({ error: 'Request already processed' }, { status: 400 })
    }

    // Update approval request
    await prisma.planApprovalRequest.update({
      where: { id: requestId },
      data: {
        status: 'REJECTED',
        rejectionReason: reason || 'Rejected by Super Admin',
        approvedBy: session.user.id,
        respondedAt: new Date()
      }
    })

    return NextResponse.json({
      success: true,
      message: 'Subscription request rejected'
    })
  } catch (error) {
    console.error('[Reject Subscription] Error:', error)
    return NextResponse.json(
      { error: 'Failed to reject subscription request' },
      { status: 500 }
    )
  }
}
