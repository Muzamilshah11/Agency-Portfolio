const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient({
  datasources: {
    db: {
      url: process.env.DATABASE_URL
    }
  },
  log: ['query', 'info', 'warn', 'error']
})

async function waitForDatabase(maxRetries = 5, delayMs = 5000) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      console.log(`🔄 Attempt ${i + 1}/${maxRetries}: Connecting to database...`)
      await prisma.$connect()
      await prisma.$queryRaw`SELECT 1`
      console.log('✅ Database connected!')
      return true
    } catch (error) {
      console.log(`❌ Connection failed: ${error.message}`)
      if (i < maxRetries - 1) {
        console.log(`⏳ Waiting ${delayMs/1000} seconds before retry...`)
        await new Promise(resolve => setTimeout(resolve, delayMs))
      }
    }
  }
  return false
}

async function main() {
  console.log('🌱 Starting database setup with retry logic...')
  console.log('')

  // Wait for database to be ready
  const connected = await waitForDatabase()
  if (!connected) {
    throw new Error('Could not connect to database after multiple retries')
  }

  console.log('')
  console.log('🌱 Creating users and plans...')
  console.log('')

  try {
    // Password hashes
    const superAdminHash = '$2b$10$M2.XHMr9obo8Uui59z9f/ONorjYyRxhKuW3q/lLYKCEPCjThZjMNa' // superadmin123
    const adminHash = '$2b$10$O07Me4GlwhOdsQqlbBvt7.QVrPN7Y26pe/TnLaVnWqj/F.HD2pmf6' // admin123

    // 1. Create Super Admin Tenant
    await prisma.$executeRawUnsafe(`
      INSERT INTO "Tenant" (id, "businessName", "businessType", "subscriptionStatus", "isActive", "createdAt", "updatedAt", "currentDistributors", "currentShops")
      VALUES (
        'super-admin-tenant-001',
        'Super Admin Platform',
        'Platform Management',
        'ACTIVE',
        true,
        NOW(),
        NOW(),
        0,
        0
      )
      ON CONFLICT (id) DO NOTHING
    `)
    console.log('✅ Super Admin Tenant')

    // 2. Create Super Admin User
    await prisma.$executeRawUnsafe(`
      INSERT INTO "User" (id, email, password, name, role, "tenantId", "createdAt", "updatedAt")
      VALUES (
        'super-admin-user-001',
        'superadmin@sdms.com',
        '${superAdminHash}',
        'Super Admin',
        'SUPER_ADMIN',
        'super-admin-tenant-001',
        NOW(),
        NOW()
      )
      ON CONFLICT (email) DO UPDATE SET
        password = '${superAdminHash}',
        role = 'SUPER_ADMIN'
    `)
    console.log('✅ Super Admin User')

    // 3. Create Demo Tenant
    await prisma.$executeRawUnsafe(`
      INSERT INTO "Tenant" (id, "businessName", "businessType", "subscriptionStatus", "isActive", "createdAt", "updatedAt", "currentDistributors", "currentShops")
      VALUES (
        'demo-tenant-001',
        'Demo Business',
        'Wholesale',
        'TRIAL',
        true,
        NOW(),
        NOW(),
        0,
        0
      )
      ON CONFLICT (id) DO NOTHING
    `)
    console.log('✅ Demo Tenant')

    // 4. Create Admin User
    await prisma.$executeRawUnsafe(`
      INSERT INTO "User" (id, email, password, name, role, "tenantId", "createdAt", "updatedAt")
      VALUES (
        'admin-user-001',
        'admin@sdms.com',
        '${adminHash}',
        'Admin User',
        'ADMIN',
        'demo-tenant-001',
        NOW(),
        NOW()
      )
      ON CONFLICT (email) DO UPDATE SET
        password = '${adminHash}'
    `)
    console.log('✅ Admin User')

    // 5. Create Billing Plans
    const plans = [
      {
        id: 'plan-free-trial',
        name: 'Free Trial',
        description: '1 month free trial to test all features',
        price: 0,
        currency: 'PKR',
        billingCycle: 'MONTHLY',
        maxUsers: 3,
        maxDistributors: 2,
        maxShops: 10,
        features: JSON.stringify(['Basic shop management','Distributor tracking','Visit recording','Ledger management','Basic reports','Email support']),
        isActive: true,
        isTrial: true,
        trialDays: 30
      },
      {
        id: 'plan-starter-monthly',
        name: 'Starter (Monthly)',
        description: 'Perfect for small businesses just getting started',
        price: 2000,
        currency: 'PKR',
        billingCycle: 'MONTHLY',
        maxUsers: 5,
        maxDistributors: 5,
        maxShops: 50,
        features: JSON.stringify(['All Free Trial features','Advanced shop management','Real-time distributor tracking','Complete ledger system','Basic analytics dashboard','Priority email support','Mobile app access']),
        isActive: true,
        isTrial: false,
        trialDays: null
      },
      {
        id: 'plan-business-monthly',
        name: 'Business (Monthly)',
        description: 'For growing businesses with advanced needs',
        price: 5000,
        currency: 'PKR',
        billingCycle: 'MONTHLY',
        maxUsers: 15,
        maxDistributors: 15,
        maxShops: 200,
        features: JSON.stringify(['All Starter features','AI-Powered Chatbot','Advanced Analytics Dashboard','Custom Reports','Data Export (Excel/PDF)','Route optimization','Inventory tracking','SMS notifications','Priority support (24/7)','API access']),
        isActive: true,
        isTrial: false,
        trialDays: null
      },
      {
        id: 'plan-enterprise-monthly',
        name: 'Enterprise (Monthly)',
        description: 'Unlimited scale for large organizations',
        price: 10000,
        currency: 'PKR',
        billingCycle: 'MONTHLY',
        maxUsers: 50,
        maxDistributors: 50,
        maxShops: 1000,
        features: JSON.stringify(['All Business features','Unlimited users (up to 50)','Advanced AI Chatbot with custom training','Real-time analytics','Custom integrations','Dedicated account manager','White-label options','Multi-location support','Advanced security features','Custom workflows','Dedicated support (24/7)','On-premise deployment option']),
        isActive: true,
        isTrial: false,
        trialDays: null
      },
      {
        id: 'plan-starter-yearly',
        name: 'Starter (Yearly)',
        description: 'Annual plan with 2 months free',
        price: 20000,
        currency: 'PKR',
        billingCycle: 'YEARLY',
        maxUsers: 5,
        maxDistributors: 5,
        maxShops: 50,
        features: JSON.stringify(['All Starter Monthly features','2 months FREE (Save Rs 4,000)','Annual priority support','Free feature updates','Quarterly business review']),
        isActive: true,
        isTrial: false,
        trialDays: null
      },
      {
        id: 'plan-business-yearly',
        name: 'Business (Yearly)',
        description: 'Annual plan with 2 months free',
        price: 50000,
        currency: 'PKR',
        billingCycle: 'YEARLY',
        maxUsers: 15,
        maxDistributors: 15,
        maxShops: 200,
        features: JSON.stringify(['All Business Monthly features','2 months FREE (Save Rs 10,000)','AI-Powered Chatbot','Advanced Analytics Dashboard','Annual priority support','Free feature updates','Quarterly business review','Custom training session']),
        isActive: true,
        isTrial: false,
        trialDays: null
      },
      {
        id: 'plan-enterprise-yearly',
        name: 'Enterprise (Yearly)',
        description: 'Annual plan with 2 months free',
        price: 100000,
        currency: 'PKR',
        billingCycle: 'YEARLY',
        maxUsers: 50,
        maxDistributors: 50,
        maxShops: 1000,
        features: JSON.stringify(['All Enterprise Monthly features','2 months FREE (Save Rs 20,000)','Unlimited everything','Advanced AI with custom training','Dedicated account manager','White-label solution','Annual priority support','Free feature updates','Monthly business review','Custom development hours included','On-site training']),
        isActive: true,
        isTrial: false,
        trialDays: null
      }
    ]

    for (const plan of plans) {
      await prisma.$executeRawUnsafe(`
        INSERT INTO "BillingPlan" (
          id, name, description, price, currency, "billingCycle",
          "maxUsers", "maxDistributors", "maxShops", features,
          "isActive", "isTrial", "trialDays", "createdAt", "updatedAt"
        )
        VALUES (
          '${plan.id}',
          '${plan.name}',
          '${plan.description}',
          ${plan.price},
          '${plan.currency}',
          '${plan.billingCycle}',
          ${plan.maxUsers},
          ${plan.maxDistributors},
          ${plan.maxShops},
          '${plan.features}'::jsonb,
          ${plan.isActive},
          ${plan.isTrial},
          ${plan.trialDays},
          NOW(),
          NOW()
        )
        ON CONFLICT (id) DO UPDATE SET
          name = '${plan.name}',
          description = '${plan.description}',
          price = ${plan.price},
          features = '${plan.features}'::jsonb,
          "updatedAt" = NOW()
      `)
      console.log(`✅ ${plan.name}`)
    }

    console.log('')
    console.log('🎉 Setup complete!')
    console.log('')
    console.log('📧 Super Admin: superadmin@sdms.com / superadmin123')
    console.log('📧 Admin: admin@sdms.com / admin123')
    console.log('')
    console.log('🚀 Login: http://localhost:3005/login')
    console.log('📋 Plans: http://localhost:3005/super-admin/plans')
    console.log('')

  } catch (error) {
    console.error('❌ Error:', error)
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
