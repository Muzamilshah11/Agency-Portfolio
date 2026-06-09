import { prisma } from "@/lib/prisma";
import { SERVICES as STATIC_SERVICES } from "@/data/owner";

export type ServiceWithSlug = {
  id: string;
  title: string;
  slug: string;
  description: string;
  icon: string;
  features: readonly string[];
  order: number;
  isStatic: boolean;
};

function toServiceWithSlug(svc: (typeof STATIC_SERVICES)[number]): ServiceWithSlug {
  return {
    id: svc.id,
    title: svc.title,
    slug: svc.slug,
    description: svc.description,
    icon: svc.icon,
    features: svc.features,
    order: svc.order,
    isStatic: true,
  };
}

export async function getServices(): Promise<ServiceWithSlug[]> {
  try {
    const dbServices = await prisma.service.findMany({
      orderBy: { order: "asc" },
    });

    if (dbServices.length > 0) {
      return dbServices.map((s) => ({
        id: s.id,
        title: s.title,
        slug: s.slug,
        description: s.description ?? "",
        icon: s.icon ?? "Brain",
        features: [] as readonly string[],
        order: s.order,
        isStatic: false,
      }));
    }
  } catch (error) {
    console.warn(
      "[services] Prisma unavailable, falling back to static data",
      error instanceof Error ? error.message : "unknown",
    );
  }

  return STATIC_SERVICES.map(toServiceWithSlug);
}

export async function getServiceBySlug(
  slug: string,
): Promise<ServiceWithSlug | null> {
  const services = await getServices();
  return services.find((s) => s.slug === slug) ?? null;
}
