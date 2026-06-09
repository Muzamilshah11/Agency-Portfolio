# Implementation Plan: Sprint-Based Execution

**Branch**: `001-expertmind-os-platform`
**Total Sprints**: 11
**Total Tasks**: 58

---

## Sprint 1 — Foundation (T-001 to T-007)

**Duration**: Day 1–2

**Goals**:
- Initialize Next.js 15 project with all dependencies
- Configure TypeScript strict mode and Tailwind CSS v4
- Setup Neon DB with Prisma schema and migrations
- Setup Clerk authentication with middleware

**Tasks**:

| ID | Task | Model |
|----|------|-------|
| T-001 | Init Next.js 15 + TypeScript + Tailwind + pnpm | DeepSeek V3 |
| T-002 | Install dependencies: Prisma, Clerk, Zod, Zustand, React Hook Form | DeepSeek V3 |
| T-003 | Configure TypeScript strict mode | DeepSeek V3 |
| T-004 | Configure Tailwind: Urdu fonts, RTL, dark/light CSS variables | MiniMax M3 |
| T-005 | Configure next.config.ts: security headers, image domains | DeepSeek V3 |
| T-006 | Setup Neon DB + Prisma schema + migrations | DeepSeek V3 |
| T-007 | Setup Clerk Auth + middleware.ts route protection | DeepSeek V3 |

**Acceptance Criteria**:
- `pnpm dev` starts without errors
- TypeScript strict mode enforced (no `any`)
- Tailwind compiles with Urdu fonts and RTL utilities
- Prisma connects to Neon DB and migrations run
- Clerk login/signup renders on protected routes

**Blockers**: None.

---

## Sprint 2 — Layout (T-008 to T-012)

**Duration**: Day 2–3

**Goals**:
- Build root layout with fonts, ThemeProvider, ClerkProvider
- Build responsive Navbar and Footer
- Build admin layout (English/LTR, no chatbot widget)
- Implement theme system with glassmorphism

**Tasks**:

| ID | Task | Model |
|----|------|-------|
| T-008 | Root layout.tsx: fonts, ThemeProvider, ClerkProvider, widget injection | MiniMax M3 |
| T-009 | Navbar: scroll-responsive, dark/light toggle, mobile menu, Framer Motion | MiniMax M3 |
| T-010 | Footer: links, social icons, Urdu tagline | MiniMax M3 |
| T-011 | Admin layout: English only, LTR, sidebar, no chatbot widget | MiniMax M3 |
| T-012 | Theme system: CSS variables, glassmorphism utility classes | MiniMax M3 |

**Acceptance Criteria**:
- Root layout renders with Urdu fonts on public pages
- Navbar sticks on scroll, toggles dark/light mode
- Footer displays social links and copyright
- Admin layout renders English/LTR with sidebar
- Theme persists across page navigation

**Blockers**: Sprint 1 (T-001–T-007)

---

## Sprint 3 — Portfolio M-01 (T-013 to T-022)

**Duration**: Day 3–6

**Goals**:
- Build all 7 portfolio pages with Framer Motion animations
- Implement SEO metadata and JSON-LD on every page
- Generate server-side resume PDF
- Implement contact form with validation

**Tasks**:

| ID | Task | Model |
|----|------|-------|
| T-013 | Homepage: Bento Grid hero, Framer Motion, owner data injected | MiniMax M3 |
| T-014 | About page: timeline, languages, hobbies | MiniMax M3 |
| T-015 | Resume page: CV display, PDF download button | MiniMax M3 |
| T-016 | Resume PDF: server action with @react-pdf/renderer | DeepSeek V3 |
| T-017 | Projects page: card grid, tech filter, animations | MiniMax M3 |
| T-018 | Research page: papers listing, download, citation | MiniMax M3 |
| T-019 | Services page: Bento grid, service cards, CTA | MiniMax M3 |
| T-020 | Contact page: form UI, map embed, social links | MiniMax M3 |
| T-021 | Contact form server action: save to DB + email | DeepSeek V3 |
| T-022 | SEO: metadata, Open Graph, JSON-LD, sitemap, robots | DeepSeek V3 |

**Acceptance Criteria**:
- All 7 routes render with Urdu Nastaliq fonts
- Each page has unique SEO meta tags + JSON-LD
- Resume PDF downloads successfully
- Contact form validates with Zod and saves to DB
- Lighthouse score 95+ on all pages

**Blockers**: Sprint 2 (T-008 root layout)

---

## Sprint 4 — AI Agency M-02 (T-023 to T-027)

**Duration**: Day 6–8

**Goals**:
- Implement services data layer
- Build lead capture form with validation
- Integrate Gemini API for proposal generation
- Implement quotation PDF export

