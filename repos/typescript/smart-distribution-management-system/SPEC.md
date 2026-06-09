# Smart Distribution Management System (SDMS) - Specification

## Project Overview
- **Project Name:** Smart Distribution Management System
- **Type:** Full-stack Web Application (Next.js App Router)
- **Core Functionality:** Wholesale business management platform enabling Admin to manage distributors, shops, and track visit schedules, while Distributors log visits, track GPS locations, and manage ledger entries (khata)
- **Target Users:** Admin (Wholesaler) and Distributor (Salesman)

## Tech Stack
- Framework: Next.js 14 (App Router)
- Language: TypeScript
- Styling: Tailwind CSS
- Database: PostgreSQL (Neon)
- ORM: Prisma
- Authentication: NextAuth.js with credentials provider
- Deployment: Netlify

## Database Schema

All decimal amounts use Decimal(12,2) for precision. Key models:
- User (id, email, password, name, role: ADMIN|DISTRIBUTOR, phone)
- Distributor (userId, visitThreshold, isActive) - linked to User
- Shop (name, ownerName, phone, address, lat/lng, totalCredit, totalDebit)
- ShopAssignment (distributorId, shopId) - many-to-many
- Visit (distributorId, shopId, latitude, longitude, notes, visitedAt)
- LedgerEntry (shopId, distributorId, amount, type: CREDIT|DEBIT, description)
- Settings (defaultThreshold, companyName)
- BillingPlan (name, price, billingCycle, maxDistributors, maxShops, features)
- TenantLicense (tenantId, planId, startDate, endDate, isActive, autoRenew)
- ActivityLog (tenantId, userId, action, entityType, entityId, details, ipAddress)

## API Endpoints

### Auth: POST /api/auth/[...nextauth]
### Admin: /api/admin/* (dashboard, distributors, shops, visits, inactive-shops, billing, license, activity-logs)
### Distributor: /api/distributor/* (shops, visits, ledger)

## Acceptance Criteria

1. Role-based login with redirect (Admin -> /admin, Distributor -> /distributor)
2. Admin dashboard with total outstanding, active distributors, inactive shop alerts
3. Distributor management (create, set threshold, assign shops)
4. Shop management (create, assign to distributor)
5. GPS visit logging with browser geolocation
6. Ledger: Credit increases balance, Debit decreases
7. Server-side balance calculation with decimal precision
8. Automatic inactive shop detection based on threshold
9. Mobile-first distributor UI with bottom navigation
10. Protected routes with middleware
11. Billing plan management with pricing tiers
12. License management with expiration tracking
13. Activity logging for all critical operations