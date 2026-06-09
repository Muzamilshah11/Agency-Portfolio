# Architecture: ExpertMind OS — Agency & Portfolio Platform

**Feature Branch**: `001-expertmind-os-platform`
**Created**: 2026-06-05
**Status**: Draft

---

## System Architecture

Single Next.js 15 application using App Router with clear module separation. The architecture follows a layered pattern:

- **Presentation Layer**: React Server Components + Client Components
- **Application Layer**: Server Actions (mutations) + Route Handlers (REST APIs)
- **Data Layer**: Prisma ORM → Neon DB (PostgreSQL)
- **AI Layer**: Gemini API + LangGraph + CrewAI + AutoGen
- **Realtime Layer**: Supabase Realtime / Pusher for live updates

### Folder Tree

```
expertmind-os/
├── prisma/
│   ├── schema.prisma
│   ├── migrations/
│   └── seed.ts
├── src/
│   ├── app/                         # Next.js App Router pages
│   │   ├── layout.tsx               # Root layout (fonts, chatbot widget)
│   │   ├── page.tsx                 # Home page (/)
│   │   ├── about/page.tsx
│   │   ├── resume/page.tsx
│   │   ├── projects/page.tsx
│   │   ├── research/page.tsx
│   │   ├── services/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── expertmind/page.tsx      # Full AI chat page
│   │   ├── complaints/
│   │   │   ├── page.tsx             # Complaint submission
│   │   │   └── [ticketId]/page.tsx  # Ticket status tracking
│   │   ├── media/
│   │   │   ├── page.tsx             # Media hub listing
│   │   │   └── [slug]/page.tsx      # Individual article
│   │   ├── admin/
│   │   │   ├── layout.tsx           # Admin layout (English only, no widget)
│   │   │   ├── page.tsx             # Admin dashboard
│   │   │   ├── users/page.tsx
│   │   │   ├── tickets/page.tsx
│   │   │   ├── tickets/[id]/page.tsx
│   │   │   ├── cms/
│   │   │   │   ├── posts/page.tsx
│   │   │   │   ├── projects/page.tsx
│   │   │   │   └── services/page.tsx
│   │   │   ├── analytics/page.tsx
│   │   │   ├── audit-log/page.tsx
│   │   │   └── settings/page.tsx
│   │   ├── portal/
│   │   │   ├── layout.tsx           # Client portal layout
│   │   │   ├── page.tsx             # Client dashboard
│   │   │   ├── projects/page.tsx
│   │   │   ├── invoices/page.tsx
│   │   │   └── messages/page.tsx
│   │   └── api/                     # Route Handlers
│   │       ├── leads/route.ts
│   │       ├── tickets/route.ts
│   │       ├── tickets/[id]/route.ts
│   │       ├── proposals/route.ts
│   │       ├── contact/route.ts
│   │       ├── research/download/[id]/route.ts
│   │       ├── chatbot/route.ts
│   │       └── webhooks/
│   │           ├── clerk/route.ts
│   │           └── payments/route.ts
│   ├── components/
│   │   ├── ui/                      # Shadcn UI components
│   │   ├── layout/
│   │   │   ├── navbar.tsx
│   │   │   ├── footer.tsx
│   │   │   └── sidebar.tsx
│   │   ├── portfolio/
│   │   │   ├── hero-section.tsx
│   │   │   ├── project-card.tsx
│   │   │   ├── resume-section.tsx
│   │   │   ├── services-grid.tsx
│   │   │   └── contact-form.tsx
│   │   ├── chatbot/
│   │   │   ├── widget.tsx           # Floating widget
│   │   │   ├── full-page.tsx        # /expertmind page
│   │   │   ├── chat-input.tsx
│   │   │   ├── chat-message.tsx
│   │   │   ├── voice-input.tsx
│   │   │   └── file-upload.tsx
│   │   ├── tickets/
│   │   │   ├── status-badge.tsx
│   │   │   ├── timeline.tsx
│   │   │   └── ticket-form.tsx
│   │   ├── admin/
│   │   │   ├── data-table.tsx
│   │   │   ├── analytics-chart.tsx
│   │   │   └── audit-log-table.tsx
│   │   └── shared/
│   │       ├── seo-head.tsx
│   │       ├── loading-skeleton.tsx
│   │       └── error-boundary.tsx
│   ├── lib/
│   │   ├── prisma.ts                # Prisma client singleton
│   │   ├── utils.ts                 # Utility functions
│   │   ├── constants.ts
│   │   ├── validations/             # Zod schemas
│   │   │   ├── lead.ts
│   │   │   ├── ticket.ts
│   │   │   ├── contact.ts
│   │   │   ├── post.ts
│   │   │   └── user.ts
│   │   ├── email.ts
│   │   ├── pdf.ts                   # Resume PDF generation
│   │   └── citations.ts             # APA/IEEE citation generation
│   ├── server/
│   │   ├── actions/                 # Server Actions
│   │   │   ├── leads.ts
│   │   │   ├── tickets.ts
│   │   │   ├── posts.ts
│   │   │   ├── projects.ts
│   │   │   ├── services.ts
│   │   │   ├── users.ts
│   │   │   ├── research.ts
│   │   │   ├── contact.ts
│   │   │   └── profile.ts
│   │   ├── services/                # Business logic
│   │   │   ├── auth-service.ts
│   │   │   ├── ticket-service.ts
│   │   │   ├── lead-service.ts
│   │   │   ├── proposal-service.ts
│   │   │   ├── notification-service.ts
│   │   │   ├── audit-service.ts
│   │   │   └── chatbot-service.ts
│   │   └── ai/
│   │       ├── gemini-client.ts     # Gemini API client
│   │       ├── langgraph-agent.ts   # LangGraph state machine
│   │       ├── crewai-orchestrator.ts
│   │       ├── rag-pipeline.ts      # pgvector RAG
│   │       └── proposal-generator.ts
│   ├── types/
│   │   └── index.ts
│   └── middleware.ts                 # Clerk auth + RBAC
├── public/
│   ├── fonts/                       # Urdu font files
│   ├── images/
│   └── resumes/
├── .env.local
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── docker-compose.yml
```

