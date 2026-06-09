import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import prisma from '@/lib/prisma'
import { shopSchema } from '@/lib/validation'

export async function GET() {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const shops = await prisma.shop.findMany({
      include: {
        assignments: {
          include: {
            distributor: {
              include: { user: { select: { name: true } } }
            }
          }
        },
        visits: {
          orderBy: { visitedAt: 'desc' },
          take: 1
        },
        _count: { select: { ledgerEntries: true } }
      },
      orderBy: { createdAt: 'desc' }
    })

    // Transform the data to match the new schema
    const transformedShops = shops.map(shop => ({
      ...shop,
      currentBalance: shop.currentBalance
    }))

    return NextResponse.json(transformedShops)
  } catch (error) {
    console.error('Error fetching shops:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Check shop limit before creating
    const { checkShopLimit } = await import('@/lib/usage-limits')
    const limitCheck = await checkShopLimit(session.user.tenantId)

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
    const validatedData = shopSchema.safeParse({
      name: body.name,
      ownerName: body.ownerName,
      phone: body.phone,
      address: body.address,
      latitude: body.latitude ? parseFloat(String(body.latitude)) : null,
      longitude: body.longitude ? parseFloat(String(body.longitude)) : null,
    })

    if (!validatedData.success) {
      return NextResponse.json(
        { error: 'Validation error', details: validatedData.error.flatten() },
        { status: 400 }
      )
    }

    const { name, ownerName, phone, address, latitude, longitude } = validatedData.data

    const shop = await prisma.shop.create({
      data: {
        name,
        ownerName,
        phone,
        address,
        latitude: latitude ? parseFloat(String(latitude)) : null,
        longitude: longitude ? parseFloat(String(longitude)) : null,
        tenantId: session.user.tenantId
      }
    })

    return NextResponse.json(shop, { status: 201 })
  } catch (error) {
    console.error('Error creating shop:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}