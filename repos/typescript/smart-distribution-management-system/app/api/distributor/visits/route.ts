import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import prisma from '@/lib/prisma'
import { visitSchema } from '@/lib/validation'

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
    const validatedData = visitSchema.safeParse({
      shopId: body.shopId,
      notes: body.notes,
      latitude: parseFloat(String(body.latitude)),
      longitude: parseFloat(String(body.longitude))
    })

    if (!validatedData.success) {
      return NextResponse.json(
        { error: 'Validation error', details: validatedData.error.flatten() },
        { status: 400 }
      )
    }

    const { shopId, notes, latitude, longitude } = validatedData.data

    const assignment = await prisma.shopAssignment.findUnique({
      where: {
        distributorId_shopId: {
          distributorId: distributor.id,
          shopId
        }
      }
    })

    if (!assignment) {
      return NextResponse.json({ error: 'Shop not assigned to you' }, { status: 403 })
    }

    const visit = await prisma.visit.create({
      data: {
        distributorId: distributor.id,
        shopId,
        latitude,
        longitude,
        notes
      }
    })

    return NextResponse.json(visit, { status: 201 })
  } catch (error) {
    console.error('Error creating visit:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}