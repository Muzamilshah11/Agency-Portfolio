import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import prisma from '@/lib/prisma'

export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const distributorId = searchParams.get('distributorId')
    const shopId = searchParams.get('shopId')
    const limit = parseInt(searchParams.get('limit') || '50')
    const offset = parseInt(searchParams.get('offset') || '0')

    const where: Record<string, unknown> = {}
    if (distributorId) where.distributorId = distributorId
    if (shopId) where.shopId = shopId

    const [visits, total] = await Promise.all([
      prisma.visit.findMany({
        where,
        include: {
          distributor: {
            include: { user: { select: { name: true } } }
          },
          shop: { select: { name: true, ownerName: true } }
        },
        orderBy: { visitedAt: 'desc' },
        take: limit,
        skip: offset
      }),
      prisma.visit.count({ where })
    ])

    return NextResponse.json({ visits, total })
  } catch (error) {
    console.error('Error fetching visits:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}