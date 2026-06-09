import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "SUPER_ADMIN") {
      return NextResponse.json({ error: "Unauthorized - Super Admin access required" }, { status: 403 });
    }

    const body = await req.json();
    const { name, price, billingCycle, maxDistributors, maxShops, features } = body;

    const featuresArray = features.split(",").map((f: string) => f.trim()).filter(Boolean);

    const plan = await prisma.billingPlan.update({
      where: { id },
      data: {
        name,
        price,
        billingCycle,
        maxDistributors,
        maxShops,
        features: JSON.stringify(featuresArray),
      },
    });

    // Log activity
    await prisma.activityLog.create({
      data: {
        id: `log-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        tenantId: session.user.tenantId,
        userId: session.user.id,
        action: "UPDATE",
        entityType: "BILLING_PLAN",
        entityId: plan.id,
        details: `Updated billing plan: ${name}`,
        ipAddress: req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip") || null,
        userAgent: req.headers.get("user-agent") || null,
      },
    });

    return NextResponse.json({ plan });
  } catch (error) {
    console.error("Error updating billing plan:", error);
    return NextResponse.json({ error: "Failed to update plan" }, { status: 500 });
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "SUPER_ADMIN") {
      return NextResponse.json({ error: "Unauthorized - Super Admin access required" }, { status: 403 });
    }

    const body = await req.json();
    const { isActive } = body;

    const plan = await prisma.billingPlan.update({
      where: { id },
      data: { isActive },
    });

    // Log activity
    await prisma.activityLog.create({
      data: {
        id: `log-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        tenantId: session.user.tenantId,
        userId: session.user.id,
        action: "UPDATE",
        entityType: "BILLING_PLAN",
        entityId: plan.id,
        details: `${isActive ? 'Activated' : 'Deactivated'} billing plan: ${plan.name}`,
        ipAddress: req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip") || null,
        userAgent: req.headers.get("user-agent") || null,
      },
    });

    return NextResponse.json({ plan });
  } catch (error) {
    console.error("Error updating billing plan:", error);
    return NextResponse.json({ error: "Failed to update plan" }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "SUPER_ADMIN") {
      return NextResponse.json({ error: "Unauthorized - Super Admin access required" }, { status: 403 });
    }

    const plan = await prisma.billingPlan.findUnique({ where: { id } });
    if (!plan) {
      return NextResponse.json({ error: "Plan not found" }, { status: 404 });
    }

    await prisma.billingPlan.delete({ where: { id } });

    // Log activity
    await prisma.activityLog.create({
      data: {
        id: `log-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        tenantId: session.user.tenantId,
        userId: session.user.id,
        action: "DELETE",
        entityType: "BILLING_PLAN",
        entityId: id,
        details: `Deleted billing plan: ${plan.name}`,
        ipAddress: req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip") || null,
        userAgent: req.headers.get("user-agent") || null,
      },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting billing plan:", error);
    return NextResponse.json({ error: "Failed to delete plan" }, { status: 500 });
  }
}
