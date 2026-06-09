# Smart Distribution Management System - Quick Reference

## 🔐 Authentication

### Default Credentials
- **Admin**: admin@sdms.com / admin123
- **Distributor**: distributor@sdms.com / dist123

## 📊 Admin Dashboard Routes

| Route | Description |
|-------|-------------|
| `/admin/dashboard` | Main dashboard with metrics |
| `/admin/distributors` | Manage distributors |
| `/admin/shops` | Manage shops |
| `/admin/visits` | View visit logs |
| `/admin/ledger` | Ledger overview |
| `/admin/inactive` | Inactive shop alerts |
| `/admin/billing` | Billing & pricing plans ⭐ NEW |
| `/admin/license` | License management ⭐ NEW |
| `/admin/activity-logs` | Activity audit logs ⭐ NEW |
| `/admin/settings` | System settings |

## 💰 Billing & Pricing Features ⭐ NEW

### Create Billing Plan
```typescript
POST /api/admin/billing
{
  "name": "Professional",
  "price": 79.99,
  "billingCycle": "monthly",
  "maxDistributors": 20,
  "maxShops": 200,
  "features": "GPS Tracking, Analytics, Support"
}
```

### Update Plan Status
```typescript
PATCH /api/admin/billing/[id]
{
  "isActive": false
}
```

## 🔑 License Management ⭐ NEW

### Check License Validity
```typescript
import { checkLicenseValidity } from '@/lib/activity-logger';

const isValid = await checkLicenseValidity(tenantId);
```

### Get License Limits
```typescript
import { getLicenseLimits } from '@/lib/activity-logger';

const limits = await getLicenseLimits(tenantId);
// Returns: { maxDistributors: 20, maxShops: 200 }
```

### Create License
```typescript
POST /api/admin/license
{
  "tenantId": "tenant-id",
  "planId": "plan-id",
  "durationMonths": 12
}
```

## 📝 Activity Logging ⭐ NEW

### Log Activity
```typescript
import { logActivity } from '@/lib/activity-logger';

await logActivity({
  tenantId: session.user.tenantId,
  userId: session.user.id,
  action: 'CREATE',
  entityType: 'SHOP',
  entityId: shop.id,
  details: 'Created new shop: Shop Name',
  ipAddress: req.headers.get('x-forwarded-for'),
  userAgent: req.headers.get('user-agent'),
});
```

### Action Types
- `CREATE` - New entity created
- `UPDATE` - Entity modified
- `DELETE` - Entity deleted
- `LOGIN` - User logged in
- `LOGOUT` - User logged out

### Entity Types
- `SHOP`
- `DISTRIBUTOR`
- `VISIT`
- `LEDGER`
- `USER`
- `BILLING_PLAN`
- `LICENSE`

### Fetch Activity Logs
```typescript
GET /api/admin/activity-logs?action=CREATE&entityType=SHOP&userId=user-id
```

## 🗄️ Database Models

### BillingPlan ⭐ NEW
```prisma
model BillingPlan {
  id              String
  name            String
  price           Float
  billingCycle    String  // 'monthly' or 'yearly'
  maxDistributors Int
  maxShops        Int
  features        String  // JSON array
  isActive        Boolean
}
```

### TenantLicense ⭐ NEW
```prisma
model TenantLicense {
  id        String
  tenantId  String
  planId    String
  startDate DateTime
  endDate   DateTime
  isActive  Boolean
  autoRenew Boolean
}
```

### ActivityLog ⭐ NEW
```prisma
model ActivityLog {
  id         String
  tenantId   String
  userId     String
  action     String
  entityType String
  entityId   String?
  details    String?
  ipAddress  String?
  userAgent  String?
  createdAt  DateTime
}
```

## 🛠️ Setup Commands

```bash
# Generate Prisma client
npx prisma generate

# Run migrations
npx prisma migrate dev

# Seed billing plans
npx ts-node prisma/seed-billing.ts

# Full setup
npm run setup
```

## 📱 API Endpoints Summary

### Billing ⭐ NEW
- `GET /api/admin/billing` - List all plans
- `POST /api/admin/billing` - Create plan
- `PATCH /api/admin/billing/[id]` - Update plan

### License ⭐ NEW
- `GET /api/admin/license` - List all licenses
- `POST /api/admin/license` - Create license
- `PATCH /api/admin/license/[id]` - Update license

### Activity Logs ⭐ NEW
- `GET /api/admin/activity-logs` - Fetch logs with filters

## 🎨 UI Components

### Navigation Icons
- Billing: `CreditCard` ⭐
- License: `Key` ⭐
- Activity Logs: `Activity` ⭐

### Color Codes
- **License Alerts**:
  - Red: < 7 days remaining
  - Yellow: < 30 days remaining
  - Green: > 30 days remaining

- **Action Badges**:
  - CREATE: Green
  - UPDATE: Blue
  - DELETE: Red
  - LOGIN: Purple
  - LOGOUT: Gray

## 📚 Documentation Files
- `docs/NEW_FEATURES.md` - Detailed feature documentation ⭐
- `CHANGELOG.md` - Version history (Updated to v1.1.0) ⭐
- `SPEC.md` - Technical specifications (Updated) ⭐
- `README.md` - Project overview (Updated) ⭐
