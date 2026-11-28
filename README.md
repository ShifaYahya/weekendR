# Weekend Riyadh · ويكند الرياض

What's on in Riyadh, today and every day. A bilingual (Arabic/English) city guide with a live 3D "Sorbet" skyline, real events and places, a Riyadh Metro guide, an AI weekend planner, venue and admin dashboards, and daily automations.

## Stack (all free tiers)
- **Next.js 15** (App Router) + Tailwind, Framer Motion, Three.js
- **Postgres** via Neon (Vercel Storage → Neon, free). Without `DATABASE_URL` the site runs read-only from the built-in data.
- **Claude** (`claude-opus-5-5`) for the planner, event extraction and copywriting. Without `ANTHROPIC_API_KEY` every AI feature falls back to simple built-in logic.
- **Vercel** hosting + daily cron; **GitHub Actions** hourly ping for reminders.
- **Resend** (optional) for email. Without it, emails are kept in the admin outbox.

## Data
- `src/lib/data/events.ts`, `places.ts`: real listings with prices, hours and a source URL for each, checked 28 Nov 2026.
- `src/lib/data/taxonomy.ts`: categories, areas and all six Riyadh Metro lines (from Wikipedia).
- `src/lib/data/photos.generated.json`: freely licensed Wikimedia Commons photos with author and license (see `/credits`).

## Environment variables
See `.env.example`. The first account created on a fresh database becomes admin (or set `ADMIN_EMAIL`).

## Develop
```bash
npm install
npm run dev
```
