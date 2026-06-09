import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  try {
    // Check if super admin exists
    const existingSuperAdmin = await prisma.user.findFirst({
      where: { role: 'SUPER_ADMIN' }
    })

    if (existingSuperAdmin) {
      console.log('✅ Super Admin already exists:', existingSuperAdmin.email)
    } else {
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
    }

    // Check if admin exists
    const existingAdmin = await prisma.user.findUnique({
      where: { email: 'admin@sdms.com' }
    })

    if (existingAdmin) {
      console.log('✅ Admin already exists:', existingAdmin.email)
    } else {
      // Create tenant for admin
      const adminTenant = await prisma.tenant.create({
        data: {
          businessName: 'Demo Business',
          businessType: 'Wholesale',
          slug: 'demo-business',
          subscriptionStatus: 'TRIAL',
          isActive: true,
        }
      })

      console.log('✅ Created Admin Tenant')

      // Hash password
      const hashedPassword = await bcrypt.hash('admin123', 10)

      // Create admin user
      const admin = await prisma.user.create({
        data: {
          email: 'admin@sdms.com',
          password: hashedPassword,
          name: 'Admin User',
          role: 'ADMIN',
          tenantId: adminTenant.id,
        }
      })

      console.log('✅ Created Admin User:', admin.email)
    }

    // Create billing plans
    console.log('🎯 Creating billing plans...')

    const plans = [
      {
        name: 'Free Trial',
        description: '1 month free trial to test all features',
        price: 0,
        currency: 'PKR',
        billingCycle: 'MONTHLY',
        maxUsers: 3,
        maxDistributors: 2,
        maxShops: 10,
        features: [
          'Basic shop management',
          'Distributor tracking',
          'Visit recording',
          'Ledger management',
          'Basic reports',
          'Email support'
        ],
        isTrial: true,
        trialDays: 30,
        isActive: true
      },
      {
        name: 'Starter (Monthly)',
        description: 'Perfect for small businesses just getting started',
        price: 2000,
        currency: 'PKR',
        billingCycle: 'MONTHLY',
        maxUsers: 5,
        maxDistributors: 5,
        maxShops: 50,
        features: [
          'All Free Trial features',
          'Advanced shop management',
          'Real-time distributor tracking',
          'Complete ledger system',
          'Basic analytics dashboard',
          'Priority email support',
          'Mobile app access'
        ],
        isTrial: false,
        trialDays: null,
        isActive: true
      },
      {
        name: 'Business (Monthly)',
        description: 'For growing businesses with advanced needs',
        price: 5000,
        currency: 'PKR',
        billingCycle: 'MONTHLY',
        maxUsers: 15,
        maxDistributors: 15,
        maxShops: 200,
        features: [
          'All Starter features',
          'AI-Powered Chatbot',
          'Advanced Analytics Dashboard',
          'Custom Reports',
          'Data Export (Excel/PDF)',
          'Route optimization',
          'Inventory tracking',
          'SMS notifications',
          'Priority support (24/7)',
          'API access'
        ],
        isTrial: false,
        trialDays: null,
        isActive: true
      },
      {
        name: 'Enterprise (Monthly)',
        description: 'Unlimited scale for large organizations',
        price: 10000,
        currency: 'PKR',
        billingCycle: 'MONTHLY',
        maxUsers: 50,
        maxDistributors: 50,
        maxShops: 1000,
        features: [
          'All Business features',
          'Unlimited users (up to 50)',
          'Advanced AI Chatbot with custom training',
          'Real-time analytics',
          'Custom integrations',
          'Dedicated account manager',
          'White-label options',
          'Multi-location support',
          'Advanced security features',
          'Custom workflows',
          'Dedicated support (24/7)',
          'On-premise deployment option'
        ],
        isTrial: false,
        trialDays: null,
        isActive: true
      },
      {
        name: 'Starter (Yearly)',
        description: 'Annual plan with 2 months free - Best for small businesses',
        price: 20000,
        currency: 'PKR',
        billingCycle: 'YEARLY',
        maxUsers: 5,
        maxDistributors: 5,
        maxShops: 50,
        features: [
          'All Starter Monthly features',
          '2 months FREE (Save Rs 4,000)',
          'Annual priority support',
          'Free feature updates',
          'Quarterly business review'
        ],
        isTrial: false,
        trialDays: null,
        isActive: true
      },
      {
        name: 'Business (Yearly)',
        description: 'Annual plan with 2 months free - Best for growing businesses',
        price: 50000,
        currency: 'PKR',
        billingCycle: 'YEARLY',
        maxUsers: 15,
        maxDistributors: 15,
        maxShops: 200,
        features: [
          'All Business Monthly features',
          '2 months FREE (Save Rs 10,000)',
          'AI-Powered Chatbot',
          'Advanced Analytics Dashboard',
          'Annual priority support',
          'Free feature updates',
          'Quarterly business review',
          'Custom training session'
        ],
        isTrial: false,
        trialDays: null,
        isActive: true
      },
      {
        name: 'Enterprise (Yearly)',
        description: 'Annual plan with 2 months free - Best for large organizations',
        price: 100000,
        currency: 'PKR',
        billingCycle: 'YEARLY',
        maxUsers: 50,
        maxDistributors: 50,
        maxShops: 1000,
        features: [
          'All Enterprise Monthly features',
          '2 months FREE (Save Rs 20,000)',
          'Unlimited everything',
          'Advanced AI with custom training',
          'Dedicated account manager',
          'White-label solution',
          'Annual priority support',
          'Free feature updates',
          'Monthly business review',
          'Custom development hours included',
          'On-site training'
        ],
        isTrial: false,
        trialDays: null,
        isActive: true
      }
    ]

    for (const plan of plans) {
      const existing = await prisma.billingPlan.findFirst({
        where: { name: plan.name }
      })

      if (existing) {
        console.log(`⏭️  Plan already exists: ${plan.name}`)
      } else {
        await prisma.billingPlan.create({
          data: plan
        })
        console.log(`✅ Created plan: ${plan.name}`)
      }
    }

    console.log('')
    console.log('🎉 Seeding complete!')
    console.log('')
    console.log('📧 Super Admin: superadmin@sdms.com / superadmin123')
    console.log('📧 Admin: admin@sdms.com / admin123')
    console.log('')
    console.log('🚀 Start server: npm run dev')
    console.log('🌐 Login: http://localhost:3005/login')
    console.log('📋 Plans: http://localhost:3005/super-admin/plans')
    console.log('')

  } catch (error) {
    console.error('❌ Error seeding:', error)
    throw error
  }
}

main()
  .catch((e) => {
    console.error('❌ Fatal error:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
