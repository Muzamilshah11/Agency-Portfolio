'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { getServerSession } from 'next-auth'
import { authOptions } from './auth'
import prisma from './prisma'
import { z } from 'zod'
import { shopSchema, ledgerEntrySchema, distributorSchema, visitSchema, settingsSchema, createDistributorSchema, updateShopSchema, assignShopSchema, updateDistributorSchema } from './validation'
import bcrypt from 'bcryptjs'

// Server action to create a shop
export async function createShop(prevState: any, formData: FormData) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== 'DISTRIBUTOR') {
      return { error: 'Unauthorized' }
    }

    const distributor = await prisma.distributor.findUnique({
      where: { userId: session.user.id }
    })

    if (!distributor) {
      return { error: 'Distributor not found' }
    }

    // Parse form data
    const rawFormData = {
      name: formData.get('name') as string,
      ownerName: formData.get('ownerName') as string,
      phone: formData.get('phone') as string,
      address: formData.get('address') as string,
      latitude: formData.get('latitude') ? parseFloat(formData.get('latitude') as string) : null,
      longitude: formData.get('longitude') ? parseFloat(formData.get('longitude') as string) : null,
    }

    // Validate using Zod
    const validatedData = shopSchema.parse(rawFormData)

    // Create the shop
    const shop = await prisma.shop.create({
      data: {
        name: validatedData.name,
        ownerName: validatedData.ownerName,
        phone: validatedData.phone || '',
        address: validatedData.address,
        latitude: validatedData.latitude,
        longitude: validatedData.longitude,
        currentBalance: 0, // Default balance
        tenantId: session.user.tenantId
      }
    })

    // Auto-assign the shop to the current distributor
    await prisma.shopAssignment.create({
      data: {
        distributorId: distributor.id,
        shopId: shop.id
      }
    })

    revalidatePath('/distributor/shops')
    redirect('/distributor/shops')
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { error: 'Validation error', details: error.flatten() }
    }
    console.error('Error creating shop:', error)
    return { error: 'Failed to create shop' }
  }
}

// Server action to create a ledger entry
export async function createLedgerEntry(prevState: any, formData: FormData) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== 'DISTRIBUTOR') {
      return { error: 'Unauthorized' }
    }

    const distributor = await prisma.distributor.findUnique({
      where: { userId: session.user.id }
    })

    if (!distributor) {
      return { error: 'Distributor not found' }
    }

    // Parse form data
    const rawFormData = {
      shopId: formData.get('shopId') as string,
      amount: parseFloat(formData.get('amount') as string),
      type: formData.get('type') as 'CREDIT' | 'DEBIT',
      description: formData.get('description') as string,
    }

    // Validate using Zod
    const validatedData = ledgerEntrySchema.parse(rawFormData)

    const { shopId, amount, type, description } = validatedData

    const shop = await prisma.shop.findUnique({ where: { id: shopId } })
    if (!shop) {
      return { error: 'Shop not found' }
    }

    // For the new schema, we need to determine if it's an amountDue or cashReceived
    // If type is CREDIT, it means new due amount (increases balance)
    // If type is DEBIT, it means cash received (decreases balance)
    const amountDue = type === 'CREDIT' ? amount : 0
    const cashReceived = type === 'DEBIT' ? amount : 0

    await prisma.ledgerEntry.create({
      data: {
        shopId,
        distributorId: distributor.id,
        amountDue,
        cashReceived,
        balance: 0, // This will be updated by the trigger
        description: description || '',
        recordedById: session.user.id
      }
    })

    revalidatePath(`/distributor/shops`)
    revalidatePath(`/distributor/ledger`)
    return { success: true }
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { error: 'Validation error', details: error.flatten() }
    }
    console.error('Error creating ledger entry:', error)
    return { error: 'Failed to create ledger entry' }
  }
}

