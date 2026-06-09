import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user.role !== "ADMIN" && session.user.role !== "SUPER_ADMIN")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const plans = await prisma.billingPlan.findMany({
      orderBy: { price: "asc" },
    });

    return NextResponse.json({ plans });
  } catch (error) {
    console.error("Error fetching billing plans:", error);
    return NextResponse.json({ error: "Failed to fetch plans" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "SUPER_ADMIN") {
      return NextResponse.json({ error: "Unauthorized - Super Admin access required" }, { status: 403 });
    }

    const body = await req.json();
    const { name, price, billingCycle, maxDistributors, maxShops, features } = body;

    const featuresArray = features.split(",").map((f: string) => f.trim()).filter(Boolean);

    const plan = await prisma.billingPlan.create({
      data: {
        id: `plan-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        name,
        price,
        billingCycle,
        maxDistributors,
        maxShops,
        features: JSON.stringify(featuresArray),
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
        entityType: "BILLING_PLAN",
        entityId: plan.id,
        details: `Created billing plan: ${name}`,
        ipAddress: req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip") || null,
        userAgent: req.headers.get("user-agent") || null,
      },
    });

    return NextResponse.json({ plan });
  } catch (error) {
    console.error("Error creating billing plan:", error);
    return NextResponse.json({ error: "Failed to create plan" }, { status: 500 });
  }
}
