# System Architecture - Super Admin & Billing

## Role Hierarchy

```
┌─────────────────────────────────────────────────────────────┐
│                      SUPER_ADMIN                            │
│                   (Platform Owner)                          │
│                                                             │
│  • Manage all billing plans                                │
│  • Approve/reject subscription requests                    │
│  • View platform-wide analytics                            │
│  • Access all admin features                               │
│  • Control pricing and features                            │
└──────────────────────┬──────────────────────────────────────┘
                       │ Can access
                       ▼
┌─────────────────────────────────────────────────────────────┐
│                        ADMIN                                │
│                   (Tenant Owner)                            │
│                                                             │
│  • View available plans                                    │
│  • Purchase/upgrade subscriptions                          │
│  • Manage distributors and shops                           │
│  • View reports and analytics                              │
│  • Cannot edit billing plans                               │
└──────────────────────┬──────────────────────────────────────┘
                       │ Manages
                       ▼
┌─────────────────────────────────────────────────────────────┐
│                      MANAGER                                │
│                  (Optional Role)                            │
│                                                             │
│  • Manage distributors                                     │
│  • View reports                                            │
│  • Limited admin access                                    │
└──────────────────────┬──────────────────────────────────────┘
                       │ Supervises
                       ▼
┌─────────────────────────────────────────────────────────────┐
│                    DISTRIBUTOR                              │
│                   (Field User)                              │
│                                                             │
│  • Visit shops                                             │
│  • Record transactions                                     │
│  • Update ledgers                                          │
│  • View assigned shops                                     │
└─────────────────────────────────────────────────────────────┘
```

## Billing System Flow

```
┌──────────────────────────────────────────────────────────────┐
│                    BILLING PLANS                             │
│                  (Created by Super Admin)                    │
│                                                              │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │   Free   │  │ Starter  │  │   Plus   │  │Enterprise│   │
│  │  Rs 0    │  │ Rs 5,000 │  │ Rs 15,000│  │ Rs 50,000│   │
│  │ /month   │  │ /month   │  │ /month   │  │ /month   │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
│                                                              │
│  Features:                                                   │
│  • Max Distributors: 1, 5, 20, Unlimited                    │
│  • Max Shops: 10, 100, 500, Unlimited                       │
│  • Custom features per plan                                 │
└──────────────────────┬───────────────────────────────────────┘
                       │
                       ▼
┌──────────────────────────────────────────────────────────────┐
│                  ADMIN SELECTS PLAN                          │
│                                                              │
│  1. Admin views plans at /billing/upgrade                   │
│  2. Selects desired plan                                    │
│  3. Chooses payment method:                                 │
│     • Bank Transfer                                         │
│     • EasyPaisa                                             │
│     • JazzCash                                              │
│  4. Uploads payment proof                                   │
│  5. Submits request                                         │
└──────────────────────┬───────────────────────────────────────┘
                       │
                       ▼
┌──────────────────────────────────────────────────────────────┐
│              SUBSCRIPTION REQUEST CREATED                    │
│                   (Status: PENDING)                          │
│                                                              │
│  Database Records:                                           │
│  • Payment (PENDING)                                        │
│  • Subscription (TRIAL/PAYMENT_REQUIRED)                    │
│  • Tenant (subscriptionStatus: PAYMENT_REQUIRED)            │
└──────────────────────┬───────────────────────────────────────┘
                       │
                       ▼
┌──────────────────────────────────────────────────────────────┐
│           SUPER ADMIN RECEIVES NOTIFICATION                  │
│                                                              │
│  Dashboard shows:                                            │
│  • Pending Payments count                                   │
│  • Request details in /super-admin/requests                 │
│  • Real-time updates                                        │
└──────────────────────┬───────────────────────────────────────┘
                       │
                       ▼
┌──────────────────────────────────────────────────────────────┐
│              SUPER ADMIN REVIEWS REQUEST                     │
│                                                              │
│  Reviews:                                                    │
│  • Business name                                            │
│  • Selected plan                                            │
│  • Payment amount                                           │
│  • Payment method                                           │
│  • Transaction ID                                           │
│  • Payment proof (image/document)                           │
└──────────────────────┬───────────────────────────────────────┘
                       │
              ┌────────┴────────┐
              ▼                 ▼
┌──────────────────────┐  ┌──────────────────────┐
│      APPROVED        │  │      REJECTED        │
│                      │  │                      │
│  Updates:            │  │  Updates:            │
│  • Payment: COMPLETED│  │  • Payment: FAILED   │
│  • Subscription:     │  │  • Reason provided   │
│    ACTIVE            │  │  • Admin notified    │
│  • Tenant:           │  │                      │
│    ACTIVE            │  │  Admin can:          │
│  • activatedAt: now  │  │  • Resubmit request  │
│  • verifiedBy: SA ID │  │  • Fix payment issue │
│                      │  │  • Contact support   │
│  Admin can now:      │  │                      │
│  • Use full features │  │                      │
│  • Add distributors  │  │                      │
│  • Add shops         │  │                      │
│  • Access all limits │  │                      │
└──────────────────────┘  └──────────────────────┘
```

