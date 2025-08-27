import { PrismaClient } from '@prisma/client';
import argon2 from 'argon2';

const prisma = new PrismaClient();

async function main() {
  const roles = ['admin', 'manager', 'user'];
  for (const r of roles) {
    await prisma.role.upsert({
      where: { name: r },
      update: {},
      create: { name: r },
    });
  }

  const passwordHash = await argon2.hash('Admin@123', { type: argon2.argon2id });

  const adminRole = await prisma.role.findUnique({ where: { name: 'admin' } });

  await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      name: 'Admin',
      login: 'admin',
      email: 'admin@example.com',
      password: passwordHash,
      ...(adminRole && { roles: { connect: [{ id: adminRole.id }] } }),
    },
  });
}

main().finally(() => prisma.$disconnect());
