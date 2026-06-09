const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

async function verify() {
  console.log('🔍 Verifying database setup...\n')

  try {
    // Check users
    const users = await prisma.user.findMany({
      select: {
        email: true,
        name: true,
        role: true
      }
    })
    console.log('✅ Users found:', users.length)
    users.forEach(u => console.log(`   - ${u.email} (${u.role})`))
    console.log('')

    // Check plans
    const plans = await prisma.billingPlan.findMany({
      select: {
        name: true,
        price: true,
        billingCycle: true,
        isActive: true,
        isTrial: true
      }
    })
    console.log('✅ Billing Plans found:', plans.length)
    plans.forEach(p => console.log(`   - ${p.name}: Rs ${p.price} (${p.billingCycle}) ${p.isTrial ? '[TRIAL]' : ''}`))
    console.log('')

    console.log('🎉 Database verification complete!')
    console.log('')
    console.log('📋 Test these URLs:')
    console.log('   Login: http://localhost:3008/login')
    console.log('   Super Admin Plans: http://localhost:3008/super-admin/plans')
    console.log('')
    console.log('🔑 Credentials:')
    console.log('   Super Admin: superadmin@sdms.com / superadmin123')
    console.log('   Admin: admin@sdms.com / admin123')
    console.log('')

  } catch (error) {
    console.error('❌ Error:', error)
  } finally {
    await prisma.$disconnect()
  }
}

verify()
