import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function seedBillingPlans() {
  console.log('Seeding billing plans...');

  const plans = [
    {
      name: 'Starter',
      price: 29.99,
      billingCycle: 'monthly',
      maxDistributors: 5,
      maxShops: 50,
      features: JSON.stringify([
        'GPS Tracking',
        'Basic Ledger Management',
        'Visit Logging',
        'Email Support'
      ]),
      isActive: true,
    },
    {
      name: 'Professional',
      price: 79.99,
      billingCycle: 'monthly',
      maxDistributors: 20,
      maxShops: 200,
      features: JSON.stringify([
        'GPS Tracking',
        'Advanced Ledger Management',
        'Visit Logging',
        'Analytics Dashboard',
        'Priority Support',
        'Custom Reports'
      ]),
      isActive: true,
    },
    {
      name: 'Enterprise',
      price: 199.99,
      billingCycle: 'monthly',
      maxDistributors: 100,
      maxShops: 1000,
      features: JSON.stringify([
        'GPS Tracking',
        'Advanced Ledger Management',
        'Visit Logging',
        'Analytics Dashboard',
        'Priority Support',
        'Custom Reports',
        'API Access',
        'Multi-tenant Support',
        'Dedicated Account Manager'
      ]),
      isActive: true,
    },
    {
      name: 'Professional Yearly',
      price: 799.99,
      billingCycle: 'yearly',
      maxDistributors: 20,
      maxShops: 200,
      features: JSON.stringify([
        'GPS Tracking',
        'Advanced Ledger Management',
        'Visit Logging',
        'Analytics Dashboard',
        'Priority Support',
        'Custom Reports',
        '2 Months Free'
      ]),
      isActive: true,
    },
  ];

  for (const plan of plans) {
    await prisma.billingPlan.upsert({
      where: { id: plan.name.toLowerCase().replace(/\s+/g, '-') },
      update: {},
      create: {
        id: plan.name.toLowerCase().replace(/\s+/g, '-'),
        ...plan,
      },
    });
  }

  console.log('✓ Billing plans seeded successfully');
}

async function main() {
  try {
    await seedBillingPlans();
    console.log('✓ All seed data created successfully');
  } catch (error) {
    console.error('Error seeding data:', error);
    throw error;
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
