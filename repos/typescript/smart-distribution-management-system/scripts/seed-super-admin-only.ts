import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding Super Admin...')

  // Check if super admin exists
  const existingSuperAdmin = await prisma.user.findFirst({
    where: { role: 'SUPER_ADMIN' }
  })

  if (existingSuperAdmin) {
    console.log('✅ Super Admin already exists:', existingSuperAdmin.email)
    return
  }

  // Create a tenant for super admin
  const superAdminTenant = await prisma.tenant.create({
    data: {
      businessName: 'Super Admin Platform',
      businessType: 'Platform Management',
      slug: 'super-admin',
      subscriptionStatus: 'ACTIVE',
      isActive: true,
    }
  })

  console.log('✅ Created Super Admin Tenant')

  // Hash password
  const hashedPassword = await bcrypt.hash('superadmin123', 10)

  // Create super admin user
  const superAdmin = await prisma.user.create({
    data: {
      email: 'superadmin@sdms.com',
      password: hashedPassword,
      name: 'Super Admin',
      role: 'SUPER_ADMIN',
      tenantId: superAdminTenant.id,
    }
  })

  console.log('✅ Created Super Admin User:', superAdmin.email)
  console.log('📧 Email: superadmin@sdms.com')
  console.log('🔑 Password: superadmin123')
  console.log('')
  console.log('🎉 Seeding complete!')
}

main()
  .catch((e) => {
    console.error('❌ Error seeding:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
