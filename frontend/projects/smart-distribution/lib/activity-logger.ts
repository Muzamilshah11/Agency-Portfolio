import prisma from "./prisma";

interface LogActivityParams {
  tenantId: string;
  userId: string;
  action: "CREATE" | "UPDATE" | "DELETE" | "LOGIN" | "LOGOUT";
  entityType: string;
  entityId?: string;
  details?: string;
  ipAddress?: string | null;
  userAgent?: string | null;
}

export async function logActivity(params: LogActivityParams) {
  try {
    await prisma.activityLog.create({
      data: {
        tenantId: params.tenantId,
        userId: params.userId,
        action: params.action,
        entityType: params.entityType,
        entityId: params.entityId || null,
        details: params.details || null,
        ipAddress: params.ipAddress || null,
        userAgent: params.userAgent || null,
      },
    });
  } catch (error) {
    console.error("Error logging activity:", error);
  }
}

export async function checkLicenseValidity(tenantId: string): Promise<boolean> {
  try {
    const subscription = await prisma.subscription.findFirst({
      where: {
        tenantId,
        status: { in: ['ACTIVE', 'TRIAL'] },
        endDate: {
          gte: new Date(),
        },
      },
    });

    return !!subscription;
  } catch (error) {
    console.error("Error checking subscription:", error);
    return false;
  }
}

export async function getLicenseLimits(tenantId: string) {
  try {
    const subscription = await prisma.subscription.findFirst({
      where: {
        tenantId,
        status: { in: ['ACTIVE', 'TRIAL'] },
        endDate: {
          gte: new Date(),
        },
      },
      include: {
        plan: true,
      },
    });

    if (!subscription) {
      return null;
    }

    return {
      maxDistributors: subscription.plan.maxDistributors,
      maxShops: subscription.plan.maxShops,
    };
  } catch (error) {
    console.error("Error getting subscription limits:", error);
    return null;
  }
}
