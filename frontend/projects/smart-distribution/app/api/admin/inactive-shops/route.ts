import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import prisma from '@/lib/prisma'

export async function GET() {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Settings model not in schema, using default threshold
    const defaultThreshold = 7

    const assignments = await prisma.shopAssignment.findMany({
      include: {
        Distributor: {
          include: { User: { select: { name: true } } }
        },
        Shop: {
          include: {
            Visit: {
              orderBy: { visitedAt: 'desc' },
              take: 1
            }
          }
        }
      }
    })

    const inactiveShops = assignments
      .map((assignment: { Distributor: { visitThreshold: number; User: { name: string } }; Shop: { Visit: { visitedAt: Date | null }[] } }) => {
        const threshold = assignment.Distributor.visitThreshold || defaultThreshold
        const lastVisit = assignment.Shop.Visit[0]?.visitedAt
        const daysSince = lastVisit
          ? Math.floor((Date.now() - new Date(lastVisit).getTime()) / (1000 * 60 * 60 * 24))
          : Infinity
        const daysOverdue = daysSince - threshold

        return {
          shop: assignment.Shop,
          lastVisit: lastVisit || null,
          daysSince,
          daysOverdue,
          distributor: assignment.Distributor,
          distributorName: assignment.Distributor.User.name,
          threshold
        }
      })
      .filter((item: { daysOverdue: number }) => item.daysOverdue > 0)
      .sort((a: { daysOverdue: number }, b: { daysOverdue: number }) => b.daysOverdue - a.daysOverdue)

    return NextResponse.json(inactiveShops)
  } catch (error) {
    console.error('Error fetching inactive shops:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}