// Server action to update settings
export async function updateSettings(prevState: any, formData: FormData) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== 'ADMIN') {
      return { error: 'Unauthorized' }
    }

    // Parse form data
    const rawFormData = {
      businessName: formData.get('businessName') as string,
      logoUrl: formData.get('logoUrl') as string,
      currencyCode: formData.get('currencyCode') as string,
      defaultThreshold: parseInt(formData.get('defaultThreshold') as string),
    }

    // Validate using Zod
    const validatedData = settingsSchema.parse(rawFormData)

    // Get or create default tenant
    let tenant = await prisma.tenant.findFirst()
    if (!tenant) {
      tenant = await prisma.tenant.create({
        data: {
          businessName: validatedData.businessName || 'My Wholesale Business',
          businessType: 'Wholesale'
        }
      })
    }

    await prisma.settings.upsert({
      where: { id: 'default' },
      update: validatedData,
      create: { id: 'default', ...validatedData, tenantId: tenant.id }
    })

    revalidatePath('/admin/settings')
    return { success: true }
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { error: 'Validation error', details: error.flatten() }
    }
    console.error('Error updating settings:', error)
    return { error: 'Failed to update settings' }
  }
}

// Server action to create a visit
export async function createVisit(prevState: any, formData: FormData) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== 'DISTRIBUTOR') {
      return { error: 'Unauthorized' }
    }

    const distributor = await prisma.distributor.findUnique({
      where: { userId: session.user.id }
    })

    if (!distributor) {
      return { error: 'Distributor not found' }
    }

    // Parse form data
    const rawFormData = {
      shopId: formData.get('shopId') as string,
      notes: formData.get('notes') as string,
      latitude: parseFloat(formData.get('latitude') as string),
      longitude: parseFloat(formData.get('longitude') as string),
    }

    // Validate using Zod
    const validatedData = visitSchema.parse(rawFormData)

    const { shopId, notes, latitude, longitude } = validatedData

    // Check if the shop is assigned to this distributor
    const assignment = await prisma.shopAssignment.findUnique({
      where: {
        distributorId_shopId: {
          distributorId: distributor.id,
          shopId
        }
      }
    })

    if (!assignment) {
      return { error: 'Shop not assigned to you' }
    }

    const visit = await prisma.visit.create({
      data: {
        distributorId: distributor.id,
        shopId,
        latitude,
        longitude,
        notes
      }
    })

    revalidatePath(`/distributor/shops/${shopId}`)
    revalidatePath('/distributor/visits')
    return { success: true, visit }
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { error: 'Validation error', details: error.flatten() }
    }
    console.error('Error creating visit:', error)
    return { error: 'Failed to create visit' }
  }
}

// Server action to create a distributor
export async function createDistributor(prevState: any, formData: FormData) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== 'ADMIN') {
      return { error: 'Unauthorized' }
    }

    // Parse form data
    const rawFormData = {
      email: formData.get('email') as string,
      password: formData.get('password') as string,
      name: formData.get('name') as string,
      phone: formData.get('phone') as string,
      visitThreshold: parseInt(formData.get('visitThreshold') as string) || 7,
    }

    // Validate using Zod
    const validatedData = createDistributorSchema.parse(rawFormData)

    const { email, password, name, phone, visitThreshold } = validatedData

    const existingUser = await prisma.user.findUnique({
      where: { email }
    })

    if (existingUser) {
      return { error: 'Email already exists' }
    }

    const hashedPassword = await bcrypt.hash(password, 12)

    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name,
        phone,
        role: 'DISTRIBUTOR',
        tenantId: session.user.tenantId
      }
    })

    const distributor = await prisma.distributor.create({
      data: {
        userId: user.id,
        tenantId: session.user.tenantId,
        visitThreshold,
        isActive: true
      }
    })

    revalidatePath('/admin/distributors')
    return { success: true, distributor }
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { error: 'Validation error', details: error.flatten() }
    }
    console.error('Error creating distributor:', error)
    return { error: 'Failed to create distributor' }
  }
}

