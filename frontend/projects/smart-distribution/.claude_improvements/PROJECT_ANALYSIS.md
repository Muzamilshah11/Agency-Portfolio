# Smart Distribution Management System (SDMS) — Complete Project Analysis

## What the User Wants to Develop

**Smart Distribution Management System (SDMS)** — a **multi-tenant SaaS platform** for **wholesale distribution businesses** in Pakistan. It enables wholesalers to manage their distribution networks: distributors (salesmen), shops, field visits, and financial ledgers (khata system).

---

## Complete Project Breakdown

### Architecture

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router), TypeScript |
| Styling | Tailwind CSS v4 |
| Database | PostgreSQL (Neon serverless) |
| ORM | Prisma 5 |
| Auth | NextAuth.js v4 (credentials + JWT) |
| AI | Google Gemini (via `@google/generative-ai`) |
| Email | Resend |
| Charts | Recharts |
| PDF/Excel | jspdf, exceljs, xlsx |
| Deployment | Vercel (with cron jobs) |

---

### 6 User Roles

| Role | Purpose |
|------|---------|
| **SUPER_ADMIN** | Platform owner — manages all tenants, billing plans, approves subscriptions |
| **ADMIN** | Tenant admin (wholesaler) — manages their own distributors, shops, settings |
| **DISTRIBUTOR** | Field salesman — logs visits via GPS, manages shop ledgers |
| **DEVELOPER** | Billing/payment management role |
| **ADMIN_OWNER** | Defined but not heavily used in routes |
| **COMPANY** | Defined but not heavily used in routes |

---

### Route Groups & Features

#### 1. Public Routes `(public)/`
- Landing page with marketing content
- Pricing page with plan tiers (Starter/Growth/Professional)
- Signup with plan selection and 7-day free trial
- Login page

#### 2. Super Admin `/super-admin/`
- Dashboard with tenant stats (total tenants, revenue, pending payments)
- Tenant management (view/manage all businesses)
- Billing plan CRUD (create/edit pricing tiers)
- Subscription request approval/rejection
- Payment tracking
- Profile & password management

#### 3. Admin (Tenant) `/admin/` — 14 sidebar pages
- **Dashboard** — outstanding balance, active distributors, shops, visit stats
- **Analytics** — business intelligence with charts
- **Ledger** — complete khata (credit/debit) management
- **Distributors** — CRUD, assign shops, set visit thresholds
- **Shops** — CRUD with GPS coordinates, assignment to distributors
- **Collections** — payment collection tracking
- **Visit Logs** — GPS-tracked field visits
- **Inactive Shops** — alerts for shops not visited within threshold
- **Billing** — subscription & plan info, upgrade path
- **License** — license key management with expiration
- **Activity Logs** — audit trail
- **Settings** — business name, logo, currency (PKR default)
- **AI Assistant** — Gemini-powered chatbot for business insights
- **Database Connector** — Google Sheets integration, backup/import/export

#### 4. Distributor `/distributor/` — Mobile-first with bottom nav
- Home dashboard
- Assigned shops list
- Visit logging with GPS geolocation
- Ledger (khata) entry per shop
- Profile management with image upload

#### 5. Billing `(tenant)/billing/`
- Plan overview & usage stats
- Upgrade flow
- Payment via **JazzCash, EasyPaisa, Bank Transfer** (Pakistani payment methods)
- Invoice history

#### 6. Onboarding `(onboarding)/`
- New tenant setup wizard

---

### Multi-Tenancy Model
- **Tenant** model is the business entity (wholesaler)
- Users, Distributors, Shops, Settings are all scoped to a `tenantId`
- Usage limits enforced per plan (max distributors, max shops)
- Subscription lifecycle: `TRIAL` → `PENDING_APPROVAL` → `ACTIVE` → `EXPIRED`/`CANCELLED`

---

### Database Schema (Prisma Models)

| Model | Purpose |
|-------|---------|
| `User` | Authentication, profiles, role-based access |
| `Tenant` | Business entity, multi-tenancy root |
| `Distributor` | Salesman linked to User, with visit threshold |
| `Shop` | Store with GPS coordinates, assigned to distributors |
| `ShopAssignment` | Many-to-many between Distributor and Shop |
| `Visit` | GPS-tracked field visit log |
| `LedgerEntry` | Khata entries (credit/debit per shop) |
| `Settings` | Per-tenant business settings (name, logo, currency) |
| `BillingPlan` | Pricing tiers with feature limits |
| `Subscription` | Tenant subscription to a plan |
| `Payment` | Payment records (JazzCash, EasyPaisa, Bank Transfer) |
| `PlanApprovalRequest` | Manual subscription approval workflow |
| `Brand` | Product brands per tenant |
| `Product` | Products under brands |
| `ActivityLog` | Audit trail for all actions |
| `ChatHistory` | AI chatbot conversation history |

---

### AI Features (Gemini)
- Business insights generation from dashboard data
- Shop performance analysis
- Trend prediction
- Report generation
- Floating chatbot for admin assistance

