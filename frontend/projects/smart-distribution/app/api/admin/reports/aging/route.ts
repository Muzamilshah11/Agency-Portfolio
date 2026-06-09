import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const shopId = searchParams.get('shopId')

    if (!shopId) {
      return NextResponse.json({ error: 'Shop ID required' }, { status: 400 })
    }

    const now = new Date()
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
    const sixtyDaysAgo = new Date(now.getTime() - 60 * 24 * 60 * 60 * 1000)
    const ninetyDaysAgo = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000)

    const entries = await prisma.ledgerEntry.findMany({
      where: {
        shopId,
        amountDue: { gt: 0 }
      },
      orderBy: { createdAt: 'desc' }
    })

    const aging = {
      current: 0,      // 0-30 days
      thirty: 0,       // 31-60 days
      sixty: 0,        // 61-90 days
      ninety: 0,       // 90+ days
      total: 0
    }

    entries.forEach(entry => {
      const balance = entry.balance || 0
      const date = new Date(entry.createdAt)

      if (date >= thirtyDaysAgo) {
        aging.current += balance
      } else if (date >= sixtyDaysAgo) {
        aging.thirty += balance
      } else if (date >= ninetyDaysAgo) {
        aging.sixty += balance
      } else {
        aging.ninety += balance
      }
      aging.total += balance
    })

    return NextResponse.json(aging)
  } catch (error) {
    console.error('Aging report error:', error)
    return NextResponse.json({ error: 'Failed to generate aging report' }, { status: 500 })
  }
}
