import { getServerSession } from 'next-auth/next'
import { NextRequest, NextResponse } from 'next/server'
import { authOptions } from '@/lib/auth'
import prisma from '@/lib/prisma'

// Helper function to determine image type and convert buffer to base64
function bufferToBase64(buffer: Buffer, mimeType: string): string {
  const base64 = buffer.toString('base64')
  // Use the actual mime type from the file, fallback to jpeg if unknown
  const imageType = mimeType.replace('image/', '') || 'jpeg'
  return `data:image/${imageType};base64,${base64}`
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Check if user is a distributor
    if (session.user.role !== 'DISTRIBUTOR') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const formData = await req.formData()
    const file = formData.get('profileImage') as File

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 })
    }

    // Read file buffer
    const buffer = Buffer.from(await file.arrayBuffer())

    // Convert to base64 for storage (in a real app you might store on a file server or cloud storage)
    const base64Image = bufferToBase64(buffer, file.type)

    // Update user's profile image in the database
    const updatedUser = await prisma.user.update({
      where: { id: session.user.id },
      data: { profileImage: base64Image },
      select: { id: true, profileImage: true }
    })

    return NextResponse.json({
      success: true,
      imageUrl: updatedUser.profileImage
    })
  } catch (error) {
    console.error('Error uploading profile image:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Fetch user with profile image
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { profileImage: true }
    })

    return NextResponse.json({ profileImage: user?.profileImage || null })
  } catch (error) {
    console.error('Error fetching profile image:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}