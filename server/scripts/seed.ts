import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting seed...');

  const hashedPassword = await bcrypt.hash('Password123!', 10);

  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@hirex.com' },
    update: {},
    create: {
      email: 'admin@hirex.com',
      name: 'Admin User',
      password: hashedPassword,
      role: 'ADMIN',
      emailVerified: new Date(),
    },
  });

  const regularUser = await prisma.user.upsert({
    where: { email: 'user@hirex.com' },
    update: {},
    create: {
      email: 'user@hirex.com',
      name: 'Regular User',
      password: hashedPassword,
      role: 'USER',
      emailVerified: new Date(),
    },
  });

  const hrManager = await prisma.user.upsert({
    where: { email: 'hr.manager@hirex.com' },
    update: {},
    create: {
      email: 'hr.manager@hirex.com',
      name: 'HR Manager',
      password: hashedPassword,
      role: 'ADMIN',
      emailVerified: new Date(),
    },
  });

  console.log('✅ Sample users created:');
  console.log('  - admin@hirex.com (password: Password123!)');
  console.log('  - user@hirex.com (password: Password123!)');
  console.log('  - hr.manager@hirex.com (password: Password123!)');
  console.log('Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('Error during seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
