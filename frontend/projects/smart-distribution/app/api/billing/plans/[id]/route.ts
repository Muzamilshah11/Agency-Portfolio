import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import prisma from '@/lib/prisma'

// GET /api/billing/plans/[id] - Get single plan
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const plan = await prisma.billingPlan.findUnique({
      where: { id }
    })

    if (!plan) {
      return NextResponse.json({ error: 'Plan not found' }, { status: 404 })
    }

    // Parse features for response
    const features = Array.isArray(plan.features)
      ? plan.features
      : JSON.parse(plan.features as string || '[]')

    return NextResponse.json({
      plan: {
        ...plan,
        features
      }
    })
  } catch (error) {
    console.error('[Billing Plan] Error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch billing plan' },
      { status: 500 }
    )
  }
}

// PATCH /api/billing/plans/[id] - Update plan (Developer only)
export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const session = await getServerSession(authOptions)
    if (!session?.user || session.user.role !== 'DEVELOPER') {
      return NextResponse.json({ error: 'Unauthorized - Developer access required' }, { status: 403 })
    }

    const body = await req.json()
    const { name, price, billingCycle, maxDistributors, maxShops, features, isActive, trialDays } = body

    const plan = await prisma.billingPlan.update({
      where: { id },
      data: {
        ...(name && { name }),
        ...(price !== undefined && { price }),
        ...(billingCycle && { billingCycle }),
        ...(maxDistributors !== undefined && { maxDistributors }),
        ...(maxShops !== undefined && { maxShops }),
        ...(features && { features: JSON.stringify(features) }),
        ...(isActive !== undefined && { isActive }),
        ...(trialDays !== undefined && { trialDays })
      }
    })

    return NextResponse.json({ plan })
  } catch (error) {
    console.error('[Billing Plan] Update error:', error)
    return NextResponse.json(
      { error: 'Failed to update billing plan' },
      { status: 500 }
    )
  }
}
