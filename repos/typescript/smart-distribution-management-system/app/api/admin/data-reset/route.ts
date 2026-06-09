import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await req.json()
    const { resetType, confirmPassword } = body

    // Get user with tenant
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      include: { Tenant: true }
    })

    if (!user?.tenantId) {
      return NextResponse.json({ error: 'Tenant not found' }, { status: 404 })
    }

    // Verify password for safety
    const bcrypt = require('bcryptjs')
    const isValid = await bcrypt.compare(confirmPassword, user.password)

    if (!isValid) {
      return NextResponse.json({ error: 'Invalid password' }, { status: 403 })
    }

    const tenantId = user.tenantId

    // Reset based on type
    switch (resetType) {
      case 'all':
        // Delete all tenant data except admin user
        await prisma.$transaction([
          prisma.chatHistory.deleteMany({ where: { tenantId } }),
          prisma.visit.deleteMany({ where: { Distributor: { tenantId } } }),
          prisma.ledgerEntry.deleteMany({ where: { Distributor: { tenantId } } }),
          prisma.shopAssignment.deleteMany({ where: { Distributor: { tenantId } } }),
          prisma.shop.deleteMany({ where: { tenantId } }),
          prisma.product.deleteMany({ where: { tenantId } }),
          prisma.brand.deleteMany({ where: { tenantId } }),
          prisma.distributor.deleteMany({ where: { tenantId } }),
          prisma.user.deleteMany({
            where: {
              tenantId,
              role: 'DISTRIBUTOR'
            }
          })
        ])
        break

      case 'shops':
        await prisma.$transaction([
          prisma.visit.deleteMany({ where: { Distributor: { tenantId } } }),
          prisma.ledgerEntry.deleteMany({ where: { Distributor: { tenantId } } }),
          prisma.shopAssignment.deleteMany({ where: { Distributor: { tenantId } } }),
          prisma.shop.deleteMany({ where: { tenantId } })
        ])
        break

      case 'distributors':
        await prisma.$transaction([
          prisma.visit.deleteMany({ where: { Distributor: { tenantId } } }),
          prisma.ledgerEntry.deleteMany({ where: { Distributor: { tenantId } } }),
          prisma.shopAssignment.deleteMany({ where: { Distributor: { tenantId } } }),
          prisma.distributor.deleteMany({ where: { tenantId } }),
          prisma.user.deleteMany({
            where: {
              tenantId,
              role: 'DISTRIBUTOR'
            }
          })
        ])
        break

      case 'products':
        await prisma.$transaction([
          prisma.product.deleteMany({ where: { tenantId } }),
          prisma.brand.deleteMany({ where: { tenantId } })
        ])
        break

      case 'ledger':
        await prisma.ledgerEntry.deleteMany({ where: { Distributor: { tenantId } } })
        await prisma.shop.updateMany({
          where: { tenantId },
          data: { currentBalance: 0 }
        })
        break

      case 'visits':
        await prisma.visit.deleteMany({ where: { Distributor: { tenantId } } })
        break

      case 'chat':
        await prisma.chatHistory.deleteMany({ where: { tenantId } })
        break

      default:
        return NextResponse.json({ error: 'Invalid reset type' }, { status: 400 })
    }

    return NextResponse.json({
      success: true,
      message: `${resetType} data reset successfully`,
      resetAt: new Date().toISOString()
    })
  } catch (error) {
    console.error('Data reset error:', error)
    return NextResponse.json({ error: 'Reset failed' }, { status: 500 })
  }
}

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { tenantId: true }
    })

    if (!user?.tenantId) {
      return NextResponse.json({ error: 'Tenant not found' }, { status: 404 })
    }

    // Get data counts for confirmation
    const [shops, distributors, products, brands, visits, ledger, chatHistory] = await Promise.all([
      prisma.shop.count({ where: { tenantId: user.tenantId } }),
      prisma.distributor.count({ where: { tenantId: user.tenantId } }),
      prisma.product.count({ where: { tenantId: user.tenantId } }),
      prisma.brand.count({ where: { tenantId: user.tenantId } }),
      prisma.visit.count({ where: { Distributor: { tenantId: user.tenantId } } }),
      prisma.ledgerEntry.count({ where: { Distributor: { tenantId: user.tenantId } } }),
      prisma.chatHistory.count({ where: { tenantId: user.tenantId } })
    ])

    return NextResponse.json({
      counts: {
        shops,
        distributors,
        products,
        brands,
        visits,
        ledger,
        chatHistory
      }
    })
  } catch (error) {
    console.error('Data count error:', error)
    return NextResponse.json({ error: 'Failed to fetch counts' }, { status: 500 })
  }
}
