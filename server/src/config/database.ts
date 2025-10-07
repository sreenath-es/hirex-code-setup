import { PrismaClient } from '@prisma/client';
import { ENV } from '@/config/env';

const prisma = new PrismaClient({
  // log only in development
  log: ENV.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : [],
  datasources: {
    db: {
      url: ENV.POSTGRESQL_DATABASE_URL,
    },
  },
});

// Soft shutdown handler
const handleShutdown = async () => {
  await prisma.$disconnect();
};

process.on('SIGTERM', handleShutdown);
process.on('SIGINT', handleShutdown);

export default prisma;