**Tasks**:

| ID | Task | Model |
|----|------|-------|
| T-023 | Services data layer: Prisma + GET /api/services | DeepSeek V3 |
| T-024 | Lead capture form UI: React Hook Form + Zod | MiniMax M3 |
| T-025 | Lead server action: createLead + email hook | DeepSeek V3 |
| T-026 | Proposal generator: Gemini API server action | DeepSeek V3 |
| T-027 | Quotation PDF: @react-pdf/renderer server action | DeepSeek V3 |

**Acceptance Criteria**:
- Services render from DB on services page
- Lead form rejects invalid input with field-level errors
- Valid lead submission saves to DB and triggers notification
- Proposal generates meaningful output from Gemini
- Quotation PDF downloads with proper formatting

**Blockers**: Sprint 3 (T-019 services page)

---

## Sprint 5 — Complaint Cell M-03 (T-028 to T-032)

**Duration**: Day 8–11

**Goals**:
- Build complaint submission form
- Implement ticket server actions with nanoid ID
- Setup real-time status tracking
- Build status timeline UI
- Implement escalation rules + notification hooks

**Tasks**:

| ID | Task | Model |
|----|------|-------|
| T-028 | Complaint form UI: fields, validation | MiniMax M3 |
| T-029 | Ticket server actions: create, update, assign | DeepSeek V3 |
| T-030 | Real-time tracking: Supabase Realtime | DeepSeek V3 |
| T-031 | Status timeline UI: animated steps | MiniMax M3 |
| T-032 | Escalation logic + SMS/WhatsApp hooks | DeepSeek V3 |

**Acceptance Criteria**:
- Complaint form creates ticket with unique ID (TKT-XXXX)
- Ticket status updates reflect in real-time (<2s)
- Timeline shows all status transitions with timestamps
- Admin can assign department and escalate
- Notification hooks trigger on status change

**Blockers**: Sprint 1 (T-006 Prisma schema includes ticket tables)

---

## Sprint 6 — Media Hub M-04 + Research M-05 (T-033 to T-037)

**Duration**: Day 11–13

**Goals**:
- Implement posts data layer with full-text search
- Build blog listing with categories, tags, search
- Build MDX blog post page
- Implement research papers upload + download tracking

**Tasks**:

| ID | Task | Model |
|----|------|-------|
| T-033 | Posts data layer: Prisma CRUD + full-text search | DeepSeek V3 |
| T-034 | Blog listing UI: paginated grid, filters, search | MiniMax M3 |
| T-035 | Blog post page: MDX, reading time, social share | MiniMax M3 |
| T-036 | Research papers data layer: PDF upload, download track | DeepSeek V3 |
| T-037 | Research listing UI: cards, citations, download | MiniMax M3 |

**Acceptance Criteria**:
- Blog lists posts with pagination and category/tag filters
- Full-text search returns relevant results
- MDX content renders with proper formatting
- Research paper PDF uploads and tracks downloads
- APA/IEEE citations generate correctly

**Blockers**: Sprint 1 (T-006 Prisma schema includes post/research tables)

---

## Sprint 7 — ExpertMind AI M-06 (T-038 to T-042)

**Duration**: Day 13–17

**Goals**:
- Implement Gemini API service with Urdu-only enforcement
- Build LangGraph agent state machine
- Setup RAG pipeline with pgvector
- Build full chat UI with voice, image, document support
- Build floating widget for all public pages

**Tasks**:

| ID | Task | Model |
|----|------|-------|
| T-038 | Gemini API service: lib/gemini.ts, Urdu-only prompt | DeepSeek V3 |
| T-039 | LangGraph agent: state machine, tool nodes | DeepSeek V3 |
| T-040 | RAG pipeline: pgvector, embeddings, similarity search | DeepSeek V3 |
| T-041 | ExpertMind full page UI: chat, voice, image, document | MiniMax M3 |
| T-042 | Floating widget: fixed position, animation, public only | MiniMax M3 |

