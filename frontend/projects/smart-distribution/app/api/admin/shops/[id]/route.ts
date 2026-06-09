import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import prisma from '@/lib/prisma'
import { updateShopSchema } from '@/lib/validation'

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
    const validatedData = updateShopSchema.safeParse({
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

    const shop = await prisma.shop.update({
      where: { id },
      data: {
        ...(validatedData.data.name !== undefined && { name: validatedData.data.name }),
        ...(validatedData.data.ownerName !== undefined && { ownerName: validatedData.data.ownerName }),
        ...(validatedData.data.phone !== undefined && { phone: validatedData.data.phone }),
        ...(validatedData.data.address !== undefined && { address: validatedData.data.address }),
        ...(validatedData.data.latitude !== undefined && { latitude: validatedData.data.latitude }),
        ...(validatedData.data.longitude !== undefined && { longitude: validatedData.data.longitude })
      }
    })

    return NextResponse.json(shop)
  } catch (error) {
    console.error('Error updating shop:', error)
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
    await prisma.shop.delete({ where: { id } })

    return NextResponse.json({ message: 'Shop deleted successfully' })
  } catch (error) {
    console.error('Error deleting shop:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}