# Quickstart: Neon DB E-Commerce Platform

## Prerequisites

- Node.js 18+
- npm or yarn
- Neon DB account (https://neon.tech)

## Setup

### 1. Clone and Install

```bash
npm install
```

### 2. Environment Variables

Create `.env` file:

```env
DATABASE_URL="postgresql://user:password@host/db?sslmode=require"
NEXTAUTH_SECRET="your-secret-key"
NEXTAUTH_URL="http://localhost:3000"
RESEND_API_KEY="re_xxxxxxx"
ADMIN_EMAIL="admin@example.com"
ADMIN_PASSWORD="your-password"
```

### 3. Database Setup

```bash
npx prisma db push
```

### 4. Run Development Server

```bash
npm run dev
```

## Access Points

| Route | Description | Auth Required |
|-------|-------------|----------------|
| / | Landing page | No |
| /shop | Product catalog | No |
| /product/:slug | Product details | No |
| /cart | Shopping cart | No |
| /checkout | Checkout flow | No |
| /order | Order tracking | No |
| /admin | Admin dashboard | Yes |
| /admin/products | Product management | Yes |
| /admin/orders | Order management | Yes |
| /auth/login | Admin login | No |

## Default Admin Credentials

Set via environment variables:
- `ADMIN_EMAIL`: admin@example.com
- `ADMIN_PASSWORD`: your-password

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- shadcn/ui components
- Framer Motion
- Prisma 6
- Neon DB (PostgreSQL)
- NextAuth.js 4
- Zustand 5
- Resend API