// Server action to update a shop
export async function updateShop(shopId: string, prevState: any, formData: FormData) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== 'ADMIN') {
      return { error: 'Unauthorized' }
    }

    // Parse form data
    const rawFormData = {
      name: formData.get('name') as string,
      ownerName: formData.get('ownerName') as string,
      phone: formData.get('phone') as string,
      address: formData.get('address') as string,
      latitude: formData.get('latitude') ? parseFloat(formData.get('latitude') as string) : null,
      longitude: formData.get('longitude') ? parseFloat(formData.get('longitude') as string) : null,
    }

    // Validate using Zod
    const validatedData = updateShopSchema.parse(rawFormData)

    const shop = await prisma.shop.update({
      where: { id: shopId },
      data: {
        ...(validatedData.name !== undefined && { name: validatedData.name }),
        ...(validatedData.ownerName !== undefined && { ownerName: validatedData.ownerName }),
        ...(validatedData.phone !== undefined && { phone: validatedData.phone }),
        ...(validatedData.address !== undefined && { address: validatedData.address }),
        ...(validatedData.latitude !== undefined && { latitude: validatedData.latitude }),
        ...(validatedData.longitude !== undefined && { longitude: validatedData.longitude })
      }
    })

    revalidatePath('/admin/shops')
    return { success: true, shop }
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { error: 'Validation error', details: error.flatten() }
    }
    console.error('Error updating shop:', error)
    return { error: 'Failed to update shop' }
  }
}

// Server action to delete a shop
export async function deleteShop(shopId: string) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== 'ADMIN') {
      return { error: 'Unauthorized' }
    }

    await prisma.shop.delete({ where: { id: shopId } })

    revalidatePath('/admin/shops')
    return { success: true }
  } catch (error) {
    console.error('Error deleting shop:', error)
    return { error: 'Failed to delete shop' }
  }
}

// Server action to assign a shop to a distributor
export async function assignShopToDistributor(shopId: string, prevState: any, formData: FormData) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== 'ADMIN') {
      return { error: 'Unauthorized' }
    }

    // Parse form data
    const rawFormData = {
      distributorId: formData.get('distributorId') as string,
    }

    // Validate using Zod
    const validatedData = assignShopSchema.parse(rawFormData)

    const assignment = await prisma.shopAssignment.create({
      data: {
        shopId,
        distributorId: validatedData.distributorId
      }
    })

    revalidatePath('/admin/shops')
    revalidatePath('/admin/distributors')
    return { success: true, assignment }
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { error: 'Validation error', details: error.flatten() }
    }
    if (error && typeof error === 'object' && 'code' in error && (error as any).code === 'P2002') {
      return { error: 'Shop already assigned to this distributor' }
    }
    console.error('Error assigning shop:', error)
    return { error: 'Failed to assign shop' }
  }
}

// Server action to remove a shop assignment
export async function removeShopAssignment(shopId: string, distributorId: string) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== 'ADMIN') {
      return { error: 'Unauthorized' }
    }

    await prisma.shopAssignment.delete({
      where: {
        distributorId_shopId: {
          distributorId,
          shopId
        }
      }
    })

    revalidatePath('/admin/shops')
    revalidatePath('/admin/distributors')
    return { success: true }
  } catch (error) {
    console.error('Error removing assignment:', error)
    return { error: 'Failed to remove assignment' }
  }
}

// Server action to update a distributor
export async function updateDistributor(distributorId: string, prevState: any, formData: FormData) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== 'ADMIN') {
      return { error: 'Unauthorized' }
    }

    // Parse form data
    const rawFormData = {
      visitThreshold: parseInt(formData.get('visitThreshold') as string),
      isActive: formData.get('isActive') === 'true',
    }

    // Validate using Zod
    const validatedData = updateDistributorSchema.parse(rawFormData)

    const distributor = await prisma.distributor.update({
      where: { id: distributorId },
      data: {
        ...(validatedData.visitThreshold !== undefined && { visitThreshold: validatedData.visitThreshold }),
        ...(validatedData.isActive !== undefined && { isActive: validatedData.isActive })
      }
    })

    revalidatePath('/admin/distributors')
    return { success: true, distributor }
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { error: 'Validation error', details: error.flatten() }
    }
    console.error('Error updating distributor:', error)
    return { error: 'Failed to update distributor' }
  }
}

// Server action to delete a distributor
export async function deleteDistributor(distributorId: string) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== 'ADMIN') {
      return { error: 'Unauthorized' }
    }

    const distributor = await prisma.distributor.findUnique({
      where: { id: distributorId },
      include: { user: true }
    })

    if (!distributor) {
      return { error: 'Distributor not found' }
    }

    await prisma.distributor.delete({ where: { id: distributorId } })
    await prisma.user.delete({ where: { id: distributor.userId } })

    revalidatePath('/admin/distributors')
    return { success: true }
  } catch (error) {
    console.error('Error deleting distributor:', error)
    return { error: 'Failed to delete distributor' }
  }
}