**Acceptance Criteria**:
- Gemini responds in pure Urdu Nastaliq (no Roman Urdu/Hindi)
- LangGraph routes queries through correct agent tools
- RAG returns relevant context from knowledge base
- Chat UI supports text, voice, image, and document inputs
- Floating widget appears on all public pages, absent on /admin/*

**Blockers**: Sprint 1 (T-002 Zod, T-005 env vars for Gemini key)

---

## Sprint 8 — Admin Dashboard M-07 (T-043 to T-051)

**Duration**: Day 17–22

**Goals**:
- Implement admin RBAC middleware
- Build analytics dashboard with charts
- Build user management (CRUD + roles)
- Build ticket management (filter, assign, resolve)
- Build CMS (posts, projects, services editor)
- Build audit log viewer

**Tasks**:

| ID | Task | Model |
|----|------|-------|
| T-043 | Admin RBAC middleware: Clerk + custom roles | DeepSeek V3 |
| T-044 | Admin dashboard UI: analytics cards, charts | MiniMax M3 |
| T-045 | User management UI: data table, modals | MiniMax M3 |
| T-046 | User management server actions: CRUD, roles | DeepSeek V3 |
| T-047 | Ticket management UI: filter, assign, resolve | MiniMax M3 |
| T-048 | Ticket management server actions | DeepSeek V3 |
| T-049 | CMS UI: posts, projects, services editor | MiniMax M3 |
| T-050 | CMS server actions | DeepSeek V3 |
| T-051 | Audit log viewer UI | MiniMax M3 |

**Acceptance Criteria**:
- Admin-only routes block non-admin users
- Analytics charts display real data (tickets by status, leads by month)
- User CRUD works with role assignment
- Ticket management enables assign, escalate, resolve flow
- CMS allows creating/editing posts with rich text
- Audit log shows all admin actions with timestamps

**Blockers**: Sprint 2 (T-011 admin layout), Sprint 5 (ticket data)

---

## Sprint 9 — Client Portal M-08 (T-052 to T-053)

**Duration**: Day 22–24

**Goals**:
- Setup Clerk client role and route protection
- Build client dashboard with project status, invoices, messaging

**Tasks**:

| ID | Task | Model |
|----|------|-------|
| T-052 | Client auth: Clerk client role, /client/* protection | DeepSeek V3 |
| T-053 | Client dashboard: project status, invoices, messages | MiniMax M3 |

**Acceptance Criteria**:
- Clients can log in and access /client/* only
- Dashboard shows assigned projects with status
- Invoice listing displays amounts and payment status
- Message thread allows client-admin communication

**Blockers**: Sprint 1 (T-007 Clerk setup), Sprint 8 (admin can create clients)

---

## Sprint 10 — Testing (T-054 to T-056)

**Duration**: Day 24–26

**Goals**:
- Write unit tests for server actions, Zod schemas, utilities
- Write E2E tests for core user flows
- Run performance audit and fix issues

**Tasks**:

| ID | Task | Model |
|----|------|-------|
| T-054 | Unit tests: Vitest — server actions, Zod schemas | DeepSeek V3 |
| T-055 | E2E tests: Playwright — complaint flow, admin flow | DeepSeek V3 |
| T-056 | Performance audit: Lighthouse 95+ fix | DeepSeek V3 |

**Acceptance Criteria**:
- Unit tests cover all server actions and Zod schemas
- E2E tests pass for complaint submission and admin flows
- Lighthouse score 95+ on all main pages

**Blockers**: Sprint 3–9 (all feature implementation complete)

---

## Sprint 11 — DevOps (T-057 to T-058)

**Duration**: Day 26–27

**Goals**:
- Setup Docker for local development
- Setup GitHub Actions CI/CD pipeline
- Document all environment variables

**Tasks**:

| ID | Task | Model |
|----|------|-------|
| T-057 | Docker: Dockerfile + docker-compose.yml | DeepSeek V3 |
| T-058 | GitHub Actions CI/CD: lint → test → build → deploy | DeepSeek V3 |

**Acceptance Criteria**:
- `docker compose up` starts full stack locally
- GitHub Actions runs lint, type-check, test, build on PR
- Vercel auto-deploys on merge to main
- `.env.example` documents all required variables

**Blockers**: Sprint 1 (T-001 package.json), Sprint 10 (tests pass)

---

## Dependency Graph

```
Sprint 1 (Foundation)
    ↓
Sprint 2 (Layout)
    ↓
Sprint 3 (Portfolio M-01) ─────────────────────────┐
    ↓                                                │
Sprint 4 (Agency M-02) ─────┐                        │
    ↓                        │                        │
Sprint 5 (Complaint M-03) ───┤                        │
    ↓                        │                        │
Sprint 6 (Media M-04 + Research M-05) ────────────────┤
    ↓                                                   │
Sprint 7 (ExpertMind AI M-06)                           │
    ↓                                                   │
Sprint 8 (Admin M-07) ──────────────────────────────────┤
    ↓                                                   │
Sprint 9 (Client Portal M-08) ──────────────────────────┤
    ↓                                                   │
Sprint 10 (Testing) ←───────────────────────────────────┘
    ↓
Sprint 11 (DevOps)
```

All sprints except Sprint 1 depend on the previous sprint. Sprints 4–9 can
proceed in parallel once Sprint 3 is complete if multiple developers are
available, as they work on independent modules.
