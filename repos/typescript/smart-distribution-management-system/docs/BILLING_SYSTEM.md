# Billing & Subscription System

## Overview
Complete billing and subscription management system with role-based access control, Pakistani payment methods, and approval workflow.

## Features

### 1. Role-Based Access Control
- **DEVELOPER**: Full billing system access, approves plan requests, verifies payments
- **ADMIN**: Can manage billing and view subscription details
- **ADMIN_OWNER**: Can request plan changes (requires Developer approval)
- **COMPANY**: Can request plan changes (requires Developer approval)
- **DISTRIBUTOR**: No billing access

### 2. Subscription Plans
- **Starter**: PKR 3,000/month - 5 distributors, 50 shops
- **Professional**: PKR 7,000/month - 15 distributors, 200 shops
- **Enterprise**: PKR 15,000/month - Unlimited distributors & shops
- **Yearly Plans**: Available with 17% discount (2 months free)

### 3. Free Trial
- 7-day free trial for all plans
- No credit card required
- Automatic trial activation on plan selection

### 4. Payment Methods
- **Bank Transfer**: Manual verification with proof upload
- **EasyPaisa**: Pakistani mobile wallet integration
- **JazzCash**: Pakistani mobile wallet integration

### 5. Approval Workflow
1. Owner/Admin Owner selects a plan
2. Request sent to Developer for approval
3. Developer approves/rejects the request
4. Upon approval, subscription status changes to PENDING_APPROVAL
5. User makes payment
6. Developer/Admin verifies payment
7. Subscription becomes ACTIVE

## API Endpoints

### Billing Plans
- `GET /api/billing/plans` - Get all active plans
- `POST /api/billing/plans` - Create plan (Developer only)
- `GET /api/billing/plans/[id]` - Get single plan
- `PATCH /api/billing/plans/[id]` - Update plan (Developer only)

### Subscriptions
- `GET /api/billing/subscription` - Get tenant subscription
- `POST /api/billing/subscription` - Create subscription with trial
- `POST /api/billing/subscription/upgrade` - Request plan upgrade (Owner/Admin Owner)

### Payments
- `GET /api/billing/payment` - Get tenant payments
- `POST /api/billing/payment` - Create payment
- `POST /api/billing/payment/verify` - Verify payment (Admin/Developer)
- `POST /api/billing/payment/bank-transfer` - Bank transfer payment
- `POST /api/billing/payment/easypaisa` - EasyPaisa payment
- `POST /api/billing/payment/jazzcash` - JazzCash payment

### Developer Endpoints
- `GET /api/developer/approvals` - Get approval requests
- `POST /api/developer/approvals/[id]/approve` - Approve request
- `POST /api/developer/approvals/[id]/reject` - Reject request
- `GET /api/developer/payments` - Get payments for verification

## Pages

### User Pages
- `/billing/pricing` - View and select plans
- `/billing/subscription` - Manage subscription and payments

### Developer Pages
- `/developer/approvals` - Approve/reject plan requests
- `/developer/payments` - Verify payments

## Database Schema

### New Models
- **Subscription**: Tenant subscription with status, trial info, payment method
- **Payment**: Payment records with verification status
- **PlanApprovalRequest**: Plan change approval workflow
- **BillingPlan**: Updated with trial days

### New Enums
- **SubscriptionStatus**: TRIAL, ACTIVE, EXPIRED, CANCELLED, PENDING_APPROVAL
- **PaymentMethod**: BANK_TRANSFER, EASYPAISA, JAZZCASH
- **PaymentStatus**: PENDING, COMPLETED, FAILED, REFUNDED
- **ApprovalStatus**: PENDING, APPROVED, REJECTED
- **Role**: Added DEVELOPER, ADMIN_OWNER, COMPANY

## Setup Instructions

### 1. Run Database Migration
```bash
npx prisma migrate dev --name billing_system
```

### 2. Seed Billing Plans
```bash
npx ts-node scripts/seed-billing-plans.ts
```

### 3. Create Developer User
Update an existing user or create a new one with role 'DEVELOPER':
```sql
UPDATE "User" SET role = 'DEVELOPER' WHERE email = 'developer@example.com';
```

### 4. Environment Variables
No additional environment variables needed. Payment gateway integrations can be added later.

## Usage Flow

### For Owners/Admin Owners
1. Visit `/billing/pricing`
2. Select a plan
3. Request is sent to Developer
4. Wait for approval
5. Once approved, make payment via `/billing/subscription`
6. Wait for payment verification
7. Subscription becomes active

### For Developers
1. Visit `/developer/approvals` to review plan requests
2. Approve or reject requests
3. Visit `/developer/payments` to verify payments
4. Verify completed payments to activate subscriptions

### For Admins
1. View subscription details at `/billing/subscription`
2. Make payments
3. Verify payments (if Developer role is also assigned)

## Payment Integration Notes

### Current Implementation
- All payment methods create pending payment records
- Manual verification by Developer/Admin required
- Payment proof can be uploaded for bank transfers

### Future Enhancements
- Integrate with EasyPaisa API for automatic verification
- Integrate with JazzCash API for automatic verification
- Add webhook handlers for payment gateway callbacks
- Implement automatic subscription renewal
- Add payment retry logic for failed payments

## Security Features
- Role-based access control at middleware level
- Payment verification requires Developer/Admin role
- Plan approval requires Developer role
- All payment data stored securely
- Transaction IDs tracked for audit trail

## Testing Checklist
- [ ] Create billing plans via seed script
- [ ] Test plan selection as Owner/Admin Owner
- [ ] Test approval workflow as Developer
- [ ] Test payment submission (all methods)
- [ ] Test payment verification
- [ ] Test subscription activation
- [ ] Test trial period expiration
- [ ] Test role-based access restrictions
