import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import prisma from '@/lib/prisma'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ shopId: string }> }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== 'DISTRIBUTOR') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { shopId } = await params

    const entries = await prisma.ledgerEntry.findMany({
      where: { shopId },
      include: {
        distributor: {
          include: { user: { select: { name: true } } }
        },
        recordedBy: { select: { name: true } }
      },
      orderBy: { createdAt: 'desc' }
    })

    // Transform the entries to the old format for compatibility
    const transformedEntries = entries.map(entry => ({
      ...entry,
      // Calculate amount based on amountDue and cashReceived
      amount: entry.amountDue > 0 ? entry.amountDue : entry.cashReceived,
      type: entry.amountDue > 0 ? 'CREDIT' : 'DEBIT'
    }))

    return NextResponse.json(transformedEntries)
  } catch (error) {
    console.error('Error fetching ledger entries:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}