---

### Cron Jobs (Vercel)

| Schedule | Endpoint | Purpose |
|----------|----------|---------|
| Every 6h | `/api/cron/check-subscriptions` | Check subscription status |
| Daily midnight | `/api/cron/renew-subscriptions` | Auto-renew subscriptions |
| Daily 9am | `/api/cron/send-reminders` | Send reminder emails |

---

### Key Business Logic
- **Khata System**: Credit increases balance (amount due), Debit decreases (cash received)
- **Inactive Shop Detection**: Shops not visited within distributor's threshold trigger alerts
- **GPS Tracking**: Visits are logged with browser geolocation coordinates
- **Currency**: PKR (Pakistani Rupee) by default, configurable per tenant

---

### API Structure

```
/api/auth/[...nextauth]          — NextAuth handler
/api/auth/signup                 — Tenant self-registration
/api/health                      — Health check (public)

/api/super-admin/
  stats, tenants, plans, payments, subscription-requests, profile, change-password

/api/admin/
  dashboard, distributors, shops, visits, inactive-shops, ledger, analytics,
  billing, license, activity-logs, settings, chatbot, ai, brands,
  backup (export/import), database-connector, data-reset, logo-upload,
  reports (aging, export), security-settings, sheets-data

/api/distributor/
  shops, visits, ledger, profile-image

/api/billing/
  plans, subscription, payment (jazzcash/easypaisa/bank-transfer),
  invoices, usage, stats, upgrade, request

/api/developer/
  approvals, payments

/api/cron/
  check-subscriptions, renew-subscriptions, send-reminders

/api/webhooks/payment            — Payment webhook handler
/api/usage-limits                — Plan limit checks
```

---

## What You Need to Understand

### 1. Pakistani Market SaaS
Payment methods (JazzCash, EasyPaisa), currency (PKR), Urdu documentation files, and khata (ledger) terminology all indicate this targets Pakistan's wholesale distribution sector.

### 2. Multi-Tenant Architecture
Every data query must be scoped by `tenantId`. The super admin sits above all tenants.

### 3. Manual Billing Flow
No Stripe integration. Tenants submit payment proof (bank transfer/mobile wallet), and the super admin manually approves subscriptions via `PlanApprovalRequest`.

### 4. Heavy Client-Side Rendering
Almost all pages are `'use client'` with `useEffect` + `fetch` patterns. No Server Components for data fetching.

### 5. Incremental Development (10+ Phases)
The many `SAAS_PHASE*_COMPLETE.md` files show this project has been built incrementally across at least 10 phases, adding multi-tenancy, billing, AI, activity logs, etc.

### 6. Security Concerns
- `CREDENTIALS.txt` file exists in the repo (security risk)
- Debug `console.log` statements in auth/middleware should be removed for production
- `.env` handling needs tightening

### 7. Google Sheets Integration
A database connector syncs data with Google Sheets, likely for business owners who want spreadsheet-based reporting.

### 8. Product Tour & Onboarding
Uses `driver.js` for interactive guided tours for first-time admin users.

---

## File Structure Overview

```
app/
  (onboarding)/          — New tenant onboarding wizard
  (public)/              — Landing, pricing, signup pages
  (super-admin)/         — Super admin route group (plans, tenants, payments, requests)
  (tenant)/              — Tenant billing pages (invoices, payment, upgrade)
  admin/                 — Admin dashboard (14 pages)
  api/                   — All API routes
  billing/               — Billing pricing & subscription pages
  contexts/              — React context (SettingsContext)
  developer/             — Developer/billing manager pages
  distributor/           — Mobile-first distributor pages
  login/                 — Login page
  super-admin/           — Super admin pages (duplicate route group)

components/
  admin/                 — AdminChatbot, FloatingChatbot, HelpGuideModal, etc.
  ui/                    — Shared UI components (tabs)
  AIInsights.tsx         — AI-powered business insights
  ProductTour.tsx        — driver.js guided tour
  Provider.tsx           — NextAuth SessionProvider

lib/
  auth.ts                — NextAuth config with credentials provider
  prisma.ts              — Prisma client singleton
  gemini.ts              — Google Gemini AI integration
  email.ts               — Resend email service
  google-sheets.ts       — Google Sheets API integration
  usage-limits.ts        — Plan limit enforcement
  activity-logger.ts     — Audit trail logger
  ai-chatbot.ts          — Chatbot logic
  validation.ts          — Zod schemas
  utils.ts               — Utility functions
  env.ts                 — Environment variable validation
  tour-config.ts         — Product tour configuration
  server-actions.ts      — Server actions
  logging-helpers.ts     — Logging utilities

prisma/
  schema.prisma          — Database schema (16 models, 5 enums)
  seed.ts                — Database seeder
  migrations/            — SQL migration files

scripts/                 — Setup, migration, and seeding scripts
docs/                    — Business documentation (billing, features, DB connector)
```
