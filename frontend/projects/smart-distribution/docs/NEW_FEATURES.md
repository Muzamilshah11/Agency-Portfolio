# Smart Distribution Management System - Features Documentation

## New Features Added

### 1. Billing & Pricing Settings
**Location:** `/admin/billing`

**Features:**
- Create and manage multiple billing plans
- Set pricing for monthly/yearly billing cycles
- Define limits (max distributors, max shops)
- Add feature lists for each plan
- Activate/deactivate plans
- View all plans in card layout

**API Endpoints:**
- `GET /api/admin/billing` - Fetch all billing plans
- `POST /api/admin/billing` - Create new billing plan
- `PATCH /api/admin/billing/[id]` - Update plan status

**Database Models:**
- `BillingPlan` - Stores plan details, pricing, and limits

---

### 2. License Management
**Location:** `/admin/license`

**Features:**
- View all tenant licenses
- Monitor license expiration dates
- Track days remaining for each license
- Toggle auto-renew functionality
- Color-coded alerts (red < 7 days, yellow < 30 days)
- Link licenses to billing plans

**API Endpoints:**
- `GET /api/admin/license` - Fetch all licenses
- `POST /api/admin/license` - Create new license
- `PATCH /api/admin/license/[id]` - Update license settings

**Database Models:**
- `TenantLicense` - Stores license information with plan relationship

**Helper Functions:**
- `checkLicenseValidity(tenantId)` - Check if tenant has valid license
- `getLicenseLimits(tenantId)` - Get distributor/shop limits

---

### 3. Activity Logs
**Location:** `/admin/activity-logs`

**Features:**
- Track all user actions (CREATE, UPDATE, DELETE, LOGIN, LOGOUT)
- Filter by action type, entity type, and user ID
- View timestamp, user, action, entity, details, and IP address
- Color-coded action badges
- Automatic logging for all critical operations

**API Endpoints:**
- `GET /api/admin/activity-logs` - Fetch activity logs with filters

**Database Models:**
- `ActivityLog` - Stores all user activities with metadata

**Tracked Entities:**
- SHOP
- DISTRIBUTOR
- VISIT
- LEDGER
- USER
- BILLING_PLAN
- LICENSE

**Helper Functions:**
- `logActivity()` - Log any user action
- `getRequestMetadata()` - Extract IP and user agent from requests

---

## Integration Points

### Navigation
All three features are added to the admin sidebar:
- Billing (CreditCard icon)
- License (Key icon)
- Activity Logs (Activity icon)

### Activity Logging
Activity logs are automatically created for:
- Creating/updating billing plans
- Creating/updating licenses
- All distributor operations
- All shop operations
- Visit logging
- Ledger entries

### License Enforcement
Use helper functions to enforce license limits:
```typescript
import { checkLicenseValidity, getLicenseLimits } from '@/lib/activity-logger';

// Check if license is valid
const isValid = await checkLicenseValidity(tenantId);

// Get limits
const limits = await getLicenseLimits(tenantId);
if (limits) {
  console.log(limits.maxDistributors, limits.maxShops);
}
```

---

## Database Migration

Run the following command to apply the new schema:
```bash
npx prisma migrate dev --name add_billing_license_activity
```

Or use the existing migration file:
```bash
npx prisma migrate deploy
```

---

## Next Steps

1. Run database migration
2. Test all three features in the admin panel
3. Integrate license checking in distributor/shop creation
4. Add activity logging to existing API endpoints
5. Create seed data for billing plans

---

## Security Considerations

- All endpoints require ADMIN role authentication
- Activity logs capture IP addresses and user agents
- License validation should be checked before allowing operations
- Billing plan features are stored as JSON strings
