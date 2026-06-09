# Billing Plans Setup & Testing Guide

## Overview
This guide covers the complete billing plans system including free trial functionality, plan management, and payment flow.

## Database Migration Required

### Step 1: Run the Migration
Before testing, you need to apply the database migration:

```bash
# Option 1: Using the migration file
psql $DATABASE_URL -f prisma/migrations/20260321_add_billing_plan_fields/migration.sql

# Option 2: Using Prisma (when database is available)
npx prisma db push
npx prisma generate
```

### What the Migration Does:
- Adds `description` field (for plan details)
- Adds `currency` field (PKR, USD, etc.)
- Adds `maxUsers` field (user limit per plan)
- Adds `isTrial` field (marks free trial plans)
- Changes `features` from String to JSON
- Makes `trialDays` optional (only for trial plans)

---

## System Architecture

### 1. **Super Admin Role** (Plan Management)
**Access:** `/super-admin/plans`

**Capabilities:**
- ✅ Create new billing plans (paid or free trial)
- ✅ Edit existing plans
- ✅ Activate/Deactivate plans
- ✅ Delete plans (if no active subscriptions)
- ✅ View all plans with subscription counts

**Free Trial Plan Features:**
- Set `isTrial = true`
- Price automatically set to 0
- Specify trial duration (e.g., 30 days)
- Users can test the system before purchasing

---

### 2. **Owner/Admin Role** (Plan Selection & Payment)
**Access:** `/billing/pricing` or tenant billing pages

**Capabilities:**
- View available active plans
- Select a plan to subscribe
- Choose payment method:
  - Bank Transfer
  - EasyPaisa
  - JazzCash
- Upload payment proof
- Track subscription status

---

### 3. **Payment Flow**

```
Owner selects plan
    ↓
Choose payment method
    ↓
Make payment & upload proof
    ↓
Payment status: PENDING
    ↓
Super Admin reviews payment
    ↓
Super Admin approves/rejects
    ↓
If approved: Subscription ACTIVE
If rejected: Payment FAILED
```

---

## Testing Instructions

### Phase 1: Super Admin - Create Plans

1. **Login as Super Admin**
   ```
   URL: http://localhost:3004/super-admin
   Email: superadmin@example.com
   Password: [your super admin password]
   ```

2. **Navigate to Plans**
   - Click "Subscription Plans" or go to `/super-admin/plans`

3. **Create Free Trial Plan**
   - Click "Create Plan"
   - Fill in:
     - Name: "Free Trial"
     - Description: "30-day free trial with full features"
     - Check "This is a Free Trial Plan" ✓
     - Trial Duration: 30 days
     - Max Users: 5
     - Max Distributors: 3
     - Max Shops: 20
     - Features (one per line):
       ```
       Full system access
       Basic support
       All core features
       ```
   - Click "Create Plan"

4. **Create Paid Plans**

   **Starter Plan:**
   - Name: "Starter"
   - Description: "Perfect for small businesses"
   - Price: 5000
   - Currency: PKR
   - Billing Cycle: Monthly
   - Max Users: 10
   - Max Distributors: 5
   - Max Shops: 50
   - Features:
     ```
     Advanced Analytics
     Priority Support
     Custom Branding
     Mobile App Access
     ```

   **Professional Plan:**
   - Name: "Professional"
   - Description: "For growing businesses"
   - Price: 10000
   - Currency: PKR
   - Billing Cycle: Monthly
   - Max Users: 25
   - Max Distributors: 15
   - Max Shops: 200
   - Features:
     ```
     Everything in Starter
     Advanced Reporting
     API Access
     Dedicated Support
     Multi-location Support
     ```

   **Enterprise Plan:**
   - Name: "Enterprise"
   - Description: "Unlimited scale for large organizations"
   - Price: 25000
   - Currency: PKR
   - Billing Cycle: Monthly
   - Max Users: 100
   - Max Distributors: 50
   - Max Shops: 1000
   - Features:
     ```
     Everything in Professional
     Unlimited Users
     Custom Integrations
     24/7 Premium Support
     White-label Solution
     ```

5. **Test Plan Actions**
   - ✅ Edit a plan (click Edit icon)
   - ✅ Deactivate a plan (click Deactivate)
   - ✅ Activate it again
   - ✅ Try to delete a plan

---

### Phase 2: Owner/Admin - Subscribe to Plan

1. **Create a New Tenant (or use existing)**
   ```
   URL: http://localhost:3004/onboarding
   ```
   - Register a new business
   - Complete onboarding

2. **Login as Owner/Admin**
   ```
   URL: http://localhost:3004/login
   Email: [your owner email]
   Password: [your password]
   ```

3. **View Available Plans**
   - Navigate to billing section
   - Or go to: `/billing/pricing`
   - You should see all active plans (including Free Trial)

4. **Subscribe to Free Trial**
   - Click "Start Free Trial" on the Free Trial plan
   - System should:
     - Create subscription with status: TRIAL
     - Set trial end date (30 days from now)
     - Allow full access to the system

5. **Test System During Trial**
   - Add distributors (up to limit)
   - Add shops (up to limit)
   - Use all features
   - Check trial expiry countdown

6. **Upgrade to Paid Plan**
   - After trial or during trial
   - Select a paid plan (e.g., "Starter")
   - Choose payment method:
     - **Bank Transfer:** Upload payment proof image
     - **EasyPaisa:** Enter transaction ID
     - **JazzCash:** Enter transaction ID
   - Submit payment

---

### Phase 3: Super Admin - Payment Approval

1. **View Pending Payments**
   ```
   URL: http://localhost:3004/super-admin/payments
   ```
   - See all pending payment requests
   - View payment details:
     - Tenant name
     - Plan selected
     - Amount
     - Payment method
     - Payment proof (if bank transfer)
     - Transaction ID (if EasyPaisa/JazzCash)

