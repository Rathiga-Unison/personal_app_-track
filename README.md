# Meeting Scheduler App

A full-stack React + Node.js starter for tracking daily meeting schedules.

## Stack

- React + Vite + TypeScript
- Node.js + Express + TypeScript
- Prisma ORM
- PostgreSQL-ready schema (SQLite default for easy local startup)
- Tailwind CSS
- TanStack Query
- React Hook Form + Zod

## Workspace Layout

- `client` - React frontend
- `server` - Express API
- `shared` - shared schema/types

## Starter Commands

```bash
npm install
npm run dev
```

## Workspace Commands

```bash
npm run dev --workspace client
npm run dev --workspace server
npm run build
npm run test
```

## Environment

Create `server/.env`:

```env
PORT=4000
DATABASE_URL="file:./prisma/dev.db"
CLIENT_ORIGIN=http://localhost:5173
```

## API

- `GET /api/meetings?date=YYYY-MM-DD`
- `POST /api/meetings`
- `PUT /api/meetings/:id`
- `PATCH /api/meetings/:id/status`
- `DELETE /api/meetings/:id`
- `GET /api/schedule/summary?date=YYYY-MM-DD`

## Notes

- The Prisma schema is structured so you can switch to PostgreSQL later by changing `provider` and `DATABASE_URL`.
- Local dev defaults to SQLite to reduce setup friction.