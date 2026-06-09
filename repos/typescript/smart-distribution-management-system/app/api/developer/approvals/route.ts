import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

// GET /api/developer/approvals - Get all pending approval requests (Developer only)
export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user || session.user.role !== 'DEVELOPER') {
      return NextResponse.json({ error: 'Unauthorized - Developer access required' }, { status: 403 })
    }

    // This endpoint is deprecated - approvals are now automatic
    return NextResponse.json({ approvalRequests: [] })
  } catch (error) {
    console.error('[Developer Approvals] Error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch approval requests' },
      { status: 500 }
    )
  }
}
