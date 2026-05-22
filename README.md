# Carrier Journal

Unofficial, private, mobile-first web app for personal fitness and field notes while training to become a city mail carrier. **Not affiliated with USPS** — no official branding.

> **Design principle:** If it takes more than five seconds in the field, it probably will not get used.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS
- Prisma + SQLite (local-first MVP)
- PWA-ready manifest (`start_url`: `/field`)

## Prerequisites

- Node.js 20+
- npm

## Local setup

```bash
npm install
cp .env.example .env
# Set ADMIN_PIN in .env
npm run db:migrate
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Use **Route Mode** (`/field`) for one-tap logging on your phone.

### SQLite / Node version mismatch

If `/stats` or `/field` return 500 with `NODE_MODULE_VERSION` / `better_sqlite3.node` errors, two Node installs are fighting (common on Windows with Cursor + system Node). Fix:

```bash
node scripts/rebuild-native.mjs
```

Then **restart** `npm run dev`. Use one Node version consistently (e.g. `C:\Program Files\nodejs` on PATH before Cursor's bundled Node).

### Useful commands

| Command | Description |
|--------|-------------|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run db:migrate` | Apply Prisma migrations |
| `npm run db:studio` | Open Prisma Studio |

## Routes

| Path | Purpose |
|------|---------|
| `/` | Dashboard + Open Route Mode CTA |
| `/field` | Route Mode — fast tap logging |
| `/debrief` | End-of-day debrief (PIN-gated) |
| `/journal` | Public-safe published notes only |
| `/stats` | Mailwalker XP, level, achievements |
| `/about` | Project info and policy-safe approach |

Legacy paths `/today`, `/history`, and `/log` redirect to the routes above.

## Data models

- `CarrierEvent` — fast field taps (water, mood, breaks, etc.)
- `DailyEntry` — daily debrief aggregates and public/private notes
- `WaterLog`, `MoodLog`, etc. — legacy tables (reserved for future use)

## Reminders

See [docs/reminders.md](docs/reminders.md) — Telegram cron first, PWA push later.

## Deploy

See [docs/deploy.md](docs/deploy.md) for `carrier.stepweaver.dev` on port `3031`.

## Disclaimer

Personal tool only. Do not log route numbers, addresses, customer or coworker names, scanner data, or official mail volume. Use subjective mail load (light / normal / heavy / brutal).
