import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis;

function createPrismaClient() {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error("DATABASE_URL is required to connect to the database.");
  }

  const connectionUrl = new URL(databaseUrl);
  const caCertificate = process.env.DATABASE_CA_CERT?.replace(/\\n/g, "\n");

  // Pass Aiven's project CA to Node's TLS verifier. Without the CA, Node may
  // reject Aiven's certificate chain even though the database is reachable.
  const adapter = new PrismaMariaDb({
    host: connectionUrl.hostname,
    port: Number(connectionUrl.port) || 3306,
    user: decodeURIComponent(connectionUrl.username),
    password: decodeURIComponent(connectionUrl.password),
    database: decodeURIComponent(connectionUrl.pathname.slice(1)),
    connectionLimit: Number(process.env.DATABASE_CONNECTION_LIMIT) || 2,
    connectTimeout: 10_000,
    ssl: caCertificate ? { ca: caCertificate } : true,
  });

  return new PrismaClient({ adapter });
}

// A serverless instance may load this module more than once. Reusing the same
// client keeps those reloads on one MariaDB pool instead of opening a new pool
// for every function invocation.
export const prisma = globalForPrisma.prisma || createPrismaClient();

globalForPrisma.prisma = prisma;
