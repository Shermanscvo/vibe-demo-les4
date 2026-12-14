import { defineConfig } from 'drizzle-kit'

export default defineConfig({
  dialect: 'postgresql',
  schema: './db/schema.js',
  out: './drizzle',
  // Migraties via de directe (niet-gepoolde) verbinding als die er is.
  dbCredentials: { url: process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL },
})
