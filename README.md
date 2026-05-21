# Carrier Journal

Unofficial, private, mobile-first web app for personal fitness and field notes while training to become a city mail carrier. **Not affiliated with USPS** — no official branding.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS
- Prisma + SQLite (local-first MVP)
- PWA-ready manifest (add icons before install prompts)

## Prerequisites

- Node.js 20+
- npm

## Local setup

```bash
# Install dependencies
npm install

# Copy environment file (or use the generated .env)
cp .env.example .env

# Create SQLite DB and apply schema
npm run db:migrate

# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Resize the browser or use your phone on the same network to check the mobile layout.

### Useful commands

| Command | Description |
|--------|-------------|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Run production build |
| `npm run db:migrate` | Apply Prisma migrations |
| `npm run db:studio` | Open Prisma Studio |
| `npm run lint` | ESLint |

## Routes

| Path | Purpose |
|------|---------|
| `/` | Home dashboard |
| `/today` | Today overview |
| `/log` | Logging hub |
| `/history` | History (placeholder) |
| `/settings` | Settings (placeholder) |

## Project layout

```
app/                 # App Router pages
components/
  home/              # Dashboard widgets
  layout/            # Shell + bottom navigation
lib/                 # Prisma client, date helpers
prisma/
  schema.prisma      # Data models
  migrations/        # SQL migrations
public/
  manifest.webmanifest
```

## Data models

- `DailyEntry` — one row per calendar day
- `WaterLog`, `MoodLog`, `WeightLog`, `FieldNote` — time-stamped logs
- `ReminderSetting` — future notification preferences

## PWA notes

`public/manifest.webmanifest` is included. Add `icon-192.png` and `icon-512.png` under `public/` and list them in the manifest before relying on “Add to Home Screen” on iOS/Android.

## Deploy (later)

Build for a VPS subdomain (e.g. `journal.stepweaver.dev`):

1. Set `DATABASE_URL` to a persistent SQLite path or migrate to Postgres.
2. `npm run build && npm run start` behind a reverse proxy with HTTPS.

## Disclaimer

Personal tool only. Avoid logging workplace-sensitive operational data. Use personal effort and wellness metrics, not official mail metrics.
