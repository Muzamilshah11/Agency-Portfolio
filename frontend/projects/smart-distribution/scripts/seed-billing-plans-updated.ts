import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding billing plans...')

  const plans = [
    {
      id: 'plan-free-trial',
      name: 'Free Trial',
      price: 0,
      billingCycle: 'TRIAL',
      trialDays: 14,
      maxDistributors: 2,
      maxShops: 10,
      maxUsers: 3,
      isTrial: true,
      description: '2 weeks free trial with email support',
      currency: 'PKR',
      features: JSON.stringify([
        'Email Support',
        'Basic Dashboard',
        '2 Distributors',
        '10 Shops Maximum'
      ]),
      disabledFeatures: JSON.stringify([]),
      isActive: true
    },
    {
      id: 'plan-basic-monthly',
      name: 'Basic Monthly',
      price: 2000,
      billingCycle: 'MONTHLY',
      trialDays: 0,
      maxDistributors: 5,
      maxShops: 50,
      maxUsers: 10,
      isTrial: false,
      description: 'Perfect for small businesses with analytics and email support',
      currency: 'PKR',
      features: JSON.stringify([
        'Analytical Analysis',
        'Email Support',
        'Basic Reports',
        'Data Export',
        '5 Distributors',
        '50 Shops Maximum'
      ]),
      disabledFeatures: JSON.stringify([]),
      isActive: true
    },
    {
      id: 'plan-premium-monthly',
      name: 'Premium Monthly',
      price: 4000,
      billingCycle: 'MONTHLY',
      trialDays: 0,
      maxDistributors: 15,
      maxShops: 200,
      maxUsers: 30,
      isTrial: false,
      description: 'Full-featured plan with AI chatbot and 24/7 support',
      currency: 'PKR',
      features: JSON.stringify([
        'Analytical Analysis',
        'AI Chatbot',
        'Email Support',
        '24/7 Support',
        'Advanced Reports',
        'Priority Support',
        '15 Distributors',
        '200 Shops Maximum'
      ]),
      disabledFeatures: JSON.stringify([]),
      isActive: true
    },
    {
      id: 'plan-premium-yearly',
      name: 'Premium Yearly',
      price: 70000,
      billingCycle: 'YEARLY',
      trialDays: 0,
      maxDistributors: 15,
      maxShops: 200,
      maxUsers: 30,
      isTrial: false,
      description: 'Best value! Save Rs 18,000 with yearly billing',
      currency: 'PKR',
      features: JSON.stringify([
        'Analytical Analysis',
        'AI Chatbot',
        'Email Support',
        '24/7 Support',
        'Advanced Reports',
        'Priority Support',
        '15 Distributors',
        '200 Shops Maximum',
        '💰 Save Rs 18,000/year'
      ]),
      disabledFeatures: JSON.stringify([]),
      isActive: true
    }
  ]

  for (const plan of plans) {
    const existing = await prisma.billingPlan.findUnique({
      where: { id: plan.id }
    })

    if (existing) {
      await prisma.billingPlan.update({
        where: { id: plan.id },
        data: {
          ...plan,
          updatedAt: new Date()
        }
      })
      console.log(`✅ Updated: ${plan.name}`)
    } else {
      await prisma.billingPlan.create({
        data: {
          ...plan,
          updatedAt: new Date()
        }
      })
      console.log(`✅ Created: ${plan.name}`)
    }
  }

  console.log('\n🎉 Billing plans seeded successfully!')
  console.log('\n📋 Plans Created:')
  console.log('1. Free Trial - Rs 0 (2 weeks)')
  console.log('2. Basic Monthly - Rs 2,000/month')
  console.log('3. Premium Monthly - Rs 4,000/month')
  console.log('4. Premium Yearly - Rs 70,000/year')
}

main()
  .catch((e) => {
    console.error('❌ Error seeding plans:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
