import { neon } from '@neondatabase/serverless'
import { drizzle } from 'drizzle-orm/neon-http'
import * as schema from './schema.js'

// DATABASE_URL zet Vercel zelf, zodra de Neon-integratie gekoppeld is.
export const db = drizzle(neon(process.env.DATABASE_URL), { schema })
export { schema }
