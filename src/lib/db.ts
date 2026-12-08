import "server-only";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

function createClient() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error("DATABASE_URL is not set");
  // Close idle connections before Neon suspends the compute and drops them,
  // so a query never lands on a dead socket after a quiet period.
  return new PrismaClient({
    adapter: new PrismaPg({ connectionString, idleTimeoutMillis: 20_000, connectionTimeoutMillis: 15_000 }),
  });
}

// Reuse one client across hot reloads in development.
export const db = globalForPrisma.prisma ?? createClient();
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;