### Server vs Client Component Boundaries

| Layer | Component Type | Examples |
|-------|---------------|----------|
| Data fetching | Server Component | Page layouts, data lists, SEO metadata |
| Interactive UI | Client Component | Forms, chatbot, real-time updates, charts |
| Shared state | Client Component | Navbar (scroll state), theme toggle |
| Static content | Server Component | About, resume, services pages |
| Admin features | Client Component | Data tables, analytics charts, CMS editors |

---

## Data Flow

### Standard Data Flow

```
User → Next.js Edge → Server Action / Route Handler → Prisma → Neon DB
                                                          ↓
                                                     Response JSON
                                                          ↓
                                                     Server Component
                                                          ↓
                                                     Client Component (revalidation)
```

### Real-Time Flow (Tickets)

```
User → Complaint Form → Server Action → Prisma → Neon DB
                                                     ↓
                                              Supabase Realtime / Pusher
                                                     ↓
                                              Client subscribes to channel
                                                     ↓
                                              UI updates without refresh
```

### AI Flow

```
User Input → Gemini API → LangGraph Agent State Machine
                              ↓
                    ┌─────────┼─────────┐
                    ↓         ↓         ↓
              CrewAI    AutoGen    RAG Query
              Agents    Agents     (pgvector)
                    ↓         ↓         ↓
              └──────────┬──────────┘
                         ↓
                   Response (Urdu Nastaliq)
```

---

## Database Architecture

### Prisma Schema

