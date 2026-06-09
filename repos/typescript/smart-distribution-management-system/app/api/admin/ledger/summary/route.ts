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

    // Get total market credit (sum of all shop balances)
    const totalMarketCreditResult = await prisma.shop.aggregate({
      _sum: {
        currentBalance: true
      }
    })

    // Get today's collection (sum of cash received today)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)

    const todaysCollectionResult = await prisma.ledgerEntry.aggregate({
      _sum: {
        cashReceived: true
      },
      where: {
        createdAt: {
          gte: today,
          lt: tomorrow
        }
      }
    })

    // Get total number of shops
    const totalShops = await prisma.shop.count()

    // Get number of shops with outstanding balance (currentBalance > 0)
    const shopsWithOutstanding = await prisma.shop.count({
      where: {
        currentBalance: {
          gt: 0
        }
      }
    })

    const summary = {
      totalMarketCredit: totalMarketCreditResult._sum.currentBalance || 0,
      todaysCollection: todaysCollectionResult._sum.cashReceived || 0,
      totalShops,
      shopsWithOutstanding
    }

    return NextResponse.json(summary)
  } catch (error) {
    console.error('Error fetching ledger summary:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}