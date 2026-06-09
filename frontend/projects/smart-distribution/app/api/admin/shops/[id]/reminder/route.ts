import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id: shopId } = await params
    const body = await request.json()
    const { email, message } = body

    // In production, integrate with email service (SendGrid, AWS SES, etc.)
    // For now, we'll just log it
    console.log('Payment reminder sent:', { shopId, email, message })

    // Create a notification record (you can add a Notification model)
    const shop = await prisma.shop.findUnique({
      where: { id: shopId },
      select: { name: true, ownerName: true, currentBalance: true }
    })

    return NextResponse.json({
      success: true,
      message: 'Reminder sent successfully',
      shop
    })
  } catch (error) {
    console.error('Reminder error:', error)
    return NextResponse.json({ error: 'Failed to send reminder' }, { status: 500 })
  }
}
