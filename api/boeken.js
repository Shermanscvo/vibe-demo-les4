import { eq, asc } from 'drizzle-orm'
import { db, schema } from '../db/index.js'

const { boeken } = schema

// Eén Vercel Function voor de hele leeslijst:
// GET lijst, POST toevoegen, PATCH gelezen aan/uit, DELETE verwijderen.
export default async function handler(req, res) {
  try {
    if (req.method === 'GET') {
      const rijen = await db.select().from(boeken).orderBy(asc(boeken.id))
      return res.status(200).json(rijen)
    }

    if (req.method === 'POST') {
      const titel = String(req.body?.titel || '').trim()
      const auteur = String(req.body?.auteur || '').trim()
      if (!titel) return res.status(400).json({ fout: 'Titel is verplicht' })
      const [nieuw] = await db.insert(boeken).values({ titel, auteur }).returning()
      return res.status(201).json(nieuw)
    }

    const id = Number(req.query.id)
    if (!Number.isInteger(id)) return res.status(400).json({ fout: 'Geen geldig id' })

    if (req.method === 'PATCH') {
      const [bijgewerkt] = await db
        .update(boeken)
        .set({ gelezen: Boolean(req.body?.gelezen) })
        .where(eq(boeken.id, id))
        .returning()
      return res.status(200).json(bijgewerkt)
    }

    if (req.method === 'DELETE') {
      await db.delete(boeken).where(eq(boeken.id, id))
      return res.status(204).end()
    }

    res.setHeader('Allow', 'GET, POST, PATCH, DELETE')
    return res.status(405).json({ fout: 'Methode niet toegestaan' })
  } catch (err) {
    console.error(err)
    return res.status(500).json({ fout: 'Databankfout, kijk in de Vercel-logs' })
  }
}
