# Changelog

All notable changes to the Smart Distribution Management System will be documented in this file.

## [1.1.0] - 2026-03-18

### Added

#### Billing & Pricing Settings
- Created billing plan management system at `/admin/billing`
- Support for multiple pricing tiers (Starter, Professional, Enterprise)
- Monthly and yearly billing cycle options
- Customizable feature lists stored as JSON
- Plan activation/deactivation controls
- API endpoints for plan CRUD operations
- Seed script with 4 default billing plans

#### License Management
- Tenant license tracking system at `/admin/license`
- License expiration monitoring with visual alerts
- Color-coded warnings (Red <7 days, Yellow <30 days, Green >30 days)
- Auto-renew toggle functionality
- Days remaining calculation
- License-to-plan relationship tracking
- Helper functions: `checkLicenseValidity()`, `getLicenseLimits()`

#### Activity Logs
- Comprehensive audit logging system at `/admin/activity-logs`
- Track all user actions (CREATE, UPDATE, DELETE, LOGIN, LOGOUT)
- Filter by action type, entity type, and user ID
- IP address and user agent capture
- Color-coded action badges
- Support for multiple entity types (SHOP, DISTRIBUTOR, VISIT, LEDGER, USER, etc.)
- Helper function: `logActivity()` for easy integration

### Database Changes
- Added `BillingPlan` model with pricing and limits
- Added `TenantLicense` model with expiration tracking
- Added `ActivityLog` model for audit trail
- Created migration: `20260318_add_billing_license_activity`
- Added performance indexes on all new tables

### UI/UX Updates
- Added 3 new navigation items in admin sidebar:
  - Billing (CreditCard icon)
  - License (Key icon)
  - Activity Logs (Activity icon)
- Responsive table layouts for all new features
- Filter controls for activity logs
- Card-based pricing plan display

### Documentation
- Created `docs/NEW_FEATURES.md` with detailed documentation
- Updated `SPEC.md` with new models and endpoints
- Updated `README.md` with new features list
- Updated `QUICK_REFERENCE.md` with API endpoints and helpers
- Created `prisma/seed-billing.ts` for sample data

### Technical
- Activity logging integrated into billing/license operations
- Request metadata extraction (IP, User Agent)
- License validation helpers for enforcement
- All new endpoints require ADMIN authentication

## [1.0.0] - 2026-03-08

### Added
- Initial release of Smart Distribution Management System
- Admin dashboard with business metrics
- Distributor management (CRUD operations)
- Shop management with GPS coordinates
- Visit logging with GPS tracking
- Ledger (khata) management system
- Inactive shop detection and alerts
- Role-based access control (Admin/Distributor)
- NextAuth.js authentication with bcrypt
- PostgreSQL database with Prisma ORM
- Neon PostgreSQL integration
- Mobile-responsive UI with Tailwind CSS
- Profile image upload functionality
- System settings management
- Security settings page

### Database
- PostgreSQL schema with 7 core models
- Optimized indexes for performance
- Automatic timestamps and soft deletes
- Seed data with default admin account

### Documentation
- README.md - Project overview
- SETUP.md - Installation guide
- DATABASE.md - Database configuration
- PROJECT_STRUCTURE.md - Architecture documentation
- CONTRIBUTING.md - Contribution guidelines
- .env.example - Environment template

### Security
- Server-side route protection
- Password hashing with bcrypt (12 rounds)
- JWT-based sessions
- Environment variable validation
- SQL injection protection via Prisma
- Input validation with Zod schemas

### Technical Stack
- Next.js 16.1.6 (App Router)
- React 19.2.3
- TypeScript 5
- Prisma 5.22.0
- NextAuth.js 4.24.13
- Tailwind CSS 4
- PostgreSQL (Neon)

---

## Future Roadmap

### Planned Features
- [ ] Real-time notifications
- [ ] Advanced analytics dashboard
- [ ] Export reports (PDF/Excel)
- [ ] Multi-language support
- [ ] Mobile app (React Native)
- [ ] Offline mode support
- [ ] Bulk operations
- [ ] Advanced search filters
- [ ] Role permissions customization
- [ ] API rate limiting

### Under Consideration
- [ ] WhatsApp integration
- [ ] SMS notifications
- [ ] Barcode scanning
- [ ] Inventory management
- [ ] Payment gateway integration
- [ ] Route optimization
- [ ] Voice notes for visits

---

**Note**: This project follows [Semantic Versioning](https://semver.org/).
