# CareCommand Platform

Integrated healthcare management platform built from the **Clinical Precision** Stitch design system, with **JWT authentication** and a **REST API backend** backed by **SQLite** (via Prisma).

## Quick start

```bash
cd app
npm install
npm run dev
```

On first run, the API applies the database schema and seeds demo data automatically.

This starts both:
- **Frontend** — Vite on http://localhost:5173
- **API** — Express on http://localhost:3002 (proxied via `/api`)

## Demo accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | `admin@carecommand.com` | `admin123` |
| Clinician | `clinician@careflow.com` | `clinician123` |
| Patient | `patient@careflow.com` | `patient123` |

## Features

### Frontend
- Clinical Precision design tokens (light + dark mode)
- Role-based protected routes
- Responsive layouts with mobile bottom nav and desktop sidebar

### Backend API
- `POST /api/auth/login` — JWT sign-in
- `GET /api/auth/me` — current session
- `GET /api/dashboard/admin` — admin metrics & facilities
- `GET /api/shifts` + `POST /api/shifts/:id/book` — shift booking
- `GET /api/patients/:id/medications` + `POST /api/medications/:id/administer` — MAR
- `GET /api/activity-logs` — audit trail (updates on actions)
- `GET /api/appointments` — patient appointments
- `GET /api/staff` — staff directory
- `GET /api/leave-requests` — holiday management

## Database

The API uses **SQLite** through **Prisma ORM**. Data persists across server restarts in `app/prisma/dev.db`.

| Command | Description |
|---------|-------------|
| `npm run db:push` | Apply schema to the database |
| `npm run db:migrate` | Create and run migrations (dev) |
| `npm run db:seed` | Seed demo data (skips if already seeded) |
| `npm run db:reset` | Reset database and re-seed |

To switch to PostgreSQL later, update `provider` and `DATABASE_URL` in `prisma/schema.prisma`.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start API + frontend together |
| `npm run dev:client` | Frontend only |
| `npm run dev:server` | API only (runs `db:push` first) |
| `npm run build` | Production frontend build |

## Stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, React Router
- **Backend:** Express, JWT, bcryptjs, Prisma, SQLite

## Environment

Copy `.env.example` to `.env`:

| Variable | Default | Description |
|----------|---------|-------------|
| `DATABASE_URL` | `file:./dev.db` | SQLite database path |
| `PORT` | `3002` | API server port |
| `JWT_SECRET` | dev secret | Change in production |

## Deploy on Vercel

The repo is configured for Vercel at the **repository root** (not only the `app/` folder).

1. Import the GitHub repo in [Vercel](https://vercel.com)
2. Leave **Root Directory** empty (or set to repo root)
3. Vercel reads `vercel.json` which builds `app/` and serves `app/dist`
4. Set environment variables in the Vercel dashboard:
   - `JWT_SECRET` — a strong random string
   - `DATABASE_URL` — optional; defaults to ephemeral SQLite in `/tmp` on serverless

If you set **Root Directory** to `app` instead, use the `app/vercel.json` SPA rewrites and deploy the API separately (e.g. Railway), or move the `api/` folder into `app/api/`.

After deploy, the SPA rewrite sends all non-API routes to `index.html`, and `/api/*` is handled by the serverless Express handler.
