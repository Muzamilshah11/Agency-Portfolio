import { NextResponse } from "next/server";
import { getServices } from "@/lib/data/services";

export async function GET() {
  try {
    const services = await getServices();
    return NextResponse.json({
      services: services.map((s) => ({
        id: s.slug,
        title: s.title,
        slug: s.slug,
        description: s.description,
        icon: s.icon,
        features: s.features,
        isStatic: s.isStatic,
      })),
    });
  } catch (error) {
    console.error("[api/services] failed", error);
    return NextResponse.json(
      { error: "Failed to load services" },
      { status: 500 },
    );
  }
}