## API Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    API ENDPOINTS                            │
└─────────────────────────────────────────────────────────────┘

Super Admin Only:
├── POST   /api/super-admin/plans
│   └── Create new billing plan
├── PUT    /api/super-admin/plans/[id]
│   └── Update billing plan
├── PATCH  /api/super-admin/plans/[id]
│   └── Toggle plan active status
├── DELETE /api/super-admin/plans/[id]
│   └── Delete billing plan
├── GET    /api/super-admin/subscription-requests
│   └── List pending requests
└── PATCH  /api/super-admin/subscription-requests
    └── Approve/reject requests

Admin & Super Admin:
├── GET    /api/admin/billing
│   └── View all plans
└── GET    /api/billing/plans
    └── View active plans only

Admin Only:
├── POST   /api/billing/upgrade
│   └── Submit upgrade request
└── POST   /api/billing/payment
    └── Submit payment proof
```

## Database Schema

```
┌─────────────────────────────────────────────────────────────┐
│                    BillingPlan                              │
├─────────────────────────────────────────────────────────────┤
│ id                String (PK)                               │
│ name              String                                    │
│ price             Float                                     │
│ billingCycle      String (monthly/yearly)                  │
│ maxDistributors   Int (-1 = unlimited)                     │
│ maxShops          Int (-1 = unlimited)                     │
│ features          String (JSON)                            │
│ isActive          Boolean                                  │
│ trialDays         Int                                      │
│ createdAt         DateTime                                 │
│ updatedAt         DateTime                                 │
└─────────────────────┬───────────────────────────────────────┘
                      │
                      │ 1:N
                      ▼
┌─────────────────────────────────────────────────────────────┐
│                   Subscription                              │
├─────────────────────────────────────────────────────────────┤
│ id                String (PK)                               │
│ tenantId          String (FK → Tenant)                     │
│ planId            String (FK → BillingPlan)                │
│ status            SubscriptionStatus                        │
│ startDate         DateTime                                  │
│ endDate           DateTime                                  │
│ trialEndsAt       DateTime?                                │
│ isTrialUsed       Boolean                                  │
│ autoRenew         Boolean                                  │
│ paymentMethod     PaymentMethod?                           │
│ activatedAt       DateTime?                                │
│ cancelledAt       DateTime?                                │
└─────────────────────┬───────────────────────────────────────┘
                      │
                      │ 1:N
                      ▼
┌─────────────────────────────────────────────────────────────┐
│                     Payment                                 │
├─────────────────────────────────────────────────────────────┤
│ id                String (PK)                               │
│ subscriptionId    String (FK → Subscription)               │
│ tenantId          String                                    │
│ amount            Float                                     │
│ paymentMethod     PaymentMethod                            │
│ status            PaymentStatus                            │
│ transactionId     String?                                  │
│ paymentProof      String? (URL)                            │
│ paymentDetails    String? (JSON)                           │
│ paidAt            DateTime?                                │
│ verifiedAt        DateTime?                                │
│ verifiedBy        String? (Super Admin ID)                 │
│ createdAt         DateTime                                  │
│ updatedAt         DateTime                                  │
└─────────────────────────────────────────────────────────────┘
```

## Security & Permissions

```
┌─────────────────────────────────────────────────────────────┐
│                   MIDDLEWARE PROTECTION                     │
└─────────────────────────────────────────────────────────────┘

Route Pattern                    Required Role
─────────────────────────────────────────────────────────────
/super-admin/*                   SUPER_ADMIN
/api/super-admin/*               SUPER_ADMIN

/admin/*                         ADMIN or SUPER_ADMIN
/api/admin/*                     ADMIN or SUPER_ADMIN

/distributor/*                   DISTRIBUTOR
/api/distributor/*               DISTRIBUTOR

/billing/*                       ADMIN or SUPER_ADMIN
/api/billing/*                   ADMIN or SUPER_ADMIN

Public Routes:
/login                           No auth required
/api/auth/*                      No auth required
/api/health                      No auth required
```

## Activity Logging

```
All Super Admin actions are logged:

┌─────────────────────────────────────────────────────────────┐
│                    ActivityLog                              │
├─────────────────────────────────────────────────────────────┤
│ Action          │ Entity Type   │ Details                   │
├─────────────────┼───────────────┼───────────────────────────┤
│ CREATE          │ BILLING_PLAN  │ Created plan: Starter     │
│ UPDATE          │ BILLING_PLAN  │ Updated plan: Plus        │
│ DELETE          │ BILLING_PLAN  │ Deleted plan: Old Plan    │
│ APPROVE         │ PAYMENT       │ Approved payment for X    │
│ REJECT          │ PAYMENT       │ Rejected payment for Y    │
└─────────────────────────────────────────────────────────────┘

Includes:
• Timestamp
• User ID (Super Admin)
• Tenant ID
• IP Address
• User Agent
```

---

**Architecture Version**: 1.0
**Last Updated**: March 20, 2026
