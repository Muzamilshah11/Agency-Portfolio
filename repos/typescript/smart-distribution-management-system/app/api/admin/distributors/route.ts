import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import prisma from '@/lib/prisma'
import bcrypt from 'bcryptjs'
import { createDistributorSchema } from '@/lib/validation'

export async function GET() {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const distributors = await prisma.distributor.findMany({
      include: {
        User: {
          select: {
            id: true,
            email: true,
            name: true,
            phone: true,
            createdAt: true
          }
        },
        ShopAssignment: {
          include: {
            Shop: true
          }
        },
        _count: {
          select: {
            Visit: true
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    })

    return NextResponse.json(distributors)
  } catch (error) {
    console.error('Error fetching distributors:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Check distributor limit before creating
    const { checkDistributorLimit } = await import('@/lib/usage-limits')
    const limitCheck = await checkDistributorLimit(session.user.tenantId)

    if (!limitCheck.allowed) {
      return NextResponse.json(
        {
          error: limitCheck.reason,
          current: limitCheck.current,
          limit: limitCheck.limit,
          needsUpgrade: true
        },
        { status: 403 }
      )
    }

    const body = await request.json()

    // Validate input using Zod
    const validatedData = createDistributorSchema.safeParse({
      email: body.email,
      password: body.password,
      name: body.name,
      phone: body.phone,
      visitThreshold: body.visitThreshold ? parseInt(String(body.visitThreshold)) : 7,
    })

    if (!validatedData.success) {
      return NextResponse.json(
        { error: 'Validation error', details: validatedData.error.flatten() },
        { status: 400 }
      )
    }

    const { email, password, name, phone, visitThreshold } = validatedData.data

    const existingUser = await prisma.user.findUnique({
      where: { email }
    })

    if (existingUser) {
      return NextResponse.json({ error: 'Email already exists' }, { status: 400 })
    }

    const hashedPassword = await bcrypt.hash(password, 12)

    const user = await prisma.user.create({
      data: {
        id: `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        email,
        password: hashedPassword,
        name,
        phone,
        role: 'DISTRIBUTOR',
        tenantId: session.user.tenantId,
        updatedAt: new Date()
      }
    })

    const distributor = await prisma.distributor.create({
      data: {
        id: `dist-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        userId: user.id,
        tenantId: session.user.tenantId,
        visitThreshold: visitThreshold ? parseInt(String(visitThreshold)) : 7,
        isActive: true,
        updatedAt: new Date()
      },
      include: {
        User: {
          select: {
            id: true,
            email: true,
            name: true,
            phone: true,
            createdAt: true
          }
        }
      }
    })

    return NextResponse.json(distributor, { status: 201 })
  } catch (error) {
    console.error('Error creating distributor:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}