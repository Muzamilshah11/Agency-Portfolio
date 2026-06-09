import prisma from '@/lib/prisma'

// Check usage limits before creating distributor
export async function checkDistributorLimit(tenantId: string) {
  const subscription = await prisma.subscription.findUnique({
    where: { tenantId },
    include: { plan: true }
  })

  if (!subscription) {
    return { allowed: false, reason: 'No active subscription' }
  }

  if (subscription.status !== 'ACTIVE' && subscription.status !== 'TRIAL') {
    return { allowed: false, reason: 'Subscription not active' }
  }

  const currentCount = await prisma.distributor.count({
    where: { tenantId, isActive: true }
  })

  const limit = subscription.plan.maxDistributors

  // -1 means unlimited
  if (limit === -1) {
    return { allowed: true, current: currentCount, limit: 'Unlimited' }
  }

  if (currentCount >= limit) {
    return {
      allowed: false,
      reason: `Distributor limit reached (${currentCount}/${limit})`,
      current: currentCount,
      limit
    }
  }

  return { allowed: true, current: currentCount, limit }
}

// Check usage limits before creating shop
export async function checkShopLimit(tenantId: string) {
  const subscription = await prisma.subscription.findUnique({
    where: { tenantId },
    include: { plan: true }
  })

  if (!subscription) {
    return { allowed: false, reason: 'No active subscription' }
  }

  if (subscription.status !== 'ACTIVE' && subscription.status !== 'TRIAL') {
    return { allowed: false, reason: 'Subscription not active' }
  }

  const currentCount = await prisma.shop.count({
    where: { tenantId }
  })

  const limit = subscription.plan.maxShops

  // -1 means unlimited
  if (limit === -1) {
    return { allowed: true, current: currentCount, limit: 'Unlimited' }
  }

  if (currentCount >= limit) {
    return {
      allowed: false,
      reason: `Shop limit reached (${currentCount}/${limit})`,
      current: currentCount,
      limit
    }
  }

  return { allowed: true, current: currentCount, limit }
}
