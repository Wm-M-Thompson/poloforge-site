import { PrismaNeon } from '@prisma/adapter-neon';
import { PrismaClient } from '../generated/prisma/client';

const store = globalThis as unknown as { prisma?: PrismaClient };

// Connects on first use, so pages that don't need the database work without it.
export function getDb(): PrismaClient {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error('DATABASE_URL is not set');
  store.prisma ??= new PrismaClient({ adapter: new PrismaNeon({ connectionString }) });
  return store.prisma;
}
