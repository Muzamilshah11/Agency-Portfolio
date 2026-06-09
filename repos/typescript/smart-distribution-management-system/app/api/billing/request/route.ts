import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import prisma from '@/lib/prisma'
import { writeFile, mkdir } from 'fs/promises'
import path from 'path'

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized - Admin access required' }, { status: 403 })
    }

    const formData = await req.formData()
    const planId = formData.get('planId') as string
    const paymentMethod = formData.get('paymentMethod') as string
    const transactionId = formData.get('transactionId') as string
    const notes = formData.get('notes') as string
    const paymentProofFile = formData.get('paymentProof') as File | null

    if (!planId || !paymentMethod || !transactionId) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Get plan details
    const plan = await prisma.billingPlan.findUnique({
      where: { id: planId }
    })

    if (!plan || !plan.isActive) {
      return NextResponse.json({ error: 'Invalid or inactive plan' }, { status: 400 })
    }

    // Check if there's already a pending request
    const existingRequest = await prisma.planApprovalRequest.findFirst({
      where: {
        tenantId: session.user.tenantId,
        status: 'PENDING'
      }
    })

    if (existingRequest) {
      return NextResponse.json({ error: 'You already have a pending request' }, { status: 400 })
    }

    // Handle file upload
    let paymentProofPath = null
    if (paymentProofFile) {
      const bytes = await paymentProofFile.arrayBuffer()
      const buffer = Buffer.from(bytes)

      // Create uploads directory if it doesn't exist
      const uploadsDir = path.join(process.cwd(), 'public', 'uploads', 'payment-proofs')
      try {
        await mkdir(uploadsDir, { recursive: true })
      } catch (err) {
        // Directory might already exist
      }

      // Generate unique filename
      const filename = `${session.user.tenantId}-${Date.now()}-${paymentProofFile.name}`
      const filepath = path.join(uploadsDir, filename)

      await writeFile(filepath, buffer)
      paymentProofPath = `/uploads/payment-proofs/${filename}`
    }

    // Create approval request
    const request = await prisma.planApprovalRequest.create({
      data: {
        id: `req-${Date.now()}`,
        tenantId: session.user.tenantId,
        planId,
        requestedBy: session.user.id,
        status: 'PENDING',
        paymentMethod,
        transactionId,
        paymentProof: paymentProofPath,
        notes,
        requestedAt: new Date()
      },
      include: {
        BillingPlan: true
      }
    })

    return NextResponse.json({ request }, { status: 201 })
  } catch (error) {
    console.error('[Billing Request] Error:', error)
    return NextResponse.json(
      { error: 'Failed to submit request' },
      { status: 500 }
    )
  }
}
