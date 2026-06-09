import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

export type ClientUser = {
  id: string;
  email: string;
  name: string;
  company: string | null;
  avatarUrl?: string;
  dbClientId: string | null;
};

function isClerkConfigured(): boolean {
  const pk = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;
  const sk = process.env.CLERK_SECRET_KEY;
  if (!pk || !sk) return false;
  if (!pk.startsWith("pk_") || !sk.startsWith("sk_")) return false;
  if (pk.includes("placeholder") || sk.includes("placeholder")) return false;
  return true;
}

export async function getPortalUser(): Promise<ClientUser | null> {
  if (!isClerkConfigured()) {
    return {
      id: "dev-client",
      email: "dev@expertmind.local",
      name: "Dev Client",
      company: "ExpertMind Dev",
      dbClientId: null,
    };
  }
  try {
    const { userId } = await auth();
    if (!userId) return null;
    const clerk = await currentUser();
    if (!clerk) return null;

    let dbClientId: string | null = null;
    let company: string | null = null;
    try {
      const dbUser = await prisma.user.findUnique({
        where: { clerkId: userId },
        include: { profile: true },
      });
      if (dbUser) {
        const client = await prisma.client.findUnique({
          where: { userId: dbUser.id },
          select: { id: true, company: true },
        });
        dbClientId = client?.id ?? null;
        company = client?.company ?? null;
      }
    } catch {}

    const name =
      [clerk.firstName, clerk.lastName].filter(Boolean).join(" ") ||
      clerk.username ||
      "Client";

    return {
      id: userId,
      email: clerk.emailAddresses[0]?.emailAddress ?? "unknown",
      name,
      company,
      avatarUrl: clerk.imageUrl,
      dbClientId,
    };
  } catch {
    return null;
  }
}

export async function requirePortalUser(): Promise<ClientUser> {
  const u = await getPortalUser();
  if (!u) redirect("/sign-in");
  return u;
}
