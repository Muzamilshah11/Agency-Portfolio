import { getServerSession } from 'next-auth/next'
import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { authOptions } from '@/lib/auth'
import prisma from '@/lib/prisma'

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Check if user is an admin
    if (session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const { defaultAdminEmail, defaultAdminPassword } = await req.json()

    // Validate the input
    if (!defaultAdminEmail || !defaultAdminPassword) {
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 })
    }

    // Check if the user performing this action is the current admin or another admin
    const currentAdmin = await prisma.user.findUnique({
      where: { id: session.user.id }
    })

    if (!currentAdmin) {
      return NextResponse.json({ error: 'Admin user not found' }, { status: 404 })
    }

    // Hash the new password
    const hashedPassword = await bcrypt.hash(defaultAdminPassword, 12)

    // Update the admin user's email and password
    // We should update the current admin user, not just the default one
    await prisma.user.update({
      where: { id: currentAdmin.id },
      data: {
        email: defaultAdminEmail,
        password: hashedPassword
      }
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error updating security settings:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Check if user is an admin
    if (session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    // Get the current admin user's email
    const adminUser = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { email: true, id: true }
    })

    return NextResponse.json({
      defaultAdminEmail: adminUser?.email || 'admin@sdms.com'
    })
  } catch (error) {
    console.error('Error fetching security settings:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}