# Quickstart: ExpertMind OS

**Branch**: `001-expertmind-os-platform`

---

## Prerequisites

- Node.js 20+ LTS
- pnpm 9+
- Neon DB account (or local PostgreSQL)
- Clerk account
- Gemini API key

## Setup

```bash
# 1. Install dependencies
pnpm install

# 2. Copy environment variables
cp .env.example .env.local
# Fill in: DATABASE_URL, Clerk keys, Gemini API key

# 3. Initialize database
npx prisma generate
npx prisma db push

# 4. Seed data
npx prisma db seed

# 5. Run development server
pnpm dev
```

## Development

```bash
# Run lint
pnpm lint

# Run type check
pnpm typecheck

# Run unit tests
pnpm test

# Run E2E tests
pnpm test:e2e

# Build for production
pnpm build
```

## Docker

```bash
# Start full stack locally
docker compose up -d

# View logs
docker compose logs -f
```

## Project Structure

```
expertmind-os/
├── prisma/              # Database schema + migrations
├── public/              # Static assets
├── src/
│   ├── app/             # Next.js App Router pages
│   ├── components/      # React components (grouped by module)
│   ├── lib/             # Utilities, clients, validations
│   ├── server/          # Server Actions, services, AI
│   └── types/           # TypeScript type definitions
├── tests/               # Unit + E2E tests
└── specs/               # Specification documents
```

## Key Environment Variables

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | Neon DB connection string |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk frontend key |
| `CLERK_SECRET_KEY` | Clerk backend key |
| `GEMINI_API_KEY` | Google Gemini API key |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase URL (for Realtime) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key |
| `BLOB_READ_WRITE_TOKEN` | Vercel Blob token |

## Routes

### Public
- `/` — Homepage
- `/about` — About page
- `/resume` — Resume + PDF download
- `/projects` — Portfolio projects
- `/research` — Research papers
- `/services` — AI Agency services
- `/contact` — Contact form
- `/expertmind` — AI Chatbot full page
- `/complaints` — Complaint submission
- `/complaints/[ticketId]` — Ticket status
- `/blog` — Media hub
- `/blog/[slug]` — Blog post

### Admin (requires SUPER_ADMIN / ADMIN)
- `/admin` — Dashboard + analytics
- `/admin/users` — User management
- `/admin/tickets` — Ticket management
- `/admin/content` — CMS (posts, projects, services)
- `/admin/logs` — Audit log viewer

### Client Portal (requires CLIENT role)
- `/portal` — Client dashboard
- `/portal/projects` — Project status
- `/portal/invoices` — Invoice listing
- `/portal/messages` — Message thread
