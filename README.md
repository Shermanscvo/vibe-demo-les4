# Mijn leeslijst

Demo-app voor het Vibe coding lab.

- **Les 4:** van laptop naar live met Vercel (branch `main`, leeslijst in localStorage).
- **Les 5:** data bewaren in een databank (branch `les5-database`): Neon Postgres via de Vercel Marketplace, Drizzle voor het schema en de migraties.

## Hoe zit het in elkaar (les 5)

| Bestand | Wat het doet |
| --- | --- |
| `db/schema.js` | De tabel `boeken` (titel, auteur, gelezen, toegevoegd_op) |
| `drizzle/` | Migraties: de SQL die de tabel aanmaakt of wijzigt |
| `api/boeken.js` | Vercel Function: lezen, toevoegen, afvinken, verwijderen |
| `main.js` | De pagina, praat met `/api/boeken` in plaats van localStorage |

## Databank koppelen in Vercel

1. Vercel-project → **Storage** → **Create Database** → **Neon** (Free plan), regio Frankfurt (eu-central-1). `vercel.json` zet de functies ook in Frankfurt (`fra1`), dicht bij de databank.
2. Koppel aan dit project, vink bij "Create database branch for deployment" **Preview** aan.
3. Vercel zet zelf `DATABASE_URL` en `DATABASE_URL_UNPOOLED` als environment variables.
4. Opnieuw deployen. Het build command `npm run build` voert eerst `drizzle-kit migrate` uit, daarna `vite build`.

## Lokaal werken

```bash
npm i -g vercel        # eenmalig
vercel link            # koppel deze map aan het Vercel-project
vercel env pull        # haalt DATABASE_URL op in .env.local (staat in .gitignore)
npm install
vercel dev             # site + /api samen (gewoon `npm run dev` kent /api niet)
```

## Schema wijzigen

1. Pas `db/schema.js` aan (of laat de AI dat doen).
2. `npx drizzle-kit generate --name <wat>` maakt een nieuwe migratie in `drizzle/`.
3. Commit en push: bij de volgende deploy voert Vercel de migratie uit.
