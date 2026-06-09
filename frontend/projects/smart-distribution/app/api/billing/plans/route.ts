import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import prisma from '@/lib/prisma'

// GET /api/billing/plans - Get all active billing plans
export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const plans = await prisma.billingPlan.findMany({
      where: { isActive: true },
      orderBy: { price: 'asc' }
    })

    // Filter out disabled features for each plan
    const plansWithActiveFeatures = plans.map(plan => {
      const allFeatures = Array.isArray(plan.features)
        ? plan.features
        : JSON.parse(plan.features as string || '[]')

      const disabledFeatures = Array.isArray(plan.disabledFeatures)
        ? plan.disabledFeatures
        : JSON.parse(plan.disabledFeatures as string || '[]')

      const activeFeatures = allFeatures.filter(
        (feature: string) => !disabledFeatures.includes(feature)
      )

      return {
        id: plan.id,
        name: plan.name,
        description: plan.description,
        price: plan.price,
        currency: plan.currency,
        billingCycle: plan.billingCycle,
        maxUsers: plan.maxUsers,
        maxDistributors: plan.maxDistributors,
        maxShops: plan.maxShops,
        isTrial: plan.isTrial,
        trialDays: plan.trialDays,
        features: activeFeatures,
        isActive: plan.isActive,
        createdAt: plan.createdAt,
        updatedAt: plan.updatedAt
        // Note: disabledFeatures is NOT exposed to admins
      }
    })

    return NextResponse.json({ plans: plansWithActiveFeatures })
  } catch (error) {
    console.error('[Billing Plans] Error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch billing plans' },
      { status: 500 }
    )
  }
}

// POST /api/billing/plans - Create new billing plan (Developer only)
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user || session.user.role !== 'DEVELOPER') {
      return NextResponse.json({ error: 'Unauthorized - Developer access required' }, { status: 403 })
    }

    const body = await req.json()
    const { name, price, billingCycle, maxDistributors, maxShops, features, trialDays } = body

    if (!name || !price || !billingCycle || !maxDistributors || !maxShops) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const plan = await prisma.billingPlan.create({
      data: {
        name,
        price,
        billingCycle,
        maxDistributors,
        maxShops,
        features: JSON.stringify(features || []),
        trialDays: trialDays || 7
      }
    })

    return NextResponse.json({ plan }, { status: 201 })
  } catch (error) {
    console.error('[Billing Plans] Create error:', error)
    return NextResponse.json(
      { error: 'Failed to create billing plan' },
      { status: 500 }
    )
  }
}
