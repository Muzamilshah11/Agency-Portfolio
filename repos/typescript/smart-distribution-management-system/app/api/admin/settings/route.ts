import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import prisma from '@/lib/prisma'
import { settingsSchema } from '@/lib/validation'

export async function GET() {
  try {
    // Allow public access to GET settings (needed for login page)
    let settings = await prisma.settings.findFirst()
    if (!settings) {
      // Get or create default tenant
      let tenant = await prisma.tenant.findFirst()
      if (!tenant) {
        tenant = await prisma.tenant.create({
          data: {
            id: `tenant-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            businessName: 'My Wholesale Business',
            businessType: 'Wholesale',
            updatedAt: new Date()
          }
        })
      }

      settings = await prisma.settings.create({
        data: {
          id: 'default',
          businessName: 'My Wholesale Business',
          currencyCode: 'PKR',
          defaultThreshold: 7,
          tenantId: tenant.id
        }
      })
    }

    return NextResponse.json(settings)
  } catch (error) {
    console.error('Error fetching settings:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()

    // Validate input using Zod
    const validatedData = settingsSchema.safeParse({
      businessName: body.businessName,
      logoUrl: body.logoUrl || null,
      currencyCode: body.currencyCode,
      defaultThreshold: parseInt(String(body.defaultThreshold))
    })

    if (!validatedData.success) {
      return NextResponse.json(
        { error: 'Validation error', details: validatedData.error.flatten() },
        { status: 400 }
      )
    }

    const { businessName, logoUrl, currencyCode, defaultThreshold } = validatedData.data

    // Get or create default tenant
    let tenant = await prisma.tenant.findFirst()
    if (!tenant) {
      tenant = await prisma.tenant.create({
        data: {
          businessName: businessName || 'My Wholesale Business',
          businessType: 'Wholesale'
        }
      })
    }

    const settings = await prisma.settings.upsert({
      where: { id: 'default' },
      update: { businessName, logoUrl, currencyCode, defaultThreshold },
      create: {
        id: 'default',
        businessName,
        logoUrl,
        currencyCode,
        defaultThreshold,
        tenantId: tenant.id
      }
    })

    return NextResponse.json(settings)
  } catch (error) {
    console.error('Error saving settings:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}