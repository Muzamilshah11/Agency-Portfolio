# Billing System Quick Start Guide

## For Developers

### Initial Setup
1. Database is already migrated and billing plans are seeded
2. Create a Developer user account:
```sql
-- Update existing user to Developer role
UPDATE "User" SET role = 'DEVELOPER' WHERE email = 'your-email@example.com';
```

### Developer Dashboard Access
- **Approvals**: `/developer/approvals` - Review and approve/reject plan requests
- **Payments**: `/developer/payments` - Verify payment submissions

## For Owners/Admin Owners

### Subscribe to a Plan
1. Navigate to `/billing/pricing`
2. Choose a plan (starts with 7-day free trial)
3. Click "Select Plan"
4. Wait for Developer approval
5. Once approved, go to `/billing/subscription`
6. Click "Make Payment"
7. Choose payment method and submit details
8. Wait for payment verification

### Payment Methods

#### Bank Transfer
- Bank Name: Your bank name
- Account Number: Your account number
- Transaction ID: Bank transaction reference
- Optional: Upload payment proof

#### EasyPaisa
- Phone Number: Your EasyPaisa number
- Transaction ID: EasyPaisa transaction ID

#### JazzCash
- Phone Number: Your JazzCash number
- Transaction ID: JazzCash transaction ID

## Available Plans

### Monthly Plans
- **Starter**: PKR 3,000/month
  - 5 distributors, 50 shops
  - Basic features

- **Professional**: PKR 7,000/month
  - 15 distributors, 200 shops
  - Advanced features + AI chatbot

- **Enterprise**: PKR 15,000/month
  - Unlimited distributors & shops
  - All features + dedicated support

### Yearly Plans (Save 17%)
- **Starter Yearly**: PKR 30,000/year
- **Professional Yearly**: PKR 70,000/year
- **Enterprise Yearly**: PKR 150,000/year

## Subscription Status

- **TRIAL**: 7-day free trial active
- **PENDING_APPROVAL**: Waiting for Developer approval
- **ACTIVE**: Subscription is active and paid
- **EXPIRED**: Subscription has expired
- **CANCELLED**: Subscription was cancelled

## Payment Status

- **PENDING**: Payment submitted, awaiting verification
- **COMPLETED**: Payment verified and subscription activated
- **FAILED**: Payment verification failed
- **REFUNDED**: Payment was refunded

## Support

For billing issues or questions, contact your system administrator or Developer.
