import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import prisma from '@/lib/prisma'
import { shopSchema } from '@/lib/validation'

export async function GET() {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== 'DISTRIBUTOR') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const distributor = await prisma.distributor.findUnique({
      where: { userId: session.user.id }
    })

    if (!distributor) {
      return NextResponse.json({ error: 'Distributor not found' }, { status: 404 })
    }

    const shops = await prisma.shopAssignment.findMany({
      where: { distributorId: distributor.id },
      include: {
        shop: {
          include: {
            visits: {
              orderBy: { visitedAt: 'desc' },
              take: 1
            },
            ledgerEntries: {
              orderBy: { createdAt: 'desc' },
              take: 10,
              include: {
                recordedBy: true
              }
            }
          }
        }
      }
    })

    const shopsWithBalance = shops.map(assignment => ({
      ...assignment.shop,
      balance: assignment.shop.currentBalance,
      lastVisit: assignment.shop.visits[0]?.visitedAt || null,
      assignedAt: assignment.assignedAt
    }))

    return NextResponse.json(shopsWithBalance)
  } catch (error) {
    console.error('Error fetching shops:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== 'DISTRIBUTOR') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const distributor = await prisma.distributor.findUnique({
      where: { userId: session.user.id }
    })

    if (!distributor) {
      return NextResponse.json({ error: 'Distributor not found' }, { status: 404 })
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

    // Create the shop
    const shop = await prisma.shop.create({
      data: {
        name,
        ownerName,
        phone,
        address,
        latitude,
        longitude,
        currentBalance: 0, // Default balance
        tenantId: session.user.tenantId
      }
    })

    // Auto-assign the shop to the current distributor
    await prisma.shopAssignment.create({
      data: {
        distributorId: distributor.id,
        shopId: shop.id
      }
    })

    return NextResponse.json(shop, { status: 201 })
  } catch (error) {
    console.error('Error creating shop:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}