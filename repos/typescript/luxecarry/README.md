# LuxeCarry - Premium E-Commerce Store

A full-stack Next.js 14+ e-commerce application for luxury handbags and men's wallets.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + shadcn/ui
- **Animations:** Framer Motion
- **Database:** Neon DB (PostgreSQL) with Prisma
- **Client State:** Zustand
- **Auth:** NextAuth.js v4
- **Email:** Resend

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Update `.env` with your credentials:

```env
DATABASE_URL="postgresql://user:password@host/db?sslmode=require"
NEXTAUTH_SECRET="your-secret"
NEXTAUTH_URL="http://localhost:3000"
RESEND_API_KEY="re_xxx"
ADMIN_EMAIL="admin@luxecarry.com"
ADMIN_PASSWORD="admin123"
```

### 3. Set Up Database

```bash
npx prisma db push
```

### 4. Run Development Server

```bash
npm run dev
```

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── admin/            # Admin dashboard (protected)
│   ├── api/             # API routes
│   ├── auth/            # Authentication pages
│   ├── shop/            # Product catalog
│   ├── product/         # Product detail
│   ├── checkout/        # Checkout flow
│   ├── about/           # Brand story
│   └── contact/         # Contact page
├── components/
│   ├── ui/             # shadcn/ui primitives
│   ├── header.tsx       # Navigation
│   ├── footer.tsx       # Footer
│   ├── cart-drawer.tsx  # Shopping cart
│   └── product-card.tsx # Product card
├── lib/
│   ├── prisma.ts        # Prisma client
│   ├── products.ts      # Mock product data
│   └── utils.ts        # Utilities
├── store/
│   └── cart.ts         # Zustand cart store
├── types/
│   ├── index.ts        # TypeScript types
│   └── next-auth.d.ts  # NextAuth types
└── middleware.ts      # Route protection
```

## Features

- **Public Store:** Homepage, Shop, Product Details, Cart, Checkout
- **Admin Panel:** Dashboard, Product Management (protected by middleware)
- **Authentication:** Credentials-based login
- **Email:** Contact and order confirmations via Resend
- **SEO:** Server Components with metadata

## Color Palette

| Role      | Color       | Hex     |
|-----------|------------|--------|
| Primary   | Deep Maroon | #4A0E1A |
| Secondary | Navy        | #1A2744 |
| Tertiary  | Olive      | #3D4A2D |
| Accent    | Gold       | #C9A227 |
| Background| Off-White | #FAF8F5 |

## Typography

- **Display:** Playfair Display
- **Body:** DM Sans