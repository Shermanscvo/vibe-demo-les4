import { pgTable, serial, text, boolean, timestamp } from 'drizzle-orm/pg-core'

// Eén tabel: elk boek op de leeslijst is één rij.
export const boeken = pgTable('boeken', {
  id: serial('id').primaryKey(),
  titel: text('titel').notNull(),
  auteur: text('auteur'),
  gelezen: boolean('gelezen').notNull().default(false),
  toegevoegdOp: timestamp('toegevoegd_op').notNull().defaultNow(),
})
