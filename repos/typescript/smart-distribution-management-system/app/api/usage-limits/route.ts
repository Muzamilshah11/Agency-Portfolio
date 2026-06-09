import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { checkDistributorLimit, checkShopLimit } from '@/lib/usage-limits'

// API endpoint to check limits
export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(req.url)
    const type = searchParams.get('type') // 'distributor' or 'shop'

    if (type === 'distributor') {
      const result = await checkDistributorLimit(session.user.tenantId)
      return NextResponse.json(result)
    } else if (type === 'shop') {
      const result = await checkShopLimit(session.user.tenantId)
      return NextResponse.json(result)
    } else {
      return NextResponse.json({ error: 'Invalid type' }, { status: 400 })
    }
  } catch (error) {
    console.error('[Usage Limits] Error:', error)
    return NextResponse.json(
      { error: 'Failed to check limits' },
      { status: 500 }
    )
  }
}
