# LumoraX

Enterprise document workspace — phase 1 (auth, dashboard, document upload/management).
AI features (search, RAG, agents) are intentionally out of scope for this phase; the
schema and folder layout leave room for them later without a rewrite.

## Stack

- **web** — Next.js 15 (App Router), TypeScript, Tailwind, TanStack Query
- **api** — Express + TypeScript, Prisma, PostgreSQL, JWT (access + refresh), S3 storage
- **infra** — Docker Compose (postgres, api, web)

## Layout

```
lumorax/
├── apps/
│   ├── web/      Next.js app
│   └── api/      Express API
└── docker-compose.yml
```

Each app is independent — its own package.json, its own node_modules. There's no shared
package/workspace tooling yet since two apps don't really need it; if a third service
shows up later it's worth revisiting.

## Getting started

### 1. Environment

```bash
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env
```

Fill in your Postgres URL, JWT secrets, and AWS S3 credentials in `apps/api/.env`.

### 2. With Docker (recommended)

```bash
docker compose up --build
```

- web → http://localhost:3000
- api → http://localhost:4000
- postgres → localhost:5432

### 3. Without Docker

```bash
# terminal 1
cd apps/api
npm install
npx prisma migrate dev
npm run dev

# terminal 2
cd apps/web
npm install
npm run dev
```

## Notes for whoever picks this up next

- Refresh tokens are stored server-side in the `Session` table (hashed), not just
  trusted from the JWT — makes revoking a single device possible later.
- File uploads go straight to S3 via multer-s3; only metadata touches Postgres.
- Dashboard numbers (storage used, recent activity, etc.) are dummy data for now —
  marked with `// TODO(phase-2)` where they'll eventually read from real queries.
- No AI/RAG/vector DB code anywhere in this phase, on purpose.
