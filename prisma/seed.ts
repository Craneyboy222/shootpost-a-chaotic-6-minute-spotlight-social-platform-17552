import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
(async () => {
  try {
    await prisma.item.create({ data: { title: "Getting started with [Shootpost] A chaotic 6‑minute spotlight social platform", description: "Your first record in the system." } });
  } finally {
    await prisma.$disconnect();
  }
})();
