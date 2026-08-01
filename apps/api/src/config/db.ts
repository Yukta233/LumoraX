import { PrismaClient } from "@prisma/client";

// Reuse a single client across hot reloads in dev so we don't exhaust
// Postgres connections every time tsx watch restarts the process.
declare global {
  // eslint-disable-next-line no-var
  var __prisma: PrismaClient | undefined;
}

export const prisma = global.__prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  global.__prisma = prisma;
}
