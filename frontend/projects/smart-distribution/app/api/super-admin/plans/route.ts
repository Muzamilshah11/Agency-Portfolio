import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import prisma from '@/lib/prisma'
import { randomUUID } from 'crypto'

// GET /api/super-admin/plans - Get all billing plans for super admin
export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user || session.user.role !== 'SUPER_ADMIN') {
      return NextResponse.json({ error: 'Unauthorized - Super Admin access required' }, { status: 403 })
    }

    const plans = await prisma.billingPlan.findMany({
      orderBy: { price: 'asc' },
      include: {
        _count: {
          select: {
            Subscription: true,
            PlanApprovalRequest: true
          }
        }
      }
    })

    return NextResponse.json({ plans })
  } catch (error) {
    console.error('[Super Admin Plans] Error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch plans' },
      { status: 500 }
    )
  }
}

// POST /api/super-admin/plans - Create new billing plan
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user || session.user.role !== 'SUPER_ADMIN') {
      return NextResponse.json({ error: 'Unauthorized - Super Admin access required' }, { status: 403 })
    }

    const body = await req.json()
    const {
      name,
      description,
      price,
      currency,
      billingCycle,
      maxUsers,
      maxDistributors,
      maxShops,
      features,
      isTrial,
      trialDays
    } = body

    if (!name || !billingCycle || !maxDistributors || !maxShops) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const featuresArray = Array.isArray(features) ? features : []

    const plan = await prisma.billingPlan.create({
      data: {
        id: randomUUID(),
        name,
        description: description || '',
        price: isTrial ? 0 : (price || 0),
        currency: currency || 'PKR',
        billingCycle,
        maxUsers: maxUsers || 10,
        maxDistributors,
        maxShops,
        features: featuresArray,
        disabledFeatures: [],
        isTrial: isTrial || false,
        trialDays: isTrial ? (trialDays || 30) : null,
        isActive: true,
        updatedAt: new Date()
      }
    })

    // Log activity
    await prisma.activityLog.create({
      data: {
        id: randomUUID(),
        tenantId: session.user.tenantId,
        userId: session.user.id,
        action: 'CREATE',
        entityType: 'BILLING_PLAN',
        entityId: plan.id,
        details: `Created billing plan: ${name}`,
        ipAddress: req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || null,
        userAgent: req.headers.get('user-agent') || null,
      }
    })

    return NextResponse.json({ plan }, { status: 201 })
  } catch (error) {
    console.error('[Super Admin Plans] Create error:', error)

    // Better error handling
    let errorMessage = 'Failed to create plan'

    if (error instanceof Error) {
      // Check for specific Prisma errors
      if (error.message.includes('Unique constraint')) {
        errorMessage = 'A plan with this name already exists'
      } else if (error.message.includes('Foreign key constraint')) {
        errorMessage = 'Invalid reference data provided'
      } else if (error.message.includes('Required field')) {
        errorMessage = 'Missing required fields. Please fill all mandatory fields.'
      } else {
        errorMessage = `Error: ${error.message}`
      }
    }

    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    )
  }
}
