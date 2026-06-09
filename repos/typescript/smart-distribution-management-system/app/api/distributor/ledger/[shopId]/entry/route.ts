import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function POST(
  request: Request,
  { params }: { params: Promise<{ shopId: string }> }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { shopId } = await params
    const body = await request.json()
    const { type, amount, description } = body

    // Get shop current balance
    const shop = await prisma.shop.findUnique({
      where: { id: shopId },
      select: { currentBalance: true }
    })

    if (!shop) {
      return NextResponse.json({ error: 'Shop not found' }, { status: 404 })
    }

    // Get distributor
    const distributor = await prisma.distributor.findUnique({
      where: { userId: session.user.id }
    })

    if (!distributor) {
      return NextResponse.json({ error: 'Distributor not found' }, { status: 404 })
    }

    let amountDue = 0
    let cashReceived = 0
    let newBalance = shop.currentBalance

    if (type === 'sale') {
      amountDue = amount
      newBalance += amount
    } else if (type === 'payment') {
      cashReceived = amount
      newBalance -= amount
    }

    // Create ledger entry
    const entry = await prisma.ledgerEntry.create({
      data: {
        shopId,
        distributorId: distributor.id,
        recordedById: session.user.id,
        description,
        amountDue,
        cashReceived,
        balance: newBalance
      }
    })

    // Update shop balance
    await prisma.shop.update({
      where: { id: shopId },
      data: { currentBalance: newBalance }
    })

    return NextResponse.json(entry)
  } catch (error) {
    console.error('Ledger entry error:', error)
    return NextResponse.json({ error: 'Failed to create entry' }, { status: 500 })
  }
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ shopId: string }> }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { shopId } = await params

    const entries = await prisma.ledgerEntry.findMany({
      where: { shopId },
      include: {
        recordedBy: { select: { name: true } }
      },
      orderBy: { createdAt: 'desc' }
    })

    const shop = await prisma.shop.findUnique({
      where: { id: shopId },
      select: { name: true, ownerName: true, currentBalance: true }
    })

    return NextResponse.json({ entries, shop })
  } catch (error) {
    console.error('Ledger fetch error:', error)
    return NextResponse.json({ error: 'Failed to fetch ledger' }, { status: 500 })
  }
}