```prisma
// prisma/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// ── Auth & Users ──────────────────────────────────────

model User {
  id            String   @id @default(cuid())
  clerkId       String   @unique
  email         String   @unique
  firstName     String?
  lastName      String?
  avatarUrl     String?
  roleId        String
  role          Role     @relation(fields: [roleId], references: [id])
  isActive      Boolean  @default(true)
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt

  assignedTickets Ticket[] @relation("AssignedAgent")
  ticketUpdates   TicketUpdate[]
  auditLogs       AuditLog[]
  notifications   Notification[]
  messages        PortalMessage[]
  posts           Post[]
  projects        Project[]
  services        Service[]
}

model Role {
  id          String       @id @default(cuid())
  name        String       @unique // SUPER_ADMIN, ADMIN, CLIENT
  description String?
  users       User[]
  permissions RolePermission[]
  createdAt   DateTime     @default(now())
}

model Permission {
  id          String       @id @default(cuid())
  name        String       @unique
  description String?
  roles       RolePermission[]
}

model RolePermission {
  roleId       String
  permissionId String
  role         Role       @relation(fields: [roleId], references: [id])
  permission   Permission @relation(fields: [permissionId], references: [id])

  @@id([roleId, permissionId])
}

// ── Profile ────────────────────────────────────────────

model Profile {
  id          String  @id @default(cuid())
  userId      String  @unique
  user        User    @relation(fields: [userId], references: [id])
  bio         String?
  phone       String?
  location    String?
  linkedInUrl String?
  githubUrl   String?
  websiteUrl  String?
  competencies String[] // Core competencies list
  languages   Json?    // { "Pashto": "Native", "Urdu": "C2", ... }
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

// ── Education & Experience (for resume) ────────────────

model Education {
  id          String   @id @default(cuid())
  profileId   String
  profile     Profile  @relation(fields: [profileId], references: [id])
  degree      String
  institution String
  field       String?
  startYear   Int
  endYear     Int?
  isCurrent   Boolean  @default(false)
  createdAt   DateTime @default(now())
}

model Experience {
  id          String   @id @default(cuid())
  profileId   String
  profile     Profile  @relation(fields: [profileId], references: [id])
  title       String
  company     String
  location    String?
  startDate   DateTime
  endDate     DateTime?
  isCurrent   Boolean  @default(false)
  description String?
  highlights  String[]
  createdAt   DateTime @default(now())
}

// ── Tickets (Complaint Cell) ───────────────────────────

enum TicketStatus {
  OPEN
  ASSIGNED
  IN_PROGRESS
  RESOLVED
  CLOSED
  REJECTED
}

enum TicketPriority {
  LOW
  MEDIUM
  HIGH
  URGENT
}

model Ticket {
  id           String        @id @default(cuid())
  ticketId     String        @unique // Human-readable ID: TKT-XXXX
  title        String
  description  String
  status       TicketStatus  @default(OPEN)
  priority     TicketPriority @default(MEDIUM)
  departmentId String
  department   Department    @relation(fields: [departmentId], references: [id])
  assignedToId String?
  assignedTo   User?         @relation("AssignedAgent", fields: [assignedToId], references: [id])
  submitterName  String
  submitterEmail String
  submitterPhone String?
  createdAt    DateTime      @default(now())
  updatedAt    DateTime      @updatedAt

  updates      TicketUpdate[]
  notifications Notification[]
}

model TicketUpdate {
  id        String       @id @default(cuid())
  ticketId  String
  ticket    Ticket       @relation(fields: [ticketId], references: [id])
  userId    String
  user      User         @relation(fields: [userId], references: [id])
  fromStatus TicketStatus?
  toStatus  TicketStatus?
  comment   String?
  createdAt DateTime     @default(now())
}

model Department {
  id          String   @id @default(cuid())
  name        String   @unique
  description String?
  tickets     Ticket[]
  createdAt   DateTime @default(now())
}

// ── Content (Media Hub) ───────────────────────────────

enum PostStatus {
  DRAFT
  PUBLISHED
  ARCHIVED
}

model Post {
  id          String     @id @default(cuid())
  title       String
  slug        String     @unique
  excerpt     String?
  content     String     // MDX content
  status      PostStatus @default(DRAFT)
  featuredImage String?
  readingTime Int?       // Minutes
  authorId    String
  author      User       @relation(fields: [authorId], references: [id])
  publishedAt DateTime?
  createdAt   DateTime   @default(now())
  updatedAt   DateTime   @updatedAt

  categories  PostCategory[]
  tags        PostTag[]
}

model Category {
  id          String        @id @default(cuid())
  name        String        @unique
  slug        String        @unique
  description String?
  posts       PostCategory[]
}

model Tag {
  id    String     @id @default(cuid())
  name  String     @unique
  slug  String     @unique
  posts PostTag[]
}

model PostCategory {
  postId     String
  categoryId String
  post       Post     @relation(fields: [postId], references: [id])
  category   Category @relation(fields: [categoryId], references: [id])

  @@id([postId, categoryId])
}

model PostTag {
  postId String
  tagId  String
  post   Post @relation(fields: [postId], references: [id])
  tag    Tag  @relation(fields: [tagId], references: [id])

  @@id([postId, tagId])
}

// ── Research Papers ────────────────────────────────────

model ResearchPaper {
  id          String   @id @default(cuid())
  title       String
  abstract    String?
  authors     String[]
  journal     String?
  year        Int
  doi         String?
  url         String?
  fileUrl     String?
  isFeatured  Boolean  @default(false)
  downloadCount Int    @default(0)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

// ── Projects (Portfolio) ──────────────────────────────

model Project {
  id          String   @id @default(cuid())
  title       String
  slug        String   @unique
  description String?
  content     String?
  technologies String[]
  liveUrl     String?
  githubUrl   String?
  imageUrl    String?
  featured    Boolean  @default(false)
  order       Int      @default(0)
  authorId    String
  author      User     @relation(fields: [authorId], references: [id])
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

// ── Services (Agency) ──────────────────────────────────

model Service {
  id          String   @id @default(cuid())
  title       String
  slug        String   @unique
  description String?
  icon        String?
  order       Int      @default(0)
  authorId    String
  author      User     @relation(fields: [authorId], references: [id])
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

// ── Leads & Contact ────────────────────────────────────

model Lead {
  id            String   @id @default(cuid())
  name          String
  email         String
  phone         String?
  company       String?
  serviceInterest String?
  message       String?
  proposal      String?  // AI-generated proposal content
  proposalPdfUrl String?
  status        String   @default("NEW") // NEW, CONTACTED, QUALIFIED, CONVERTED, LOST
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
}

model ContactMessage {
  id      String   @id @default(cuid())
  name    String
  email   String
  subject String?
  message String
  read    Boolean  @default(false)
  createdAt DateTime @default(now())
}

// ── Client Portal ─────────────────────────────────────

model Client {
  id        String   @id @default(cuid())
  userId    String   @unique
  user      User     @relation(fields: [userId], references: [id])
  company   String?
  phone     String?
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  invoices  Invoice[]
  projects  ClientProject[]
  messages  PortalMessage[]
}

model ClientProject {
  id        String   @id @default(cuid())
  clientId  String
  client    Client   @relation(fields: [clientId], references: [id])
  name      String
  status    String   // PLANNING, IN_PROGRESS, REVIEW, COMPLETED
  deadline  DateTime?
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model Invoice {
  id          String   @id @default(cuid())
  clientId    String
  client      Client   @relation(fields: [clientId], references: [id])
  invoiceNumber String @unique
  amount      Decimal  @db.Decimal(10, 2)
  status      String   // PENDING, PAID, OVERDUE, CANCELLED
  dueDate     DateTime?
  paidAt      DateTime?
  fileUrl     String?
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

model PortalMessage {
  id        String   @id @default(cuid())
  clientId  String
  client    Client   @relation(fields: [clientId], references: [id])
  userId    String
  user      User     @relation(fields: [userId], references: [id])
  content   String
  read      Boolean  @default(false)
  createdAt DateTime @default(now())
}

// ── Notifications ─────────────────────────────────────

model Notification {
  id        String   @id @default(cuid())
  userId    String
  user      User     @relation(fields: [userId], references: [id])
  type      String   // TICKET_UPDATE, LEAD_NEW, MESSAGE, SYSTEM
  title     String
  message   String?
  data      Json?
  read      Boolean  @default(false)
  createdAt DateTime @default(now())
}

// ── Audit Log ──────────────────────────────────────────

model AuditLog {
  id        String   @id @default(cuid())
  userId    String
  user      User     @relation(fields: [userId], references: [id])
  action    String   // CREATE, UPDATE, DELETE, LOGIN, ASSIGN
  resource  String   // User, Ticket, Post, Lead, etc.
  resourceId String?
  details   Json?    // { before: {...}, after: {...} }
  ipAddress String?
  createdAt DateTime @default(now())
}
```

