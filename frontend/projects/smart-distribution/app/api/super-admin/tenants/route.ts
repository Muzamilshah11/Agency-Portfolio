import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import prisma from '@/lib/prisma'

// GET /api/super-admin/tenants - Get all tenants with filtering
export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user || session.user.role !== 'SUPER_ADMIN') {
      return NextResponse.json({ error: 'Unauthorized - Super Admin access required' }, { status: 403 })
    }

    const { searchParams } = new URL(req.url)
    const filter = searchParams.get('filter') || 'ALL'

    const whereClause: any = {}
    if (filter !== 'ALL') {
      whereClause.subscriptionStatus = filter
    }

    const tenants = await prisma.tenant.findMany({
      where: whereClause,
      include: {
        subscription: {
          include: {
            plan: true
          }
        },
        _count: {
          select: { users: true }
        }
      },
      orderBy: { createdAt: 'desc' }
    })

    return NextResponse.json({ tenants })
  } catch (error) {
    console.error('[Super Admin Tenants] Error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch tenants' },
      { status: 500 }
    )
  }
}
