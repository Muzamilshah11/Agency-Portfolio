# Task Breakdown: ExpertMind OS — Agency & Portfolio Platform

**Branch**: `001-expertmind-os-platform`
**Total Tasks**: 58
**Sprints**: 11

---

## PHASE 0 — PROJECT SETUP

| ID | Module | Title | Description | Model | Dependencies | Complexity | Status |
|----|--------|-------|-------------|-------|-------------|------------|--------|
| T-001 | Setup | Initialize Next.js 15 project | `pnpm create next-app@latest` with --typescript --tailwind --app --eslint | DeepSeek V3 | — | S | PENDING |
| T-002 | Setup | Install dependencies | Shadcn UI, Framer Motion, Prisma, Zod, Zustand, React Hook Form, Clerk, Lucide Icons, next-themes | DeepSeek V3 | T-001 | S | PENDING |
| T-003 | Setup | Configure TypeScript strict mode | tsconfig.json: strict true, noUnusedLocals, noUnusedParameters, noImplicitAny | DeepSeek V3 | T-001 | S | PENDING |
| T-004 | Setup | Configure Tailwind CSS v4 | globals.css: Urdu fonts import (@font-face), RTL utilities, dark/light CSS variables | MiniMax M3 | T-002 | M | PENDING |
| T-005 | Setup | Configure next.config.ts | Security headers (CSP, HSTS, X-Frame-Options), image domains (img.clerk.com, etc.), redirects | DeepSeek V3 | T-001 | S | PENDING |
| T-006 | Setup | Setup Neon DB + Prisma | .env DATABASE_URL, prisma/schema.prisma from architecture.md, `npx prisma generate + migrate dev` | DeepSeek V3 | T-002 | M | PENDING |
| T-007 | Setup | Setup Clerk Auth | ClerkProvider in layout.tsx, middleware.ts route protection, webhook handler for user sync | DeepSeek V3 | T-002 | M | PENDING |

## PHASE 1 — FOUNDATION & LAYOUT

| ID | Module | Title | Description | Model | Dependencies | Complexity | Status |
|----|--------|-------|-------------|-------|-------------|------------|--------|
| T-008 | Foundation | Root layout.tsx | Font loading (Jameel Noori Nastaliq, Noto Nastaliq Urdu), ThemeProvider, ClerkProvider, chatbot widget injection on public pages only | MiniMax M3 | T-004 | L | PENDING |
| T-009 | Foundation | Navbar component | Scroll-responsive sticky, dark/light toggle, mobile hamburger menu, Framer Motion entrance, Urdu/English toggle | MiniMax M3 | T-008 | M | PENDING |
| T-010 | Foundation | Footer component | Links, social icons (LinkedIn, GitHub), copyright, Urdu tagline | MiniMax M3 | T-008 | S | PENDING |
| T-011 | Foundation | Admin layout | `/admin/*` layout: English only, LTR, sidebar navigation, no Urdu fonts, no chatbot widget | MiniMax M3 | T-008 | M | PENDING |
| T-012 | Foundation | Theme system | next-themes integration, CSS variables for dark/light, glassmorphism utility classes, system-aware default | MiniMax M3 | T-004 | M | PENDING |

## PHASE 2 — MODULE M-01: DYNAMIC PORTFOLIO

| ID | Module | Title | Description | Model | Dependencies | Complexity | Status |
|----|--------|-------|-------------|-------|-------------|------------|--------|
| T-013 | M-01 | Homepage | Bento Grid hero section, Framer Motion animations, owner data injected (Muzamil Shah), skills/roles/CTA | MiniMax M3 | T-008, T-009 | M | PENDING |
| T-014 | M-01 | About page | Timeline component (experience + education), languages section, hobbies section, Urdu RTL | MiniMax M3 | T-008 | M | PENDING |
| T-015 | M-01 | Resume page | Full CV display with all sections, PDF download button UI | MiniMax M3 | T-008 | M | PENDING |
| T-016 | M-01 | Resume PDF action | Server action with @react-pdf/renderer or PDF-lib for server-side PDF generation + download | DeepSeek V3 | T-015 | M | PENDING |
| T-017 | M-01 | Projects page | Project cards grid, filter by tech stack, Framer Motion card animations, featured projects | MiniMax M3 | T-008 | M | PENDING |
| T-018 | M-01 | Research page | Research papers listing, download button, citation display (APA/IEEE) | MiniMax M3 | T-008 | S | PENDING |
| T-019 | M-01 | Services page | Bento grid service cards, AI agency showcase, CTA to contact/lead form | MiniMax M3 | T-008 | M | PENDING |
| T-020 | M-01 | Contact page | Contact form (React Hook Form + Zod), map embed (Charsadda/Peshawar), social links | MiniMax M3 | T-008 | M | PENDING |
| T-021 | M-01 | Contact form action | Server action: save ContactMessage to DB, email notification to owner | DeepSeek V3 | T-020 | S | PENDING |
| T-022 | M-01 | SEO setup | metadata exports on every page, Open Graph images, JSON-LD structured data, sitemap.ts, robots.ts | DeepSeek V3 | T-008 | M | PENDING |

