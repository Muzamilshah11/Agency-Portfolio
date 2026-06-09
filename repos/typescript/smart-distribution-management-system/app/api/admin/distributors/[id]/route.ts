import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import prisma from '@/lib/prisma'
import { updateDistributorSchema } from '@/lib/validation'

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = await params
    const body = await request.json()

    // Validate input using Zod
    const validatedData = updateDistributorSchema.safeParse({
      visitThreshold: body.visitThreshold,
      isActive: body.isActive
    })

    if (!validatedData.success) {
      return NextResponse.json(
        { error: 'Validation error', details: validatedData.error.flatten() },
        { status: 400 }
      )
    }

    const { visitThreshold, isActive } = validatedData.data

    const distributor = await prisma.distributor.update({
      where: { id },
      data: {
        ...(visitThreshold !== undefined && { visitThreshold }),
        ...(isActive !== undefined && { isActive })
      },
      include: {
        User: {
          select: {
            id: true,
            email: true,
            name: true,
            phone: true
          }
        }
      }
    })

    return NextResponse.json(distributor)
  } catch (error) {
    console.error('Error updating distributor:', error)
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

    const { id } = await params

    const distributor = await prisma.distributor.findUnique({
      where: { id },
      include: { User: true }
    })

    if (!distributor) {
      return NextResponse.json({ error: 'Distributor not found' }, { status: 404 })
    }

    await prisma.distributor.delete({ where: { id } })
    await prisma.user.delete({ where: { id: distributor.userId } })

    return NextResponse.json({ message: 'Distributor deleted successfully' })
  } catch (error) {
    console.error('Error deleting distributor:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}