### Mermaid ERD

```mermaid
erDiagram
    User ||--o{ Profile : has
    Profile ||--o{ Education : includes
    Profile ||--o{ Experience : includes
    User ||--o{ Post : authors
    User ||--o{ Project : manages
    User ||--o{ Service : offers
    User ||--o{ Ticket : "assigned to"
    User ||--o{ AuditLog : performs
    User ||--o{ Notification : receives
    User ||--o{ PortalMessage : sends
    User }o--|| Role : has
    Role ||--o{ RolePermission : grants
    Permission ||--o{ RolePermission : assigned
    
    Ticket ||--o{ TicketUpdate : tracks
    Ticket }o--|| Department : belongs
    Department ||--o{ Ticket : contains
    
    Post ||--o{ PostCategory : categorized
    Category ||--o{ PostCategory : categorizes
    Post ||--o{ PostTag : tagged
    Tag ||--o{ PostTag : tags
    
    Client ||--o{ Invoice : has
    Client ||--o{ ClientProject : owns
    Client ||--o{ PortalMessage : sends
    Client }o--|| User : is
    
    Lead ||--o{ Lead : generates
```

---

## API Architecture

### Route Handlers

| Method | Path | Auth | Role | Description |
|--------|------|------|------|-------------|
| GET | `/api/leads` | Required | ADMIN, SUPER_ADMIN | List all leads |
| POST | `/api/leads` | Public | — | Submit new lead |
| GET | `/api/tickets` | Required | ADMIN, SUPER_ADMIN | List all tickets |
| POST | `/api/tickets` | Public | — | Submit new ticket |
| GET | `/api/tickets/[id]` | Public | — | Get ticket by ID |
| PATCH | `/api/tickets/[id]` | Required | ADMIN, SUPER_ADMIN | Update ticket status |
| POST | `/api/proposals` | Public | — | Generate AI proposal |
| POST | `/api/contact` | Public | — | Submit contact form |
| GET | `/api/research/download/[id]` | Public | — | Download research paper PDF |
| POST | `/api/chatbot` | Public | — | Send message to chatbot |
| POST | `/api/chatbot/voice` | Public | — | Process voice input |
| POST | `/api/chatbot/upload` | Public | — | Upload file for analysis |
| POST | `/api/webhooks/clerk` | Public | — | Clerk webhook (user events) |

