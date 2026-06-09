import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

// POST /api/developer/approvals/[id]/approve - Approve plan request
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const session = await getServerSession(authOptions)
    if (!session?.user || session.user.role !== 'DEVELOPER') {
      return NextResponse.json({ error: 'Unauthorized - Developer access required' }, { status: 403 })
    }

    // This endpoint is deprecated - approvals are now automatic
    return NextResponse.json({ error: 'Approval system deprecated' }, { status: 410 })
  } catch (error) {
    console.error('[Approval] Error:', error)
    return NextResponse.json(
      { error: 'Failed to process approval' },
      { status: 500 }
    )
  }
}
