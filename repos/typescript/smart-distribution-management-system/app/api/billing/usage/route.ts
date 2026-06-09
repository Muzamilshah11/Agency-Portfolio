import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import prisma from '@/lib/prisma'

// GET /api/billing/usage - Get current usage stats
export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const tenant = await prisma.tenant.findUnique({
      where: { id: session.user.tenantId },
      select: {
        currentDistributors: true,
        currentShops: true
      }
    })

    const subscription = await prisma.subscription.findUnique({
      where: { tenantId: session.user.tenantId },
      include: { plan: true }
    })

    if (!tenant || !subscription) {
      return NextResponse.json({ error: 'Data not found' }, { status: 404 })
    }

    return NextResponse.json({
      currentDistributors: tenant.currentDistributors,
      currentShops: tenant.currentShops,
      maxDistributors: subscription.plan.maxDistributors,
      maxShops: subscription.plan.maxShops
    })
  } catch (error) {
    console.error('[Billing Usage] Error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch usage' },
      { status: 500 }
    )
  }
}
