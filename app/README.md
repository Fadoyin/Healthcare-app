# CareCommand Platform

Integrated healthcare management platform built from the **Clinical Precision** Stitch design system, with **JWT authentication**, a **REST API backend**, and **live database-backed data** that refreshes every 5 seconds.

## Quick start

```bash
cd app
npm install
npm run dev
```

On first run, the API applies the database schema and initializes operational data (facilities, shifts, patients). **Create an account** to sign in — there are no pre-seeded demo users.

## Features

- **Live metrics** — dashboards compute staffing, occupancy, open shifts, and meds due from the database
- **Real-time polling** — pages auto-refresh every 5 seconds
- **Role-based registration** — admin, clinician, and patient accounts
- **Persistent data** — SQLite via Prisma; actions (book shifts, administer meds, book appointments) update the database immediately

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start API + frontend together |
| `npm run build` | Production frontend build |
| `npm run db:reset` | Reset database and re-initialize operational data |

## Stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4
- **Backend:** Express, JWT, Prisma, SQLite

## Environment

Copy `.env.example` to `.env`:

| Variable | Default | Description |
|----------|---------|-------------|
| `DATABASE_URL` | `file:./dev.db` | SQLite database path |
| `PORT` | `3002` | API server port |
| `JWT_SECRET` | dev secret | Change in production |
