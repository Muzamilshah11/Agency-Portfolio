import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import prisma from '@/lib/prisma'
import { sendWelcomeEmail } from '@/lib/email'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { businessName, businessType, name, email, password, phone, planId } = body

    // Validate required fields
    if (!businessName || !name || !email || !password) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Check if email already exists
    const existingUser = await prisma.user.findUnique({
      where: { email: email.toLowerCase().trim() }
    })

    if (existingUser) {
      return NextResponse.json(
        { error: 'Email already registered' },
        { status: 400 }
      )
    }

    // Get the selected plan or default to Growth
    const planMap: Record<string, string> = {
      'starter': 'starter',
      'growth': 'professional',
      'professional': 'enterprise',
      'starter-yearly': 'starter-yearly',
      'growth-yearly': 'professional-yearly',
      'professional-yearly': 'enterprise-yearly'
    }

    const selectedPlanId = planMap[planId] || 'professional'

    const plan = await prisma.billingPlan.findFirst({
      where: {
        id: selectedPlanId,
        isActive: true
      }
    })

    if (!plan) {
      return NextResponse.json(
        { error: 'Invalid plan selected' },
        { status: 400 }
      )
    }

    // Create slug from business name
    const baseSlug = businessName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')

    // Check if slug exists and make it unique
    let slug = baseSlug
    let counter = 1
    while (await prisma.tenant.findUnique({ where: { slug } })) {
      slug = `${baseSlug}-${counter}`
      counter++
    }

    // Calculate trial end date
    const trialEndsAt = new Date()
    trialEndsAt.setDate(trialEndsAt.getDate() + plan.trialDays)

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10)

    // Create tenant, user, and subscription in a transaction
    const result = await prisma.$transaction(async (tx) => {
      // Create tenant
      const tenant = await tx.tenant.create({
        data: {
          slug,
          businessName,
          businessType: businessType || null,
          subscriptionStatus: 'TRIAL',
          trialEndsAt,
          currentDistributors: 0,
          currentShops: 0
        }
      })

      // Create user with ADMIN role
      const user = await tx.user.create({
        data: {
          email: email.toLowerCase().trim(),
          password: hashedPassword,
          name,
          phone: phone || null,
          role: 'ADMIN',
          tenantId: tenant.id
        }
      })

      // Create subscription with trial
      const subscription = await tx.subscription.create({
        data: {
          tenantId: tenant.id,
          planId: plan.id,
          status: 'TRIAL',
          startDate: new Date(),
          endDate: trialEndsAt,
          trialEndsAt,
          isTrialUsed: true,
          autoRenew: true
        }
      })

      return { tenant, user, subscription }
    })

    // Send welcome email
    await sendWelcomeEmail({
      businessName: result.tenant.businessName,
      email: result.user.email,
      trialEndsAt: result.subscription.trialEndsAt!,
      loginUrl: `${process.env.NEXTAUTH_URL || 'http://localhost:3002'}/auth/signin`
    })

    return NextResponse.json({
      success: true,
      message: 'Account created successfully',
      tenant: {
        id: result.tenant.id,
        slug: result.tenant.slug,
        businessName: result.tenant.businessName
      },
      user: {
        id: result.user.id,
        email: result.user.email,
        name: result.user.name
      },
      trial: {
        endsAt: result.subscription.trialEndsAt,
        daysRemaining: plan.trialDays
      }
    }, { status: 201 })

  } catch (error) {
    console.error('[Signup] Error:', error)
    return NextResponse.json(
      { error: 'Failed to create account' },
      { status: 500 }
    )
  }
}
