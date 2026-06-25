# CareCommand Platform

Integrated healthcare management platform built from the **Clinical Precision** Stitch design system, with **JWT authentication** and a **REST API backend**.

## Quick start

```bash
cd app
npm install
npm run dev
```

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

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start API + frontend together |
| `npm run dev:client` | Frontend only |
| `npm run dev:server` | API only |
| `npm run build` | Production frontend build |

## Stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, React Router
- **Backend:** Express, JWT, bcryptjs, in-memory data store

## Environment

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `3002` | API server port |
| `JWT_SECRET` | dev secret | Change in production |
