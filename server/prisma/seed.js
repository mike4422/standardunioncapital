// server/prisma/seed.js
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { encrypt } from "../src/utils/crypto.js";

const prisma = new PrismaClient();

async function main() {
  const adminPwd = await bcrypt.hash("Admin@123", 10);
  const userPwd  = await bcrypt.hash("User@123", 10);

  const admin = await prisma.user.upsert({
    where: { email: "admin@bank.dev" },
    update: {},
    create: {
      email: "admin@bank.dev",
      password: adminPwd,
      fullName: "Bank Admin",
      role: "ADMIN",
    },
  });

  const alice = await prisma.user.upsert({
    where: { email: "alice@bank.dev" },
    update: {},
    create: {
      email: "alice@bank.dev",
      password: userPwd,
      fullName: "Alice Johnson",
      role: "USER",
    },
  });

  const bob = await prisma.user.upsert({
    where: { email: "bob@bank.dev" },
    update: {},
    create: {
      email: "bob@bank.dev",
      password: userPwd,
      fullName: "Bob Smith",
      role: "USER",
    },
  });

  // Create accounts with encrypted account numbers
  const a1 = await prisma.account.upsert({
    where: { id: "seed-alice-acc" },
    update: {},
    create: {
      id: "seed-alice-acc",
      userId: alice.id,
      accountNumber: encrypt("1111222233334444"),
      balance: 2500.50,
      currency: "USD",
    },
  });

  const b1 = await prisma.account.upsert({
    where: { id: "seed-bob-acc" },
    update: {},
    create: {
      id: "seed-bob-acc",
      userId: bob.id,
      accountNumber: encrypt("5555666677778888"),
      balance: 1200.00,
      currency: "USD",
    },
  });

  await prisma.transaction.createMany({
    data: [
      { userId: alice.id, accountId: a1.id, type: "DEPOSIT",  amount: 500.0,  description: "Initial deposit" },
      { userId: alice.id, accountId: a1.id, type: "TRANSFER", amount: -120.0, description: "Netflix annual" },
      { userId: bob.id,   accountId: b1.id, type: "DEPOSIT",  amount: 1200.0, description: "Salary" },
    ],
  });

  console.log("Seed completed.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
