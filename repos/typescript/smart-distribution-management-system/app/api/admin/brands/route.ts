import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await req.json()
    const { brandName, products } = body

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { tenantId: true }
    })

    if (!user?.tenantId) {
      return NextResponse.json({ error: 'Tenant not found' }, { status: 404 })
    }

    // Create or get brand
    const brand = await prisma.brand.upsert({
      where: {
        name_tenantId: {
          name: brandName,
          tenantId: user.tenantId
        }
      },
      create: {
        id: `brand-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        name: brandName,
        tenantId: user.tenantId,
        updatedAt: new Date()
      },
      update: {}
    })

    // Create products if provided
    if (products && Array.isArray(products) && user.tenantId) {
      await Promise.all(
        products.map((product: any) =>
          prisma.product.create({
            data: {
              id: `prod-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
              name: product.name,
              brandId: brand.id,
              tenantId: user.tenantId!,
              category: product.category,
              price: product.price,
              description: product.description,
              updatedAt: new Date()
            }
          })
        )
      )
    }

    return NextResponse.json({ success: true, brand })
  } catch (error) {
    console.error('Brand creation error:', error)
    return NextResponse.json({ error: 'Failed to create brand' }, { status: 500 })
  }
}

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { tenantId: true }
    })

    if (!user?.tenantId) {
      return NextResponse.json({ error: 'Tenant not found' }, { status: 404 })
    }

    const brands = await prisma.brand.findMany({
      where: { tenantId: user.tenantId },
      include: {
        Product: true,
        _count: { select: { Product: true } }
      },
      orderBy: { name: 'asc' }
    })

    return NextResponse.json({ brands })
  } catch (error) {
    console.error('Brands fetch error:', error)
    return NextResponse.json({ error: 'Failed to fetch brands' }, { status: 500 })
  }
}