## PHASE 3 — MODULE M-02: AI AGENCY

| ID | Module | Title | Description | Model | Dependencies | Complexity | Status |
|----|--------|-------|-------------|-------|-------------|------------|--------|
| T-023 | M-02 | Services data layer | Prisma services table seed, Route Handler GET /api/services | DeepSeek V3 | T-006 | S | PENDING |
| T-024 | M-02 | Lead capture form UI | React Hook Form + Zod schema, fields: name, email, phone, company, service interest, message | MiniMax M3 | T-008 | M | PENDING |
| T-025 | M-02 | Lead server action | Server action: createLead, save to DB, email notification hook to owner | DeepSeek V3 | T-024 | M | PENDING |
| T-026 | M-02 | Proposal generator | Server action: Gemini API integration, input client requirements → structured proposal output | DeepSeek V3 | T-025 | L | PENDING |
| T-027 | M-02 | Quotation PDF | Server action: @react-pdf/renderer, generate quotation PDF with branding, store/return URL | DeepSeek V3 | T-025 | M | PENDING |

## PHASE 4 — MODULE M-03: COMPLAINT CELL

| ID | Module | Title | Description | Model | Dependencies | Complexity | Status |
|----|--------|-------|-------------|-------|-------------|------------|--------|
| T-028 | M-03 | Complaint form UI | React Hook Form + Zod, fields: name, email, phone (optional), department select, description textarea | MiniMax M3 | T-008 | M | PENDING |
| T-029 | M-03 | Ticket server actions | Prisma: tickets + ticket_updates + departments. Server actions: createTicket (nanoid TKT-XXXX), updateTicketStatus, assignDepartment | DeepSeek V3 | T-006 | M | PENDING |
| T-030 | M-03 | Real-time tracking | Supabase Realtime channel subscription, client component for live status updates without page refresh | DeepSeek V3 | T-029 | L | PENDING |
| T-031 | M-03 | Status timeline UI | Visual timeline component with animated steps, status badges, Framer Motion transitions | MiniMax M3 | T-030 | M | PENDING |
| T-032 | M-03 | Escalation + notifications | Escalation rule logic (auto-escalate unassigned tickets >24h), Twilio-ready SMS interface, WhatsApp hook | DeepSeek V3 | T-029 | L | PENDING |

## PHASE 5 — MODULE M-04: MEDIA HUB

| ID | Module | Title | Description | Model | Dependencies | Complexity | Status |
|----|--------|-------|-------------|-------|-------------|------------|--------|
| T-033 | M-04 | Posts data layer | Prisma: posts, categories, tags, post_tags. Server actions: CRUD, full-text search with PostgreSQL | DeepSeek V3 | T-006 | M | PENDING |
| T-034 | M-04 | Blog listing UI | Paginated grid, category/tag filter chips, search bar, reading time badge, featured image | MiniMax M3 | T-033 | M | PENDING |
| T-035 | M-04 | Blog post page | MDX rendering (next-mdx-remote), estimated reading time, social share buttons (LinkedIn, Twitter, WhatsApp) | MiniMax M3 | T-033 | M | PENDING |

## PHASE 6 — MODULE M-05: RESEARCH REPOSITORY

| ID | Module | Title | Description | Model | Dependencies | Complexity | Status |
|----|--------|-------|-------------|-------|-------------|------------|--------|
| T-036 | M-05 | Research papers data layer | Prisma: research_papers table. PDF upload (Vercel Blob / Supabase Storage). Download tracking server action | DeepSeek V3 | T-006 | M | PENDING |
| T-037 | M-05 | Research listing UI | Cards with title, authors, year, journal, DOI button. APA/IEEE citation display. Download counter | MiniMax M3 | T-036 | M | PENDING |

## PHASE 7 — MODULE M-06: EXPERTMIND AI

