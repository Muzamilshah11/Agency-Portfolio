import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  // Get or create default tenant
  let tenant = await prisma.tenant.findFirst()
  if (!tenant) {
    console.log('Creating default tenant...')
    tenant = await prisma.tenant.create({
      data: {
        businessName: 'My Wholesale Business',
        businessType: 'Wholesale'
      }
    })
    console.log('Default tenant created')
  }

  // Create super admin user (platform owner)
  console.log('Seeding super admin user...')
  const superAdminHashedPassword = await bcrypt.hash('superadmin123', 12)

  await prisma.user.upsert({
    where: { email: 'superadmin@sdms.com' },
    update: {
      password: superAdminHashedPassword,
      role: 'SUPER_ADMIN'
    },
    create: {
      email: 'superadmin@sdms.com',
      password: superAdminHashedPassword,
      name: 'Super Admin',
      role: 'SUPER_ADMIN',
      tenantId: tenant.id
    }
  })
  console.log('Super admin user created/updated')

  // Create admin user
  console.log('Seeding admin user...')
  const adminHashedPassword = await bcrypt.hash('admin123', 12)

  await prisma.user.upsert({
    where: { email: 'admin@sdms.com' },
    update: {
      password: adminHashedPassword,
      role: 'ADMIN'
    },
    create: {
      email: 'admin@sdms.com',
      password: adminHashedPassword,
      name: 'Admin User',
      role: 'ADMIN',
      tenantId: tenant.id
    }
  })
  console.log('Admin user created/updated')

  // Create distributor user
  console.log('Seeding distributor user...')
  const distHashedPassword = await bcrypt.hash('dist123', 12)
  console.log('Distributor password hash:', distHashedPassword)

  const distUser = await prisma.user.upsert({
    where: { email: 'distributor@sdms.com' },
    update: {
      password: distHashedPassword,
      role: 'DISTRIBUTOR'
    },
    create: {
      email: 'distributor@sdms.com',
      password: distHashedPassword,
      name: 'John Distributor',
      role: 'DISTRIBUTOR',
      phone: '9876543210',
      tenantId: tenant.id
    }
  })
  console.log('Distributor user updated/created:', distUser.email)

  // Ensure distributor record exists
  console.log('Seeding distributor record...')
  await prisma.distributor.upsert({
    where: { userId: distUser.id },
    update: { isActive: true },
    create: {
      userId: distUser.id,
      tenantId: tenant.id,
      visitThreshold: 7,
      isActive: true
    }
  })
  console.log('Distributor record created/updated')

  // Create settings
  await prisma.settings.upsert({
    where: { id: 'default' },
    update: {},
    create: {
      id: 'default',
      businessName: 'My Wholesale Business',
      currencyCode: 'PKR',
      defaultThreshold: 7,
      tenantId: tenant.id
    }
  })

  console.log('Seed completed successfully!')
  console.log('Super Admin login: superadmin@sdms.com / superadmin123')
  console.log('Admin login: admin@sdms.com / admin123')
  console.log('Distributor login: distributor@sdms.com / dist123')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })