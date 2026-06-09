import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import prisma from '@/lib/prisma'
import { randomUUID } from 'crypto'

// PUT /api/super-admin/plans/[id] - Update billing plan
export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const session = await getServerSession(authOptions)
    if (!session?.user || session.user.role !== 'SUPER_ADMIN') {
      return NextResponse.json({ error: 'Unauthorized - Super Admin access required' }, { status: 403 })
    }

    const body = await req.json()
    const { name, price, billingCycle, maxDistributors, maxShops, features } = body

    const featuresArray = typeof features === 'string'
      ? features.split(',').map((f: string) => f.trim()).filter(Boolean)
      : features

    const plan = await prisma.billingPlan.update({
      where: { id },
      data: {
        name,
        price,
        billingCycle,
        maxDistributors,
        maxShops,
        features: JSON.stringify(featuresArray),
        updatedAt: new Date()
      }
    })

    // Log activity
    await prisma.activityLog.create({
      data: {
        id: randomUUID(),
        tenantId: session.user.tenantId,
        userId: session.user.id,
        action: 'UPDATE',
        entityType: 'BILLING_PLAN',
        entityId: plan.id,
        details: `Updated billing plan: ${name}`,
        ipAddress: req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || null,
        userAgent: req.headers.get('user-agent') || null,
      }
    })

    return NextResponse.json({ plan })
  } catch (error) {
    console.error('[Super Admin Plans] Update error:', error)
    return NextResponse.json(
      { error: 'Failed to update plan' },
      { status: 500 }
    )
  }
}

// PATCH /api/super-admin/plans/[id] - Update plan (full or partial)
export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const session = await getServerSession(authOptions)
    if (!session?.user || session.user.role !== 'SUPER_ADMIN') {
      return NextResponse.json({ error: 'Unauthorized - Super Admin access required' }, { status: 403 })
    }

    const body = await req.json()

    // If only isActive is provided, just toggle status
    if (Object.keys(body).length === 1 && 'isActive' in body) {
      const plan = await prisma.billingPlan.update({
        where: { id },
        data: {
          isActive: body.isActive,
          updatedAt: new Date()
        }
      })

      await prisma.activityLog.create({
        data: {
          id: randomUUID(),
          tenantId: session.user.tenantId,
          userId: session.user.id,
          action: 'UPDATE',
          entityType: 'BILLING_PLAN',
          entityId: plan.id,
          details: `${body.isActive ? 'Activated' : 'Deactivated'} billing plan: ${plan.name}`,
          ipAddress: req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || null,
          userAgent: req.headers.get('user-agent') || null,
        }
      })

      return NextResponse.json({ plan })
    }

    // If only disabledFeatures is provided, update feature toggles
    if (Object.keys(body).length === 1 && 'disabledFeatures' in body) {
      const plan = await prisma.billingPlan.update({
        where: { id },
        data: {
          disabledFeatures: body.disabledFeatures,
          updatedAt: new Date()
        }
      })

      await prisma.activityLog.create({
        data: {
          id: randomUUID(),
          tenantId: session.user.tenantId,
          userId: session.user.id,
          action: 'UPDATE',
          entityType: 'BILLING_PLAN',
          entityId: plan.id,
          details: `Updated feature toggles for plan: ${plan.name}`,
          ipAddress: req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || null,
          userAgent: req.headers.get('user-agent') || null,
        }
      })

      return NextResponse.json({ plan })
    }

    // Full update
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
      disabledFeatures,
      isTrial,
      trialDays
    } = body

    const featuresArray = Array.isArray(features) ? features : []
    const disabledFeaturesArray = Array.isArray(disabledFeatures) ? disabledFeatures : []

    const plan = await prisma.billingPlan.update({
      where: { id },
      data: {
        name,
        description,
        price: isTrial ? 0 : price,
        currency,
        billingCycle,
        maxUsers,
        maxDistributors,
        maxShops,
        features: featuresArray,
        disabledFeatures: disabledFeaturesArray,
        isTrial: isTrial || false,
        trialDays: isTrial ? trialDays : null,
        updatedAt: new Date()
      }
    })

    await prisma.activityLog.create({
      data: {
        id: randomUUID(),
        tenantId: session.user.tenantId,
        userId: session.user.id,
        action: 'UPDATE',
        entityType: 'BILLING_PLAN',
        entityId: plan.id,
        details: `Updated billing plan: ${name}`,
        ipAddress: req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || null,
        userAgent: req.headers.get('user-agent') || null,
      }
    })

    return NextResponse.json({ plan })
  } catch (error) {
    console.error('[Super Admin Plans] Update error:', error)
    return NextResponse.json(
      { error: 'Failed to update plan' },
      { status: 500 }
    )
  }
}

// DELETE /api/super-admin/plans/[id] - Delete billing plan
export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const session = await getServerSession(authOptions)
    if (!session?.user || session.user.role !== 'SUPER_ADMIN') {
      return NextResponse.json({ error: 'Unauthorized - Super Admin access required' }, { status: 403 })
    }

    const plan = await prisma.billingPlan.findUnique({ where: { id } })
    if (!plan) {
      return NextResponse.json({ error: 'Plan not found' }, { status: 404 })
    }

    // Check if plan has active subscriptions
    const activeSubscriptions = await prisma.subscription.count({
      where: { planId: id, status: 'ACTIVE' }
    })

    if (activeSubscriptions > 0) {
      return NextResponse.json(
        { error: 'Cannot delete plan with active subscriptions' },
        { status: 400 }
      )
    }

    // Check if plan has pending approval requests
    const pendingRequests = await prisma.planApprovalRequest.count({
      where: { planId: id, status: 'PENDING' }
    })

    if (pendingRequests > 0) {
      return NextResponse.json(
        { error: 'Cannot delete plan with pending approval requests' },
        { status: 400 }
      )
    }

    // Delete all non-pending approval requests first
    await prisma.planApprovalRequest.deleteMany({
      where: { planId: id }
    })

    // Now delete the plan
    await prisma.billingPlan.delete({ where: { id } })

    // Log activity
    await prisma.activityLog.create({
      data: {
        id: randomUUID(),
        tenantId: session.user.tenantId,
        userId: session.user.id,
        action: 'DELETE',
        entityType: 'BILLING_PLAN',
        entityId: id,
        details: `Deleted billing plan: ${plan.name}`,
        ipAddress: req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || null,
        userAgent: req.headers.get('user-agent') || null,
      }
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('[Super Admin Plans] Delete error:', error)
    return NextResponse.json(
      { error: 'Failed to delete plan' },
      { status: 500 }
    )
  }
}
