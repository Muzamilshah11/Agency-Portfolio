import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  // Get or create default tenant
  let tenant = await prisma.tenant.findFirst()
  if (!tenant) {
    tenant = await prisma.tenant.create({
      data: {
        businessName: 'My Wholesale Business',
        businessType: 'Wholesale'
      }
    })
  }

  const hashedPassword = await bcrypt.hash('dist123', 12)

  const user = await prisma.user.create({
    data: {
      email: 'distributor@sdms.com',
      password: hashedPassword,
      name: 'John Distributor',
      phone: '9876543210',
      role: 'DISTRIBUTOR',
      tenantId: tenant.id
    }
  })

  const distributor = await prisma.distributor.create({
    data: {
      userId: user.id,
      tenantId: tenant.id,
      visitThreshold: 7,
      isActive: true
    }
  })

  console.log('Distributor created:', distributor)
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())