2. **Approve Payment**
   - Review payment proof/transaction
   - Click "Approve"
   - System should:
     - Update payment status: COMPLETED
     - Update subscription status: ACTIVE
     - Set subscription start/end dates
     - Send confirmation to tenant

3. **Reject Payment**
   - If payment is invalid
   - Click "Reject"
   - Add rejection reason
   - System should:
     - Update payment status: FAILED
     - Notify tenant
     - Allow tenant to retry payment

---

## Super Admin Dashboard - What You'll See

### 1. All Tenants with Subscription Status
When an owner/admin purchases a plan, the Super Admin dashboard shows:
- ✅ Tenant business name
- ✅ Current subscription plan
- ✅ Subscription status (TRIAL, ACTIVE, PAYMENT_REQUIRED, EXPIRED)
- ✅ Trial end date (if on trial)
- ✅ Subscription end date
- ✅ Payment history

### 2. Pending Payment Approvals
- ✅ List of all pending payments requiring approval
- ✅ Payment proof images (for bank transfers)
- ✅ Transaction IDs (for EasyPaisa/JazzCash)
- ✅ Approve/Reject buttons
- ✅ Payment amount and plan details

### 3. Revenue & Analytics
- ✅ Total revenue from all subscriptions
- ✅ Monthly recurring revenue (MRR)
- ✅ Revenue breakdown by plan
- ✅ Active vs trial subscriptions count
- ✅ Conversion rate (trial → paid)

### 4. Payment Tracking
Once payment is approved:
- ✅ Payment status changes to COMPLETED
- ✅ Money is marked as received
- ✅ Subscription activates automatically
- ✅ Tenant gets full access to their plan features
- ✅ Invoice is generated
- ✅ Payment appears in revenue reports

---

## How Payment Approval Works

### Bank Transfer Approval Process:
```
1. Owner uploads payment screenshot/receipt
   ↓
2. Super Admin sees notification in dashboard
   ↓
3. Super Admin opens payment details
   ↓
4. Super Admin views uploaded proof
   ↓
5. Super Admin checks their bank account
   ↓
6. If money received → Click "Approve"
   ↓
7. System automatically:
   - Updates payment status to COMPLETED
   - Activates subscription
   - Grants access to tenant
   - Generates invoice
   - Adds to revenue tracking
```

### EasyPaisa/JazzCash Approval Process:
```
1. Owner makes payment via mobile app
   ↓
2. Owner enters transaction ID in system
   ↓
3. Super Admin sees pending payment
   ↓
4. Super Admin verifies transaction ID
   ↓
5. Super Admin approves payment
   ↓
6. System activates subscription
```

---

## Testing Checklist

### Super Admin Tests:
- [ ] Create free trial plan (1 month)
- [ ] Create multiple paid plans
- [ ] Edit plan details
- [ ] Activate/deactivate plans
- [ ] Delete unused plan
- [ ] View all plans with subscription counts
- [ ] View pending payments
- [ ] Approve a payment
- [ ] Reject a payment
- [ ] View revenue dashboard
- [ ] View subscription analytics
- [ ] See all tenants with their plans

### Owner/Admin Tests:
- [ ] View available plans
- [ ] Start free trial
- [ ] Use system during trial
- [ ] See trial expiry warning
- [ ] Select paid plan
- [ ] Make payment (bank transfer)
- [ ] Upload payment proof
- [ ] Check payment status
- [ ] Receive approval notification
- [ ] Access system after approval
- [ ] View invoice

---

## API Endpoints

### Super Admin Endpoints:
```
GET    /api/super-admin/plans              # List all plans
POST   /api/super-admin/plans              # Create plan
PATCH  /api/super-admin/plans/[id]         # Update plan
DELETE /api/super-admin/plans/[id]         # Delete plan

GET    /api/super-admin/payments           # List all payments
PATCH  /api/super-admin/payments/[id]      # Approve/reject payment

GET    /api/super-admin/subscriptions      # List all subscriptions
GET    /api/super-admin/revenue            # Revenue analytics
```

### Tenant Endpoints:
```
GET    /api/billing/plans                  # List active plans
POST   /api/billing/subscription           # Create subscription
POST   /api/billing/payment                # Submit payment
GET    /api/billing/payment/status         # Check payment status
GET    /api/billing/invoices               # List invoices
```

---

## Troubleshooting

### Issue: Plans not showing
**Solution:** Check if plans are marked as `isActive: true`

### Issue: Payment not appearing in Super Admin
**Solution:** Check payment status in database, ensure it's PENDING

### Issue: Subscription not activating after approval
**Solution:** Check subscription status, verify payment is linked correctly

### Issue: Can't delete plan
**Solution:** Ensure no active subscriptions are using this plan

---

## Important Notes

1. **Free Trial (1 Month)**
   - When creating a trial plan, set `trialDays = 30`
   - Price is automatically 0
   - Users get full access for 30 days
   - After 30 days, they must upgrade to paid plan

2. **Payment Approval is Manual**
   - Super Admin must manually approve all payments
   - This ensures payment verification
   - Prevents fraud and invalid payments
   - Gives control over subscription activation

3. **Revenue Tracking**
   - All approved payments appear in Super Admin dashboard
   - Revenue is tracked per plan
   - Monthly recurring revenue (MRR) is calculated
   - Payment history is maintained

4. **Bank Account Setup**
   - Super Admin should configure bank account details
   - This info is shown to owners during payment
   - Owners transfer money to this account
   - Super Admin verifies and approves

---

**Last Updated:** March 21, 2026
**Version:** 1.0.0