### Server Actions

| Action | Auth | Role | Description |
|--------|------|------|-------------|
| `createUser` | Required | SUPER_ADMIN | Create new user |
| `updateUser` | Required | SUPER_ADMIN | Update user details |
| `deleteUser` | Required | SUPER_ADMIN | Deactivate user |
| `assignRole` | Required | SUPER_ADMIN | Assign role to user |
| `createTicket` | Public | — | Submit complaint ticket |
| `updateTicketStatus` | Required | ADMIN, SUPER_ADMIN | Change ticket status |
| `assignTicket` | Required | ADMIN, SUPER_ADMIN | Assign ticket to agent |
| `createPost` | Required | ADMIN, SUPER_ADMIN | Create blog post |
| `updatePost` | Required | ADMIN, SUPER_ADMIN | Update blog post |
| `deletePost` | Required | ADMIN, SUPER_ADMIN | Delete blog post |
| `createProject` | Required | ADMIN, SUPER_ADMIN | Create portfolio project |
| `createService` | Required | ADMIN, SUPER_ADMIN | Create service listing |
| `updateProfile` | Required | ADMIN, SUPER_ADMIN | Update owner profile |
| `sendMessage` | Required | CLIENT, ADMIN | Send portal message |
| `generateProposal` | Public | — | Generate AI proposal for lead |

---

## Auth Architecture

### Authentication (Clerk)
- Clerk handles: sign-up, sign-in, session management, social logins
- Webhook (`/api/webhooks/clerk`) syncs user events to local database
- `clerkId` on User model links Clerk identity to application data

### Authorization (RBAC)
- Custom RBAC via `Role` and `Permission` tables
- `middleware.ts` protects routes based on role:
  - `/admin/*` → SUPER_ADMIN, ADMIN only
  - `/portal/*` → CLIENT only
  - Public routes → no auth required

