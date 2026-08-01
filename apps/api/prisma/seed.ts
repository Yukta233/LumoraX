// Small convenience seed so the dashboard has something real to point at
// when you're clicking around locally. Not run automatically — `npm run seed`.

import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("Password123!", 10);

  const user = await prisma.user.upsert({
    where: { email: "demo@lumorax.io" },
    update: {},
    create: {
      name: "Demo User",
      email: "demo@lumorax.io",
      company: "LumoraX Inc.",
      passwordHash,
    },
  });

  console.log(`Seeded user ${user.email} (password: Password123!)`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
