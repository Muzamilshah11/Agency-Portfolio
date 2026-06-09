import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import prisma from '@/lib/prisma'
import { assignShopSchema } from '@/lib/validation'

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id: shopId } = await params
    const body = await request.json()

    // Validate input using Zod
    const validatedData = assignShopSchema.safeParse({
      distributorId: body.distributorId,
    })

    if (!validatedData.success) {
      return NextResponse.json(
        { error: 'Validation error', details: validatedData.error.flatten() },
        { status: 400 }
      )
    }

    const { distributorId } = validatedData.data

    const assignment = await prisma.shopAssignment.create({
      data: {
        shopId,
        distributorId
      }
    })

    return NextResponse.json(assignment, { status: 201 })
  } catch (error: unknown) {
    if (error && typeof error === 'object' && 'code' in error && error.code === 'P2002') {
      return NextResponse.json({ error: 'Shop already assigned to this distributor' }, { status: 400 })
    }
    console.error('Error assigning shop:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id: shopId } = await params
    const { searchParams } = new URL(request.url)
    const distributorId = searchParams.get('distributorId')

    if (!distributorId) {
      return NextResponse.json({ error: 'Distributor ID required' }, { status: 400 })
    }

    await prisma.shopAssignment.delete({
      where: {
        distributorId_shopId: {
          distributorId,
          shopId
        }
      }
    })

    return NextResponse.json({ message: 'Assignment removed' })
  } catch (error) {
    console.error('Error removing assignment:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}