### middleware.ts Strategy
```
matcher:
  - /admin/:path*    → check role in [SUPER_ADMIN, ADMIN]
  - /portal/:path*   → check role = CLIENT
  - /api/admin/:path* → verify session + role
  - /api/webhooks/:path* → skip (public webhooks)
```

---

## AI Architecture

### Components

| Component | Technology | Purpose |
|-----------|-----------|---------|
| Primary LLM | Gemini API | Chatbot responses, proposal generation |
| Agent Framework | LangGraph | Chatbot state machine, multi-step reasoning |
| Delegation | CrewAI | Multi-agent task orchestration |
| Automation | AutoGen | Autonomous agent workflows |
| RAG | pgvector on Neon DB | Knowledge retrieval for chatbot |

### Chatbot Flow
```
User Input (Text/Voice/Image/Document)
    ↓
Gemini API (input processing, intent detection)
    ↓
LangGraph (state machine, conversation routing)
    ↓
┌─────────────────────────────────────────────┐
│  CrewAI Agent Pool                          │
│  ├── Urdu Language Agent (translation/check)│
│  ├── Knowledge Agent (RAG query)            │
│  └── Response Agent (format output)         │
└─────────────────────────────────────────────┘
    ↓
Response Generation (pure Urdu Nastaliq)
    ↓
User receives response
```

### Proposal Generator Flow
```
Lead Submission
    ↓
Gemini API → Analyze lead requirements
    ↓
LangGraph → Structure proposal sections
    ↓
Generate proposal content (English, technical)
    ↓
PDF generation with company branding
    ↓
Store proposal URL on Lead record
```

### RAG Pipeline
```
User Query → Embedding (Gemini embedding model)
    ↓
pgvector similarity search on Neon DB
    ↓
Retrieve top-K relevant chunks
    ↓
Gemini API + context → Generate answer
    ↓
Urdu language enforcement → Output
```

---

## Deployment Architecture

### Production Stack

```
[Vercel Edge Network]
    ↓
[Next.js 15 App (Serverless Functions)]
    ↓
[Neon DB (Serverless PostgreSQL + pgvector)]
    ↓
[Gemini API (external)]
```

### CI/CD Pipeline (GitHub Actions)

```
Push to main/feature branch
    ↓
GitHub Actions
    ├── Lint (ESLint, Prettier)
    ├── Type Check (tsc --noEmit)
    ├── Build (next build)
    └── Deploy (Vercel)
        ├── Preview (feature branches)
        └── Production (main branch)
```

### Local Development

```yaml
# docker-compose.yml
services:
  db:
    image: postgres:16
    environment:
      POSTGRES_DB: expertmind_os
      POSTGRES_USER: dev
      POSTGRES_PASSWORD: dev
    ports:
      - "5432:5432"
    volumes:
      - pgdata:/var/lib/postgresql/data

volumes:
  pgdata:
```

### Environment Variables

```
# .env.local
DATABASE_URL=postgresql://...
CLERK_SECRET_KEY=sk_test_...
CLERK_PUBLISHABLE_KEY=pk_test_...
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
GEMINI_API_KEY=...
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

---

## Performance & Caching Strategy

- **Static Pages**: Portfolio pages (/, /about, /resume, /services) → Static Generation (ISR)
- **Dynamic Pages**: Tickets, Admin, Chat → Server-Side Rendering (SSR) / Client-Side Fetching
- **API Caching**: Route Handlers with appropriate Cache-Control headers
- **Image Optimization**: Next.js `<Image>` with remote patterns configured
- **Font Loading**: Urdu fonts preloaded with `display=swap`
- **Bundle Splitting**: Dynamic imports for chatbot component, admin charts

---

## Security Architecture

- **HTTP Headers**: Configured in `next.config.ts` (CSP, HSTS, X-Frame-Options, etc.)
- **Rate Limiting**: Upstash Rate Limiter or edge-based rate limiting on `api/` routes
- **Input Validation**: Zod schemas on all API inputs and Server Actions
- **CSRF Protection**: Enabled via Next.js built-in CSRF token
- **Audit Trail**: All admin actions logged in `AuditLog` table
- **Row-Level Security**: Data scoping via server-side checks in every action
