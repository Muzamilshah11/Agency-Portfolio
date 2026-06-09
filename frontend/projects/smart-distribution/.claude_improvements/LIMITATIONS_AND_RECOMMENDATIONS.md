# SDMS — Limitations, Gaps & Expert Recommendations

> Analysis from the perspective of a Distribution Management System domain expert,
> covering business logic gaps, technical debt, security issues, and growth blockers.

---

## Table of Contents

1. [Critical Limitations](#1-critical-limitations)
2. [Business Logic Gaps](#2-business-logic-gaps)
3. [Technical Debt](#3-technical-debt)
4. [Security Vulnerabilities](#4-security-vulnerabilities)
5. [UX & Mobile Gaps](#5-ux--mobile-gaps)
6. [Missing Distribution Industry Features](#6-missing-distribution-industry-features)
7. [Architecture Improvements](#7-architecture-improvements)
8. [Recommendations Roadmap](#8-recommendations-roadmap)

---

## 1. Critical Limitations

### 1.1 No Offline Support for Distributors
**Impact: HIGH** — This is the #1 deal-breaker for Pakistani market.

Distributors work in bazaars, mohallas, and rural areas where mobile internet is unreliable. The current system requires a live connection for every action — logging visits, recording ledger entries, viewing shop lists.

**What happens today:** Distributor opens the app in a low-signal area → API call fails → data is lost → they stop using the app.

**Recommendation:**
- Implement a Service Worker with IndexedDB-based offline queue
- Cache assigned shops, recent ledger entries, and pending visits locally
- Sync when connectivity returns (background sync API)
- Show clear online/offline status indicator
- This alone will determine whether distributors actually adopt the system

### 1.2 No GPS Visit Verification (Geofencing)
**Impact: HIGH** — Currently, the system trusts whatever GPS coordinates the browser reports.

A distributor can sit at home, manually trigger geolocation, and "visit" a shop without physically being there. There is no proximity check against the shop's stored coordinates.

**What happens today:** Fake visits go undetected → Admin's data is unreliable → system loses trust.

**Recommendation:**
- Add geofence radius check (e.g., must be within 100-200m of shop's lat/lng)
- Calculate Haversine distance between visit coordinates and shop coordinates on the server
- Flag visits that are suspiciously far from shop location
- Add optional photo proof requirement for visits
- Show visit accuracy confidence level to admin

### 1.3 No Order/Invoice Management
**Impact: HIGH** — The system tracks visits and ledger entries but has no concept of orders.

In Pakistani wholesale distribution, a visit almost always results in an order. The distributor takes an order at the shop, delivers goods, and records it in the khata. Currently:
- No order creation during visits
- No order-to-delivery tracking
- No SKU/product-level order details
- No delivery confirmation workflow
- Brand and Product models exist in the schema but are completely disconnected from visits and ledger

**Recommendation:**
- Add `Order` model linked to Visit, Shop, and Distributor
- Add `OrderItem` model linked to Product with quantity and price
- Create order → delivery → payment lifecycle
- Connect the existing Brand/Product models to the order flow
- Auto-generate ledger entries from confirmed orders

### 1.4 No Inventory/Stock Tracking
**Impact: HIGH** — The Product and Brand models exist but serve no functional purpose.

A distribution business fundamentally moves products from warehouse to shops. Without inventory:
- Admin can't know what stock is available
- Distributors can't check product availability during visits
- No stock-in/stock-out tracking
- No low-stock alerts
- No connection between products sold and ledger amounts

**Recommendation:**
- Add warehouse/stock model with quantities
- Track stock movements (stock in from supplier, stock out to shop via order)
- Show real-time inventory to distributors during order placement
- Add low-stock alerts and reorder points

---

## 2. Business Logic Gaps

### 2.1 Ledger System Weaknesses

**No entry editing or deletion with audit trail:**
Once a ledger entry is created, there's no way to correct mistakes. In real khata management, errors happen constantly. There's no reversal or correction mechanism.

**No opening balance:**
When a shop is onboarded, there's no way to set their existing balance. Every shop starts at zero, which is never true in real life.

**No date-wise closing balance:**
The balance is a running total. Admin can't see "what was the balance on March 1st?" — essential for reconciliation.

**No partial payment tracking:**
If a shop owes Rs. 50,000 and pays Rs. 20,000, the system records it but doesn't track payment promises, installment plans, or aging buckets.

**Recommendation:**
- Add entry correction mechanism (create reversal entry + new corrected entry, never delete)
- Add opening balance field on Shop or a special "opening balance" ledger entry type
- Implement date-range balance calculation queries
- Add payment promise/commitment tracking with follow-up reminders
- Implement aging analysis (0-30, 31-60, 61-90, 90+ days overdue)

### 2.2 No Route Planning
Distributors visit shops in a geographic area, but there's no route optimization or planning feature. In real distribution operations:
- Admin assigns areas/routes, not individual shops
- Distributors follow a daily route plan (e.g., Monday = Route A, Tuesday = Route B)
- Route efficiency directly impacts operational cost

**Recommendation:**
- Add `Route` model (collection of shops in visit order)
- Add daily route schedule (which route on which day)
- Show map view of route with shop pins
- Track route completion percentage per day

### 2.3 No Return/Damage Management
Products get returned or damaged. There's no mechanism to track:
- Product returns from shops
- Damaged goods in transit
- Credit notes for returns
- Impact on ledger balance

### 2.4 Collections Page is a Stub
The "Collect Payment" button literally shows `alert('Payment collection feature coming soon!')`. This is a core feature that's unimplemented. Collections are the lifeblood of wholesale distribution.

### 2.5 No Multi-Currency Support in Practice
The Settings model has `currencyCode` but the Collections page hardcodes `Rs.` and the email templates hardcode `PKR`. The multi-currency support is incomplete.

---

## 3. Technical Debt

### 3.1 Everything is Client-Side Rendered
Every page is `'use client'` with `useEffect` + `fetch`. This means:
- **No SEO** for public pages (landing, pricing) — search engines see empty shells
- **Waterfall data loading** — layout renders → component mounts → fetch fires → loading spinner → data renders
- **No server-side data validation** before render — the page loads, then discovers the user has no access
- **Duplicated auth checks** — middleware checks role, then layout checks role again, then page checks role again

**Recommendation:**
- Convert public pages (`(public)/`) to Server Components — they have zero interactivity
- Use Server Components for data fetching on admin dashboard, analytics, and other read-heavy pages
- Keep `'use client'` only for interactive forms and real-time features
- Remove redundant client-side auth checks (middleware handles it)

### 3.2 No Error Boundaries
If any API call fails or a component throws, the user sees a white screen. There are no `error.tsx` or `not-found.tsx` files anywhere in the app routes.

**Recommendation:**
- Add `error.tsx` to every route group (`admin/`, `distributor/`, etc.)
- Add `not-found.tsx` for graceful 404 handling
- Add `loading.tsx` for Suspense fallbacks (replace manual spinner logic)

### 3.3 No API Response Error Handling on Client
Client-side fetches don't check `res.ok` or handle non-200 responses:
```typescript
// Current pattern (dangerous):
fetch('/api/admin/dashboard').then(res => res.json())

// If API returns 500, res.json() still runs on the error body
// No user feedback on failure
```

**Recommendation:**
- Create a shared `fetchAPI()` wrapper that checks status, handles errors, and shows toast notifications
- Add retry logic for transient failures (network hiccups)

### 3.4 Analytics Query Has No Tenant Scoping
`app/api/admin/analytics/route.ts` queries `LedgerEntry`, `Distributor`, `Shop`, and `Visit` without filtering by `tenantId`. In a multi-tenant system, this means **Admin A can see Admin B's data**.

This is likely present in other API routes as well — a systematic audit is needed.

**Recommendation:**
- Audit every API route for tenant scoping
- Create a shared `getTenantId(session)` helper that throws if missing
- Add Prisma middleware or a wrapper that automatically injects `tenantId` filter

### 3.5 Raw SQL Without Tenant Filter
The analytics route uses `prisma.$queryRaw` for sales trends and visit trends. These raw queries have no `WHERE tenant_id = ...` clause, making them cross-tenant data leaks.

### 3.6 Duplicate Route Groups
There are two sets of super-admin routes:
- `app/(super-admin)/` — route group with layout
- `app/super-admin/` — standalone pages

This creates confusion and potential routing conflicts.

### 3.7 No Database Indexes for Common Queries
The schema has some indexes but is missing critical ones:
- No composite index on `Visit(distributorId, visitedAt)` for "recent visits by distributor" queries
- No composite index on `LedgerEntry(shopId, distributorId)` for shop-distributor ledger views
- No index on `Shop(tenantId, name)` for tenant-scoped search

### 3.8 Float for Money
`LedgerEntry.amountDue`, `cashReceived`, `balance`, and `Shop.currentBalance` all use `Float`. Float arithmetic produces rounding errors with money (e.g., `0.1 + 0.2 = 0.30000000000000004`).

The SPEC.md says "All decimal amounts use Decimal(12,2)" but the actual schema uses `Float`.

**Recommendation:**
- Migrate to `Decimal` type in Prisma (`@db.Decimal(12,2)`)
- Or store amounts as integers in paisa (1 rupee = 100 paisa) and divide for display

---

## 4. Security Vulnerabilities

### 4.1 CREDENTIALS.txt in Repository
A file containing credentials is committed to the git repository. Even if the repo is private, this is a serious security risk.

**Action:** Delete immediately, rotate all credentials found in that file.

### 4.2 Debug Logging Exposes Sensitive Data
`lib/auth.ts` logs:
```typescript
console.log('[Auth] Found user:', user.email, 'with role:', user.role)
console.log('[Auth] Password length:', password.length)
console.log('[Auth] Stored hash length:', user.password.length)
```

`middleware.ts` logs the full JWT token:
```typescript
console.log('[Middleware] Path:', pathname, 'Role:', token.role, 'Token:', JSON.stringify(token))
```

These appear in Vercel function logs and could expose user data.

**Action:** Remove all debug console.log statements or gate them behind `NODE_ENV === 'development'`.

### 4.3 No Rate Limiting on Auth
The login endpoint has no rate limiting. An attacker can brute-force passwords with unlimited attempts.

**Recommendation:**
- Add rate limiting on `/api/auth/[...nextauth]` (e.g., 5 attempts per minute per IP)
- Add account lockout after N failed attempts
- Consider adding CAPTCHA for login

### 4.4 No CSRF Protection on API Routes
API routes use raw `fetch` without CSRF tokens. While NextAuth handles session via JWT, custom API routes that mutate data (POST/PUT/DELETE) have no CSRF protection.

### 4.5 No Input Sanitization on Several Routes
While the visit API uses Zod validation, many routes parse `request.json()` directly without validation. This opens the door to injection attacks through unexpected field types.

### 4.6 Email "from" Address is Placeholder
All emails send from `noreply@yourdomain.com` — this will fail in production unless the domain is configured with Resend.

---

## 5. UX & Mobile Gaps

### 5.1 No Push Notifications
Distributors need real-time alerts:
- "You have 3 shops to visit today"
- "New shop assigned to you"
- "Ledger entry recorded for Shop X"

Without push notifications, the app is passive — distributors must remember to open it.

**Recommendation:** Implement Web Push Notifications via Service Worker + Push API.

### 5.2 No PWA (Progressive Web App)
The distributor interface is mobile-first but isn't installable. Adding a `manifest.json` and service worker would let distributors "install" it on their home screen, making it feel like a native app.

### 5.3 No Dark Mode
The admin panel uses a dark sidebar but the main content area is light-only. No system/user preference toggle.

### 5.4 No Urdu/Multilingual Support
The target market is Pakistan but the entire UI is in English. Many distributors and shop owners are more comfortable in Urdu. There's no i18n setup.

**Recommendation:**
- Add `next-intl` or similar i18n library
- Start with Urdu and English
- RTL layout support for Urdu

### 5.5 No Accessibility (a11y)
- No ARIA labels on interactive elements
- No keyboard navigation support
- No screen reader considerations
- Color contrast may not meet WCAG standards (amber on white)

### 5.6 Distributor App Lacks Key Information
The distributor home page is basic. It should show:
- Today's route/visit plan
- Pending collections to pick up
- Shops not visited in threshold period
- Quick stats (visits today, amount collected today)
- Last visit summary per shop

---

## 6. Missing Distribution Industry Features

### 6.1 No Reporting Suite
Real distribution businesses need:
- **Daily Sales Report (DSR):** What each distributor sold today
- **Outstanding Aging Report:** Who owes how much for how long
- **Route Coverage Report:** Which shops were visited vs. planned
- **Product-wise Sales Report:** What products are selling where
- **Collection Efficiency Report:** Cash collected vs. outstanding
- **Distributor Performance Scorecard:** Visits, sales, collections combined

The analytics page exists but lacks exportable, printable report formats.

### 6.2 No Target/KPI System
Distribution operations run on targets:
- Monthly sales targets per distributor
- Collection targets
- Visit frequency targets
- New shop acquisition targets

There's no target-setting or target-vs-achievement tracking.

### 6.3 No Scheme/Promotion Management
Wholesale distribution heavily uses trade promotions:
- Buy 10 get 1 free
- Seasonal discounts
- Volume-based pricing tiers
- Shop-specific credit limits

### 6.4 No Credit Limit Management
In wholesale, shops have credit limits. Once a shop exceeds its limit, new orders should be blocked or flagged. The current system has no concept of credit limits.

### 6.5 No Supplier/Purchase Management
The system only covers the downstream (warehouse → shop). There's no upstream tracking:
- Purchase orders to suppliers
- Goods received notes
- Supplier payment tracking
- Cost price vs. selling price margin

### 6.6 No WhatsApp Integration
In Pakistan, WhatsApp is the primary business communication channel. Missing:
- Send ledger statements via WhatsApp
- Send payment reminders via WhatsApp
- Share visit confirmations with shop owners
- WhatsApp-based order placement

### 6.7 No Map Visualization
Shops have GPS coordinates but there's no map view. Admin should be able to:
- See all shops on a map, color-coded by status
- View distributor routes on a map
- See visit paths (where the distributor actually went today)
- Identify coverage gaps geographically

---

## 7. Architecture Improvements

### 7.1 Server Components for Data Pages
Convert read-heavy pages to Server Components to eliminate loading spinners and improve performance:

| Page | Current | Recommended |
|------|---------|-------------|
| Admin Dashboard | Client fetch | Server Component + streaming |
| Analytics | Client fetch | Server Component |
| Visit Logs | Client fetch | Server Component with pagination |
| Activity Logs | Client fetch | Server Component with pagination |
| Shop List | Client fetch | Server Component with search |
| Landing Page | Client | Server Component (static) |
| Pricing Page | Client | Server Component (static) |

### 7.2 Proper API Layer
Create a typed API client layer instead of raw `fetch` everywhere:
- Centralized error handling
- Automatic tenant header injection
- Type-safe request/response
- Request deduplication
- Automatic retry for transient failures

### 7.3 Real-time Updates
For admin dashboard, consider Server-Sent Events (SSE) or polling for:
- New visit notifications
- Ledger balance changes
- Inactive shop alerts appearing in real-time

### 7.4 Background Job Processing
Cron jobs handle scheduled work, but there's no mechanism for:
- Async report generation (large exports)
- Bulk email sending
- Data migration tasks
- Webhook retry on failure

### 7.5 Testing
There are zero tests in the project:
- No unit tests
- No integration tests
- No E2E tests
- No API route tests

For a SaaS product handling financial data (ledger/billing), this is high-risk.

**Recommendation:**
- Add API route tests with Vitest for critical paths (ledger calculations, auth, billing)
- Add E2E tests with Playwright for core workflows (login → create shop → log visit → record payment)

---

## 8. Recommendations Roadmap

### Phase 1: Critical Fixes (Week 1-2)
| # | Task | Priority |
|---|------|----------|
| 1 | Fix tenant scoping on ALL API routes (data leak) | P0 |
| 2 | Remove `CREDENTIALS.txt` from repo, rotate creds | P0 |
| 3 | Remove debug console.log statements | P0 |
| 4 | Fix Float → Decimal for money fields | P0 |
| 5 | Add `error.tsx` and `not-found.tsx` boundaries | P1 |
| 6 | Add rate limiting on auth endpoints | P1 |
| 7 | Fix hardcoded `Rs.` and `noreply@yourdomain.com` | P1 |
| 8 | Remove duplicate super-admin route groups | P1 |

### Phase 2: Core Business Features (Week 3-6)
| # | Task | Priority |
|---|------|----------|
| 1 | Implement GPS geofencing for visit verification | P0 |
| 2 | Build order management (Order + OrderItem models) | P0 |
| 3 | Implement the Collections page properly | P0 |
| 4 | Add opening balance for shops | P1 |
| 5 | Add ledger entry correction mechanism | P1 |
| 6 | Add credit limit per shop | P1 |
| 7 | Connect Brand/Product to orders and inventory | P1 |

### Phase 3: Distributor Experience (Week 7-10)
| # | Task | Priority |
|---|------|----------|
| 1 | PWA support (manifest.json + service worker) | P0 |
| 2 | Offline mode with IndexedDB sync queue | P0 |
| 3 | Push notifications for assignments and reminders | P1 |
| 4 | Route planning with daily schedule | P1 |
| 5 | Map view for shops and routes | P1 |
| 6 | Urdu language support (i18n) | P2 |

### Phase 4: Admin Power Features (Week 11-14)
| # | Task | Priority |
|---|------|----------|
| 1 | Reporting suite (DSR, aging, coverage, performance) | P0 |
| 2 | Target/KPI system with tracking | P1 |
| 3 | Inventory/stock management | P1 |
| 4 | WhatsApp integration for notifications | P1 |
| 5 | Server Component migration for read pages | P2 |
| 6 | Basic test coverage for critical paths | P2 |

### Phase 5: Growth & Scale (Week 15+)
| # | Task | Priority |
|---|------|----------|
| 1 | Return/damage management | P1 |
| 2 | Supplier/purchase management | P2 |
| 3 | Scheme/promotion management | P2 |
| 4 | Advanced AI insights with historical comparison | P2 |
| 5 | Real-time dashboard with SSE | P2 |
| 6 | Full E2E test suite | P2 |

---

## Summary

The SDMS has a solid multi-tenant foundation with good role-based access, billing workflow, and basic distribution tracking. However, it has **critical gaps that would prevent real-world adoption** in the Pakistani wholesale market:

1. **No offline support** — distributors work in low-connectivity areas
2. **No visit verification** — GPS data can be faked without geofencing
3. **No order management** — the core transaction between distributor and shop is missing
4. **Tenant data leaks** — API routes without tenant scoping expose cross-tenant data
5. **Financial precision** — using Float for money will cause calculation errors
6. **Collections stub** — the most important revenue feature is unimplemented

The recommendations are ordered by business impact. Fixing the security issues (Phase 1) and building core distribution features (Phase 2) should be the immediate priority before acquiring paying customers.
