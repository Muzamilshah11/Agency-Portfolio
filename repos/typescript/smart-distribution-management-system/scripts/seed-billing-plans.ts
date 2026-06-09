import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function seedBillingPlans() {
  console.log('Seeding billing plans...')

  const plans = [
    {
      name: 'Starter',
      price: 3000,
      billingCycle: 'monthly',
      maxDistributors: 5,
      maxShops: 50,
      trialDays: 7,
      features: JSON.stringify([
        'Up to 5 distributors',
        'Up to 50 shops',
        'Basic reporting',
        'Mobile app access',
        'Email support'
      ])
    },
    {
      name: 'Professional',
      price: 7000,
      billingCycle: 'monthly',
      maxDistributors: 15,
      maxShops: 200,
      trialDays: 7,
      features: JSON.stringify([
        'Up to 15 distributors',
        'Up to 200 shops',
        'Advanced reporting',
        'Mobile app access',
        'AI chatbot assistant',
        'Priority email support',
        'External database connections'
      ])
    },
    {
      name: 'Enterprise',
      price: 15000,
      billingCycle: 'monthly',
      maxDistributors: -1, // Unlimited
      maxShops: -1, // Unlimited
      trialDays: 7,
      features: JSON.stringify([
        'Unlimited distributors',
        'Unlimited shops',
        'Advanced reporting & analytics',
        'Mobile app access',
        'AI chatbot assistant',
        '24/7 priority support',
        'External database connections',
        'Custom integrations',
        'Dedicated account manager'
      ])
    },
    {
      name: 'Starter Yearly',
      price: 30000,
      billingCycle: 'yearly',
      maxDistributors: 5,
      maxShops: 50,
      trialDays: 7,
      features: JSON.stringify([
        'Up to 5 distributors',
        'Up to 50 shops',
        'Basic reporting',
        'Mobile app access',
        'Email support',
        '2 months free (save 17%)'
      ])
    },
    {
      name: 'Professional Yearly',
      price: 70000,
      billingCycle: 'yearly',
      maxDistributors: 15,
      maxShops: 200,
      trialDays: 7,
      features: JSON.stringify([
        'Up to 15 distributors',
        'Up to 200 shops',
        'Advanced reporting',
        'Mobile app access',
        'AI chatbot assistant',
        'Priority email support',
        'External database connections',
        '2 months free (save 17%)'
      ])
    },
    {
      name: 'Enterprise Yearly',
      price: 150000,
      billingCycle: 'yearly',
      maxDistributors: -1,
      maxShops: -1,
      trialDays: 7,
      features: JSON.stringify([
        'Unlimited distributors',
        'Unlimited shops',
        'Advanced reporting & analytics',
        'Mobile app access',
        'AI chatbot assistant',
        '24/7 priority support',
        'External database connections',
        'Custom integrations',
        'Dedicated account manager',
        '2 months free (save 17%)'
      ])
    }
  ]

  for (const plan of plans) {
    await prisma.billingPlan.upsert({
      where: { id: plan.name.toLowerCase().replace(/\s+/g, '-') },
      update: plan,
      create: {
        id: plan.name.toLowerCase().replace(/\s+/g, '-'),
        ...plan
      }
    })
  }

  console.log('Billing plans seeded successfully!')
}

async function main() {
  await seedBillingPlans()
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
