import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function createPrisma() {
  try {
    return new PrismaClient();
  } catch {
    return null;
  }
}

export const prisma = globalForPrisma.prisma ?? createPrisma();

if (process.env.NODE_ENV !== "production" && prisma) globalForPrisma.prisma = prisma;

export async function dbPing(): Promise<boolean> {
  if (!prisma) return false;
  try {
    await prisma.$connect();
    return true;
  } catch {
    return false;
  }
}

export async function withDb<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  if (!prisma) return fallback;
  const ok = await dbPing();
  if (!ok) return fallback;
  try {
    return await fn();
  } catch {
    return fallback;
  }
}
