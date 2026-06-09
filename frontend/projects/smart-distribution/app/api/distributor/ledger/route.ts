import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import prisma from '@/lib/prisma'
import { Decimal } from 'decimal.js'
import { ledgerEntrySchema } from '@/lib/validation'

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== 'DISTRIBUTOR') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const distributor = await prisma.distributor.findUnique({
      where: { userId: session.user.id }
    })

    if (!distributor) {
      return NextResponse.json({ error: 'Distributor not found' }, { status: 404 })
    }

    const body = await request.json()

    // Validate input using Zod
    const validatedData = ledgerEntrySchema.safeParse({
      shopId: body.shopId,
      amount: parseFloat(String(body.amount)),
      type: body.type,
      description: body.description
    })

    if (!validatedData.success) {
      return NextResponse.json(
        { error: 'Validation error', details: validatedData.error.flatten() },
        { status: 400 }
      )
    }

    const { shopId, amount, type, description } = validatedData.data

    const shop = await prisma.shop.findUnique({ where: { id: shopId } })
    if (!shop) {
      return NextResponse.json({ error: 'Shop not found' }, { status: 404 })
    }

    // For the new schema, we need to determine if it's an amountDue or cashReceived
    // If type is CREDIT, it means new due amount (increases balance)
    // If type is DEBIT, it means cash received (decreases balance)
    const amountDue = type === 'CREDIT' ? new Decimal(amount).toNumber() : 0
    const cashReceived = type === 'DEBIT' ? new Decimal(amount).toNumber() : 0

    const entry = await prisma.ledgerEntry.create({
      data: {
        shopId,
        distributorId: distributor.id,
        amountDue,
        cashReceived,
        balance: 0, // This will be updated by the trigger
        description,
        recordedById: session.user.id
      }
    })

    // The balance update happens automatically via a database trigger
    // But we still need to return the updated shop with the new balance
    const updatedShop = await prisma.shop.findUnique({ where: { id: shopId } })

    return NextResponse.json({ ...entry, balance: updatedShop?.currentBalance }, { status: 201 })
  } catch (error) {
    console.error('Error creating ledger entry:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}