| ID | Module | Title | Description | Model | Dependencies | Complexity | Status |
|----|--------|-------|-------------|-------|-------------|------------|--------|
| T-038 | M-06 | Gemini API service | `lib/gemini.ts`: chat, vision (image analysis), document analysis functions. Urdu-only system prompt enforcement | DeepSeek V3 | T-002 | L | PENDING |
| T-039 | M-06 | LangGraph agent | Agent state machine definition, tool nodes (web search, RAG query, document reader, calculator), graph compilation | DeepSeek V3 | T-038 | XL | PENDING |
| T-040 | M-06 | RAG pipeline | pgvector extension on Neon DB, embedding generation (Gemini embeddings), similarity search function, knowledge ingestion | DeepSeek V3 | T-006, T-038 | L | PENDING |
| T-041 | M-06 | ExpertMind chat UI | `/expertmind` route, chat interface with message history, voice input (Web Speech API), image upload, document upload | MiniMax M3 | T-038 | L | PENDING |
| T-042 | M-06 | Floating widget | Fixed position bottom-right, open/close toggle (Framer Motion), injected in root layout, conditional render (not on /admin/*) | MiniMax M3 | T-041 | M | PENDING |

## PHASE 8 — MODULE M-07: ADMIN DASHBOARD

| ID | Module | Title | Description | Model | Dependencies | Complexity | Status |
|----|--------|-------|-------------|-------|-------------|------------|--------|
| T-043 | M-07 | Admin RBAC middleware | Clerk session check + custom role verification, protect all /admin/* routes, role-based redirect (non-admin → 404) | DeepSeek V3 | T-007 | M | PENDING |
| T-044 | M-07 | Admin dashboard UI | Analytics overview cards (total tickets, open tickets, new leads, total users), Chart.js charts (tickets by status, leads by month) | MiniMax M3 | T-011, T-043 | M | PENDING |
| T-045 | M-07 | User management UI | Data table with search/sort/pagination, role select dropdown, create/edit modal | MiniMax M3 | T-011 | M | PENDING |
| T-046 | M-07 | User management actions | Server actions: createUser, updateUser, deactivateUser, assignRole. Audit log entries for each | DeepSeek V3 | T-045 | M | PENDING |
| T-047 | M-07 | Ticket management UI | Filter table (by status, department, priority), assignee dropdown, status change buttons, escalation trigger | MiniMax M3 | T-011 | L | PENDING |
| T-048 | M-07 | Ticket management actions | Server actions: updateTicketStatus, assignDepartment, addUpdate. Notification triggers | DeepSeek V3 | T-047 | M | PENDING |
| T-049 | M-07 | CMS UI | Posts/Projects/Services editor with rich text (Tiptap), status toggle (draft/published), image upload | MiniMax M3 | T-011 | L | PENDING |
| T-050 | M-07 | CMS server actions | CRUD server actions for posts, projects, services. Image upload handling | DeepSeek V3 | T-049 | M | PENDING |
| T-051 | M-07 | Audit log viewer | Paginated log table, filter by action type + user, timestamp sortable | MiniMax M3 | T-011 | S | PENDING |

## PHASE 9 — MODULE M-08: CLIENT PORTAL

| ID | Module | Title | Description | Model | Dependencies | Complexity | Status |
|----|--------|-------|-------------|-------|-------------|------------|--------|
| T-052 | M-08 | Client auth setup | Clerk client role configuration, `/client/*` route protection in middleware, client profile creation on first login | DeepSeek V3 | T-007 | M | PENDING |
| T-053 | M-08 | Client dashboard UI | Project status cards, invoice listing with payment status, message thread component (chat with admin) | MiniMax M3 | T-052 | L | PENDING |

## PHASE 10 — TESTING & OPTIMIZATION

| ID | Module | Title | Description | Model | Dependencies | Complexity | Status |
|----|--------|-------|-------------|-------|-------------|------------|--------|
| T-054 | Testing | Unit tests | Vitest: server action tests, Zod schema validation tests, utility function tests | DeepSeek V3 | T-025, T-029, T-033 | M | PENDING |
| T-055 | Testing | E2E tests | Playwright: complaint submission → status tracking flow, admin ticket management flow, lead capture → proposal flow | DeepSeek V3 | T-054 | L | PENDING |
| T-056 | Testing | Performance audit | Lighthouse run on all main pages (/, /resume, /services, /admin, /expertmind), fix any score below 95 | DeepSeek V3 | T-013–T-053 | M | PENDING |

## PHASE 11 — DEVOPS

| ID | Module | Title | Description | Model | Dependencies | Complexity | Status |
|----|--------|-------|-------------|-------|-------------|------------|--------|
| T-057 | DevOps | Docker setup | `Dockerfile` (Node 20 + pnpm), `docker-compose.yml` (app + postgres), `.dockerignore` | DeepSeek V3 | T-001 | S | PENDING |
| T-058 | DevOps | GitHub Actions CI/CD | Workflow: lint → type-check → test → build → deploy to Vercel (preview + production) | DeepSeek V3 | T-057 | M | PENDING |
