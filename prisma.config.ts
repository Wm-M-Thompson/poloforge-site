import { config } from 'dotenv';
import { defineConfig } from 'prisma/config';

config({ path: ['.env.local', '.env'], quiet: true });

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: { path: 'prisma/migrations' },
  // The direct (unpooled) address, used only to create and change tables.
  datasource: { url: process.env.DATABASE_URL_UNPOOLED ?? '' },
});
