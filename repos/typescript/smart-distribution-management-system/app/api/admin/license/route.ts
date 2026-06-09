import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Get subscriptions instead of licenses
    const subscriptions = await prisma.subscription.findMany({
      where: { tenantId: session.user.tenantId },
      include: {
        BillingPlan: {
          select: {
            name: true,
            price: true,
            billingCycle: true,
          },
        },
      },
      orderBy: { endDate: "asc" },
    });

    return NextResponse.json({ subscriptions });
  } catch (error) {
    console.error("Error fetching subscriptions:", error);
    return NextResponse.json({ error: "Failed to fetch subscriptions" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { tenantId, planId, durationMonths } = body;

    const startDate = new Date();
    const endDate = new Date();
    endDate.setMonth(endDate.getMonth() + durationMonths);

    const subscription = await prisma.subscription.create({
      data: {
        id: `sub-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        tenantId,
        planId,
        startDate,
        endDate,
        status: 'ACTIVE',
        updatedAt: new Date(),
      },
    });

    // Log activity
    await prisma.activityLog.create({
      data: {
        id: `log-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        tenantId: session.user.tenantId,
        userId: session.user.id,
        action: "CREATE",
        entityType: "SUBSCRIPTION",
        entityId: subscription.id,
        details: `Created subscription for tenant: ${tenantId}`,
        ipAddress: req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip") || null,
        userAgent: req.headers.get("user-agent") || null,
      },
    });

    return NextResponse.json({ subscription });
  } catch (error) {
    console.error("Error creating subscription:", error);
    return NextResponse.json({ error: "Failed to create subscription" }, { status: 500 });
  }
}
