# Project Structure - Smart Distribution Management System

## 📁 Directory Organization

```
smart-distribution-management-system/
│
├── app/                          # Next.js App Router (Pages & Layouts)
│   ├── admin/                   # Admin Dashboard Module
│   │   ├── dashboard/          # Admin overview & statistics
│   │   ├── distributors/       # Distributor management
│   │   ├── shops/              # Shop management
│   │   ├── visits/             # Visit logs viewer
│   │   ├── ledger/             # Ledger overview
│   │   ├── inactive/           # Inactive shops alerts
│   │   ├── settings/           # System settings
│   │   ├── security/           # Security settings
│   │   └── layout.tsx          # Admin layout wrapper
│   │
│   ├── distributor/            # Distributor Module
│   │   ├── home/               # Distributor dashboard
│   │   ├── shops/              # Assigned shops list
│   │   ├── visit/              # Visit logging with GPS
│   │   ├── ledger/             # Ledger management
│   │   ├── profile/            # Profile settings
│   │   └── layout.tsx          # Distributor layout wrapper
│   │
│   ├── api/                    # API Routes (Backend)
│   │   ├── admin/              # Admin API endpoints
│   │   │   ├── dashboard/
│   │   │   ├── distributors/
│   │   │   ├── shops/
│   │   │   ├── visits/
│   │   │   ├── ledger/
│   │   │   ├── settings/
│   │   │   └── security-settings/
│   │   │
│   │   ├── distributor/        # Distributor API endpoints
│   │   │   ├── shops/
│   │   │   ├── visits/
│   │   │   ├── ledger/
│   │   │   └── profile-image/
│   │   │
│   │   ├── auth/               # Authentication
│   │   │   └── [...nextauth]/
│   │   │
│   │   └── health/             # Health check endpoint
│   │
│   ├── contexts/               # React Context Providers
│   │   └── SettingsContext.tsx
│   │
│   ├── login/                  # Login page
│   ├── page.tsx                # Home/Landing page
│   ├── layout.tsx              # Root layout
│   ├── globals.css             # Global styles
│   └── favicon.ico             # App icon
│
├── components/                  # Reusable React Components
│   └── Provider.tsx            # Session provider wrapper
│
├── lib/                        # Utility Libraries & Helpers
│   ├── auth.ts                 # NextAuth configuration
│   ├── prisma.ts               # Prisma client singleton
│   ├── env.ts                  # Environment variable validation
│   ├── validation.ts           # Zod validation schemas
│   ├── utils.ts                # General utilities
│   └── server-actions.ts       # Server actions
│
├── prisma/                     # Database Layer
│   ├── schema.prisma           # Database schema definition
│   ├── migrations/             # Database migrations
│   │   └── [timestamp]_*/      # Migration files
│   ├── seed.ts                 # Database seeding script
│   └── add-distributor.ts      # Helper script
│
├── types/                      # TypeScript Type Definitions
│   └── *.d.ts                  # Global type declarations
│
├── public/                     # Static Assets
│   └── uploads/                # User uploaded files
│
├── .env                        # Environment variables (not in git)
├── .gitignore                  # Git ignore rules
├── middleware.ts               # Next.js middleware (auth protection)
├── next.config.ts              # Next.js configuration
├── tsconfig.json               # TypeScript configuration
├── tailwind.config.ts          # Tailwind CSS configuration
├── postcss.config.mjs          # PostCSS configuration
├── eslint.config.mjs           # ESLint configuration
├── package.json                # Dependencies & scripts
└── README.md                   # Project documentation
```

## 🎯 Module Responsibilities

### Admin Module (`/app/admin/`)
- Dashboard with business metrics
- Distributor CRUD operations
- Shop management & assignments
- Visit logs monitoring
- Ledger overview
- Inactive shop alerts
- System settings

### Distributor Module (`/app/distributor/`)
- Personal dashboard
- Assigned shops view
- GPS-based visit logging
- Ledger entry management
- Profile management

### API Layer (`/app/api/`)
- RESTful endpoints
- Role-based access control
- Data validation
- Business logic

### Database Layer (`/prisma/`)
- PostgreSQL schema
- Migrations
- Seed data
- Type-safe queries

## 🔐 Security Architecture

- **Middleware**: Route protection at `/middleware.ts`
- **Authentication**: NextAuth.js in `/lib/auth.ts`
- **Validation**: Zod schemas in `/lib/validation.ts`
- **Environment**: Validated in `/lib/env.ts`

## 📊 Data Flow

```
User Request
    ↓
Middleware (Auth Check)
    ↓
Page Component (UI)
    ↓
API Route (Business Logic)
    ↓
Prisma Client (Database)
    ↓
PostgreSQL (Neon)
```

## 🛠️ Key Files

| File | Purpose |
|------|---------|
| `middleware.ts` | Protects routes, redirects unauthorized users |
| `lib/auth.ts` | NextAuth configuration & callbacks |
| `lib/prisma.ts` | Singleton Prisma client |
| `lib/validation.ts` | Input validation schemas |
| `prisma/schema.prisma` | Database schema & relations |
| `app/layout.tsx` | Root layout with providers |

## 📝 Naming Conventions

- **Files**: kebab-case (`shop-list.tsx`)
- **Components**: PascalCase (`ShopList`)
- **Functions**: camelCase (`getShopById`)
- **Constants**: UPPER_SNAKE_CASE (`MAX_VISITS`)
- **Types**: PascalCase (`ShopType`)
