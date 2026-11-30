import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis;

// A serverless instance may load this module more than once. Reusing the same
// client keeps those reloads on one MariaDB pool instead of opening a new pool
// for every function invocation.
export const prisma =
  globalForPrisma.prisma ||
  (() => {
    const adapter = new PrismaMariaDb(process.env.DATABASE_URL, {
      connectionLimit: Number(process.env.DATABASE_CONNECTION_LIMIT) || 2,
    });
    return new PrismaClient({ adapter });
  })();

globalForPrisma.prisma = prisma;
