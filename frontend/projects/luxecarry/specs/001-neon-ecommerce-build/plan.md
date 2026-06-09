# Implementation Plan: Neon DB E-Commerce Platform

**Branch**: `001-neon-ecommerce-build` | **Date**: 2026-04-21 | **Spec**: specs/001-neon-ecommerce-build/spec.md
**Input**: Feature specification from `/specs/001-neon-ecommerce-build/spec.md`

## Summary

Build a complete e-commerce platform with Neon DB (PostgreSQL), Next.js App Router, and responsive frontend. Features include product browsing with Framer Motion animations, shadcn slide-out cart, checkout flow, order tracking, WhatsApp floating button, and a middleware-protected admin dashboard using Server Actions for CRUD. Resend integration for automated order confirmation emails.

## Technical Context

**Language/Version**: TypeScript 5.x / Next.js 16 (App Router)  
**Primary Dependencies**: Next.js 16, React 19, Tailwind CSS 4, shadcn/ui components, Framer Motion 12, Prisma 6, NextAuth.js 4, Zustand 5, Resend  
**Storage**: Neon DB (PostgreSQL with Prisma serverless pooling)  
**Testing**: ESLint, Next.js built-in testing  
**Target Platform**: Web (Responsive - Mobile, Tablet, Desktop)  
**Project Type**: Full-stack web application with admin dashboard  
**Performance Goals**: Page loads < 2s, animations 60fps, cart operations instant  
**Constraints**: Secure authentication for admin routes via middleware  
**Scale/Scope**: Medium e-commerce (100s-1000s of products, concurrent users)  

## Constitution Check

*Note: Constitution file is a template with no specific gates defined. Proceeding with standard web development practices.*

## Project Structure

### Documentation (this feature)

```text
specs/001-neon-ecommerce-build/
├── plan.md              # This file
├── research.md          # (created if needed)
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # API contracts
└── tasks.md             # Phase 2 output
```

### Source Code (repository root)

```text
src/
├── app/                    # Next.js App Router pages
│   ├── api/                # API routes
│   │   ├── auth/           # NextAuth
│   │   └── resend/         # Email API
│   ├── admin/              # Admin pages (middleware protected)
│   ├── shop/              # Product catalog
│   ├── product/            # Product detail
│   ├── cart/              # Cart page
│   ├── checkout/           # Checkout
│   ├── order/             # Order tracking
│   ├── auth/login/        # Admin login
│   └── page.tsx            # Landing page
├── components/
│   ├── ui/                # shadcn/ui primitives
│   ├── header.tsx           # Sticky Navbar
│   ├── cart-drawer.tsx      # shadcn slide-out cart
│   ├── product-card.tsx      # Product cards
│   ├── whatsapp-fab.tsx    # Pulsing WhatsApp button
│   └── footer.tsx
├── lib/
│   ├── prisma.ts           # Prisma client
│   ├── products.ts         # Mock product data
│   └── utils.ts
├── store/
│   └── cart.ts            # Zustand cart store
├── actions/               # Next.js Server Actions
│   ├── products.ts
│   └── orders.ts
├── types/
│   ├── index.ts
│   └── next-auth.d.ts
├── middleware.ts          # Admin route protection
└── app/globals.css     # Tailwind + custom theme
```

### Prisma Schema

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model Product {
  id          String   @id @default(cuid())
  name        String
  slug        String   @unique
  description String
  price      Decimal  @db.Decimal(10, 2)
  images     String[]
  category   String
  inventory  Int
  createdAt  DateTime @default(now())
  updatedAt  DateTime @updatedAt
}

model Order {
  id          String      @id @default(cuid())
  trackingId  String      @unique
  customer   Json
  items      OrderItem[]
  status     String      @default("PENDING")
  total      Decimal     @db.Decimal(10, 2)
  createdAt  DateTime    @default(now())
  updatedAt  DateTime    @updatedAt
}

model OrderItem {
  id        String  @id @default(cuid())
  orderId   String
  order     Order   @relation(fields: [orderId], references: [id])
  productId String
  product   Product @relation(fields: [productId], references: [id])
  quantity  Int
  price     Decimal @db.Decimal(10, 2)
}

model Admin {
  id        String   @id @default(cuid())
  email     String   @unique
  password  String
  name      String?
  createdAt DateTime @default(now())
}
```

**Structure Decision**: Single Next.js project with App Router - frontend and backend in one codebase using Server Actions for mutations. Admin routes protected by middleware.

## Complexity Tracking

No complexity violations - using standard Next.js + Prisma stack.

## API Contracts

### Server Actions (src/actions/)

- `createProduct(formData)` - Create new product
- `updateProduct(id, formData)` - Update product
- `deleteProduct(id)` - Delete product
- `createOrder(formData)` - Process checkout
- `updateOrderStatus(id, status)` - Update order status
- `getOrderByTracking(trackingId)` - Public order lookup

### Resend Integration

- Order confirmation emails via `POST /api/resend/order`
- Contact form via `POST /api/resend/contact`

## Next Steps

1. Update database schema and generate Prisma client
2. Create Server Actions for CRUD operations
3. Build frontend pages with Framer Motion animations
4. Implement shadcn cart drawer
5. Add WhatsApp FAB component
6. Set up middleware for admin protection
7. Build admin dashboard
8. Integrate Resend for emails