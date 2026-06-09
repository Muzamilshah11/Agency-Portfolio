import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function createFreeTrial() {
  try {
    console.log('Creating free trial plan...')

    // Check if free trial already exists
    const existing = await prisma.billingPlan.findFirst({
      where: { isTrial: true }
    })

    if (existing) {
      console.log('✓ Free trial plan already exists:', existing.name)
      return
    }

    // Create free trial plan
    const trial = await prisma.billingPlan.create({
      data: {
        name: 'Free Trial',
        description: '1 month free trial - Test all features',
        price: 0,
        currency: 'PKR',
        billingCycle: 'MONTHLY',
        maxUsers: 5,
        maxDistributors: 2,
        maxShops: 20,
        features: [
          'All basic features',
          'Up to 5 users',
          'Up to 2 distributors',
          'Up to 20 shops',
          'Email support',
          'Basic analytics',
          'Mobile app access'
        ],
        isTrial: true,
        trialDays: 30,
        isActive: true
      }
    })

    console.log('✓ Free trial plan created successfully!')
    console.log('  Plan ID:', trial.id)
    console.log('  Name:', trial.name)
    console.log('  Duration:', trial.trialDays, 'days')
    console.log('  Max Users:', trial.maxUsers)
    console.log('  Max Distributors:', trial.maxDistributors)
    console.log('  Max Shops:', trial.maxShops)

    // Create some paid plans if they don't exist
    const basicPlan = await prisma.billingPlan.findFirst({
      where: { name: 'Basic Plan' }
    })

    if (!basicPlan) {
      await prisma.billingPlan.create({
        data: {
          name: 'Basic Plan',
          description: 'Perfect for small businesses',
          price: 5000,
          currency: 'PKR',
          billingCycle: 'MONTHLY',
          maxUsers: 10,
          maxDistributors: 5,
          maxShops: 50,
          features: [
            'All basic features',
            'Up to 10 users',
            'Up to 5 distributors',
            'Up to 50 shops',
            'Priority email support',
            'Advanced analytics',
            'Mobile app access',
            'Custom branding'
          ],
          isTrial: false,
          trialDays: null,
          isActive: true
        }
      })
      console.log('✓ Basic Plan created')
    }

    const proPlan = await prisma.billingPlan.findFirst({
      where: { name: 'Pro Plan' }
    })

    if (!proPlan) {
      await prisma.billingPlan.create({
        data: {
          name: 'Pro Plan',
          description: 'For growing businesses',
          price: 10000,
          currency: 'PKR',
          billingCycle: 'MONTHLY',
          maxUsers: 25,
          maxDistributors: 15,
          maxShops: 150,
          features: [
            'All Pro features',
            'Up to 25 users',
            'Up to 15 distributors',
            'Up to 150 shops',
            '24/7 phone support',
            'Advanced analytics & reports',
            'Mobile app access',
            'Custom branding',
            'API access',
            'Dedicated account manager'
          ],
          isTrial: false,
          trialDays: null,
          isActive: true
        }
      })
      console.log('✓ Pro Plan created')
    }

  } catch (error) {
    console.error('Error creating plans:', error)
  } finally {
    await prisma.$disconnect()
  }
}

createFreeTrial()
  .catch(console.error)
