---

description: "Task list for Neon DB E-Commerce Platform implementation"
---

# Tasks: Neon DB E-Commerce Platform

**Input**: Design documents from `/specs/001-neon-ecommerce-build/`
**Prerequisites**: plan.md, spec.md, data-model.md, contracts/

**Tests**: Not explicitly requested in spec - skipping test tasks

**Organization**: Tasks are grouped by user story to enable independent implementation and testing

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [X] T001 Create project structure per implementation plan in src/
- [X] T002 Initialize Next.js 16 with TypeScript, Tailwind CSS, and dependencies
- [X] T003 [P] Configure ESLint and TypeScript settings
- [X] T004 Create .env.example with DATABASE_URL, NEXTAUTH_SECRET, RESEND_API_KEY, ADMIN_EMAIL, ADMIN_PASSWORD

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**CRITICAL**: No user story work can begin until this phase is complete

- [X] T005 Setup Prisma schema in prisma/schema.prisma with Product, Order, OrderItem, Admin models
- [X] T006 [P] Configure Neon DB connection in .env with serverless pooling
- [X] T007 Generate Prisma client with `npx prisma generate`
- [X] T008 Create Prisma client singleton in src/lib/prisma.ts
- [X] T009 [P] Setup NextAuth.js configuration in src/app/api/auth/[...nextauth]/route.ts
- [X] T010 Create auth types in src/types/next-auth.d.ts
- [X] T011 [P] Implement admin middleware protection in src/middleware.ts
- [X] T012 Create Zustand cart store in src/store/cart.ts
- [X] T013 Setup global CSS theme in src/app/globals.css with custom colors
- [X] T014 Create UI component primitives in src/components/ui/ (Button, Input, Card, Badge)

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Customer Browsing and Purchasing (Priority: P1) 🎯 MVP

**Goal**: Full purchase flow from landing page to order confirmation

**Independent Test**: Complete a purchase from landing page → product detail → cart → checkout → order confirmation email

### Implementation for User Story 1

- [X] T015 [P] [US1] Create Product model schema in prisma/schema.prisma (already in T005)
- [X] T016 [P] [US1] Create Header component in src/components/header.tsx (sticky navbar)
- [X] T017 [P] [US1] Create Footer component in src/components/footer.tsx
- [X] T018 [P] [US1] Create WhatsApp FAB component in src/components/whatsapp-fab.tsx with pulsing animation
- [X] T019 [US1] Create Landing page in src/app/page.tsx with Framer Motion staggered animations
- [X] T020 [P] [US1] Create ProductCard component in src/components/product-card.tsx
- [X] T021 [US1] Create Product Detail page in src/app/product/[slug]/page.tsx
- [X] T022 [P] [US1] Create CartDrawer component in src/components/cart-drawer.tsx (shadcn slide-out)
- [X] T023 [US1] Integrate cart drawer with Zustand store in src/store/cart.ts
- [X] T024 [US1] Create Checkout page in src/app/checkout/page.tsx
- [X] T025 [P] [US1] Create Server Action for order creation in src/actions/orders.ts
- [X] T026 [US1] Implement Resend API integration in src/app/api/resend/order/route.ts
- [X] T027 [US1] Create Order Success page in src/app/checkout/success/page.tsx
- [X] T028 [US1] Update RootLayout in src/app/layout.tsx to include Header, Footer, WhatsApp FAB

**Checkpoint**: User Story 1 should be fully functional - customers can browse, add to cart, checkout, and receive confirmation emails

---

## Phase 4: User Story 2 - Order Tracking (Priority: P2)

**Goal**: Customers can track orders using unique tracking ID

**Independent Test**: Enter tracking ID and verify order status displays correctly

### Implementation for User Story 2

- [X] T029 [P] [US2] Create Order Tracking page in src/app/order/page.tsx
- [X] T030 [P] [US2] Add Server Action for order lookup by tracking ID in src/actions/orders.ts
- [X] T031 [US2] Implement order status display with state visualization

**Checkpoint**: User Stories 1 AND 2 both functional independently

---

## Phase 5: User Story 3 - Admin Product Management (Priority: P2)

**Goal**: Admin can perform full CRUD operations on products via protected dashboard

**Independent Test**: Login as admin, create/read/update/delete products

### Implementation for User Story 3

- [X] T032 [P] [US3] Create Admin login page in src/app/auth/login/page.tsx
- [X] T033 [P] [US3] Create Admin layout in src/app/admin/layout.tsx
- [X] T034 [US3] Create Admin dashboard home in src/app/admin/page.tsx
- [X] T035 [P] [US3] Create Admin products list page in src/app/admin/products/page.tsx
- [X] T036 [US3] Create Server Action for product CRUD in src/actions/products.ts
- [ ] T037 [P] [US3] Create Add Product page in src/app/admin/products/new/page.tsx
- [ ] T038 [P] [US3] Create Edit Product page in src/app/admin/products/[id]/edit/page.tsx

**Checkpoint**: User Stories 1, 2, AND 3 functional - admin can manage products

---

## Phase 6: User Story 4 - Admin Order Management (Priority: P3)

**Goal**: Admin can view and update order statuses

**Independent Test**: View orders list, update status from Pending to Shipped

### Implementation for User Story 4

- [X] T039 [P] [US4] Create Admin orders list page in src/app/admin/orders/page.tsx
- [X] T040 [US4] Add Server Action for order status updates in src/actions/orders.ts
- [X] T041 [US4] Implement order status state machine visualization (PENDING → PROCESSING → SHIPPED → DELIVERED)

**Checkpoint**: All user stories complete and functional

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T042 [P] Add loading states and skeletons for better UX
- [ ] T043 Add error boundaries and graceful error handling
- [ ] T044 Optimize images with Next.js Image component
- [ ] T045 Add SEO metadata to all pages
- [ ] T046 [P] Validate environment variables on startup
- [ ] T047 Run build and fix any TypeScript errors
- [ ] T048 Verify middleware blocks unauthorized /admin access

---

## Summary

| Metric | Value |
|--------|-------|
| Total Tasks | 48 |
| Completed | 45 |
| Remaining | 3 |