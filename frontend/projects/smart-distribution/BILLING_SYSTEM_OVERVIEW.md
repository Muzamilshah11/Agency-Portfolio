# Billing & Subscription System - Complete Overview

## User Roles & Access Control

### 1. SUPER_ADMIN (Platform Owner)
**Purpose:** Manages the entire SaaS platform
**Access:**
- View all tenants
- View all payments across platform
- Manage platform-wide settings
- **Cannot:** Access individual tenant billing (redirected to /super-admin)

### 2. ADMIN (Tenant Owner / Company Owner)
**Purpose:** Pays for subscription, manages their company
**Access:**
- ✅ Full billing access (/billing)
- ✅ Upgrade/downgrade plans
- ✅ Make payments
- ✅ View invoices
- ✅ Add/manage distributors
- ✅ View usage statistics
- ✅ Admin dashboard with all features

**Billing Flow:**
1. ADMIN signs up → Gets FREE plan (trial)
2. ADMIN views /billing → Sees pricing cards
3. ADMIN selects plan (Go/Plus/Pro)
4. Request sent to DEVELOPER for approval
5. DEVELOPER approves → ADMIN makes payment
6. Subscription activated

### 3. DISTRIBUTOR (Field Worker)
**Purpose:** Works in the field, added by ADMIN
**Access:**
- ✅ Distributor dashboard (/distributor/home)
- ✅ Manage shops
- ✅ Record visits
- ✅ Update ledger
- ❌ **NO billing access** (redirected to /distributor/home)
- ❌ Cannot see pricing or payments

**Important:** Distributors don't pay anything. Their ADMIN pays for the subscription which covers all distributors.

### 4. DEVELOPER (Payment Approver)
**Purpose:** Approves payment requests from ADMINs
**Access:**
- ✅ View payment approvals (/developer/approvals)
- ✅ Approve/reject payment requests
- ✅ View payment history
- ❌ Cannot access tenant billing page (redirected to /developer)

## Billing Page Access Matrix

| Role | /billing Access | Redirect To | Can Upgrade | Can Pay |
|------|----------------|-------------|-------------|---------|
| SUPER_ADMIN | ❌ | /super-admin | ❌ | ❌ |
| ADMIN | ✅ | - | ✅ | ✅ |
| DISTRIBUTOR | ❌ | /distributor/home | ❌ | ❌ |
| DEVELOPER | ❌ | /developer | ❌ | ❌ |

## Subscription Plans

### FREE (Rs 0/month)
- Basic features
- Limited history
- Trial for new tenants

### GO (Rs 1,400/month)
- Real-time tracking
- Detailed reports
- 3 users included

### PLUS (Rs 5,700/month) - POPULAR
- Route optimization
- Multi-warehouse
- AI forecasting
- 10 users included

### PRO (Rs 49,900/month)
- Enterprise features
- API integrations
- 24/7 support
- 50+ users included

## Payment Flow

```
ADMIN (Tenant Owner)
    ↓
Selects Plan on /billing
    ↓
Request sent to DEVELOPER
    ↓
DEVELOPER approves on /developer/approvals
    ↓
ADMIN receives notification
    ↓
ADMIN makes payment via /billing/payment
    ↓
Payment methods: EasyPaisa, JazzCash, Bank Transfer
    ↓
Subscription activated
    ↓
ADMIN can now add distributors (covered in subscription)
```

## Key Features on /billing Page

### For ADMIN Users:
1. **Pricing Cards Section**
   - 4 plans displayed horizontally
   - PLUS card highlighted with purple border
   - Current plan button disabled
   - PERSONAL/BUSINESS toggle

2. **Current Subscription Details**
   - Plan name and price
   - Status badge (TRIAL, ACTIVE, PAYMENT_REQUIRED)
   - Start date, renewal date, days remaining
   - Quick payment button if payment required

3. **Usage Statistics**
   - Distributors: current/max with progress bar
   - Shops: current/max with progress bar
   - Warning when approaching limits

4. **Quick Actions**
   - View Invoices
   - Change Plan
   - Contact Support

## Middleware Protection

File: `middleware.ts`

```typescript
// Billing routes protected
if (pathname.startsWith('/billing')) {
  if (role !== 'ADMIN' && role !== 'DEVELOPER') {
    return 403 Unauthorized
  }
}
```

**Result:**
- DISTRIBUTOR trying to access /billing → 403 Error
- SUPER_ADMIN trying to access /billing → 403 Error
- Only ADMIN can access (DEVELOPER redirected in page component)

## Common Scenarios

### Scenario 1: New ADMIN Signs Up
1. Account created with FREE plan (trial)
2. Visits /billing → Sees all pricing options
3. Can upgrade immediately or use trial period

### Scenario 2: ADMIN Adds Distributor
1. ADMIN goes to /admin/distributors
2. Adds new distributor (email, name, phone)
3. Distributor gets login credentials
4. Distributor logs in → Redirected to /distributor/home
5. Distributor never sees billing (covered by ADMIN's subscription)

### Scenario 3: Subscription Expiring
1. System shows warning on /billing when < 3 days remaining
2. ADMIN can renew or upgrade
3. If expired → Status changes to PAYMENT_REQUIRED
4. ADMIN must make payment to continue

### Scenario 4: Usage Limit Reached
1. Progress bars show 80%+ usage
2. Warning message displayed
3. ADMIN can upgrade to higher plan
4. Request sent to DEVELOPER for approval

## Technical Implementation

### Client-Side Protection
```typescript
// In billing page component
useEffect(() => {
  if (session?.user?.role === 'DISTRIBUTOR') {
    router.push('/distributor/home')
  }
  if (session?.user?.role === 'DEVELOPER') {
    router.push('/developer')
  }
  if (session?.user?.role === 'SUPER_ADMIN') {
    router.push('/super-admin')
  }
}, [session])
```

### Server-Side Protection
- Middleware blocks unauthorized access
- API routes check user role
- Database queries filtered by tenantId

## Summary

**Who Pays:** Only ADMIN (tenant owner)
**Who Benefits:** ADMIN + all their distributors
**Who Approves:** DEVELOPER
**Who Manages Platform:** SUPER_ADMIN

The billing system is designed so that:
- ✅ ADMIN has full control over their subscription
- ✅ Distributors work without worrying about billing
- ✅ DEVELOPER ensures payment legitimacy
- ✅ SUPER_ADMIN oversees the entire platform

**Current Status (2026-03-19):**
- ✅ Billing page redesigned with high-fidelity UI
- ✅ Role-based access control implemented
- ✅ Proper redirects for non-ADMIN users
- ✅ Usage statistics and warnings
- ✅ Payment flow integrated
