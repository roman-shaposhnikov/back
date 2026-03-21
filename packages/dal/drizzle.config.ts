import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  out: './drizzle',
  schema: `./sources/${process.env.DB}/schema.ts`,
  dialect: process.env.DB,
  dbCredentials: {
    url: process.env.DB_URL,
  },
});
