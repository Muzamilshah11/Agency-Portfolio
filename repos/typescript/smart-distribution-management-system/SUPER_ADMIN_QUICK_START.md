# Super Admin Quick Start Guide

## 🚀 Getting Started

### Step 1: Login as Super Admin
1. Navigate to `/login`
2. Enter credentials:
   - Email: `superadmin@sdms.com`
   - Password: `superadmin123`
3. You'll be redirected to `/super-admin` dashboard

### Step 2: Create Billing Plans
1. Go to `/super-admin/plans`
2. Click "Add New Plan"
3. Fill in plan details:
   ```
   Plan Name: Starter
   Price: 5000
   Billing Cycle: monthly
   Max Distributors: 5
   Max Shops: 100
   Features: Basic reporting, Email support, 5 users
   ```
4. Click "Create Plan"
5. Plan is now available for admins to purchase

### Step 3: Manage Subscription Requests
1. Admin purchases a plan from `/billing/upgrade`
2. Request appears at `/super-admin/requests`
3. Click "Review" on any request
4. Review payment details and proof
5. Click "Approve" to activate subscription
6. Or click "Reject" with a reason

## 📋 Super Admin Routes

| Route | Description |
|-------|-------------|
| `/super-admin` | Main dashboard with stats |
| `/super-admin/plans` | Manage billing plans |
| `/super-admin/requests` | Review subscription requests |
| `/super-admin/tenants` | View all tenants |
| `/super-admin/payments` | Payment history |

## 🔐 Access Control

### Super Admin Can:
- ✅ Create, edit, delete billing plans
- ✅ Activate/deactivate plans
- ✅ Approve/reject subscription requests
- ✅ View all tenants and their subscriptions
- ✅ Access all admin features
- ✅ View platform-wide analytics

### Admin Can:
- ✅ View available billing plans
- ✅ Purchase/upgrade subscriptions
- ✅ Submit payment proof
- ❌ Cannot edit billing plans
- ❌ Cannot access super admin dashboard

## 💡 Common Tasks

### Creating a New Plan
```
1. Go to /super-admin/plans
2. Click "Add New Plan"
3. Enter details
4. Click "Create Plan"
```

### Approving a Subscription
```
1. Go to /super-admin/requests
2. Find pending request
3. Click "Review"
4. Verify payment details
5. Click "Approve"
```

### Editing a Plan
```
1. Go to /super-admin/plans
2. Find the plan
3. Click "Edit"
4. Update details
5. Click "Update Plan"
```

### Deactivating a Plan
```
1. Go to /super-admin/plans
2. Find the plan
3. Click "Deactivate"
4. Plan hidden from admins but existing subscriptions continue
```

## 🔄 Workflow

### Admin Subscription Flow:
```
Admin → Selects Plan → Submits Payment
    ↓
Super Admin Notified
    ↓
Super Admin Reviews → Approves/Rejects
    ↓
Admin Subscription Activated/Notified
```

## 📊 Dashboard Metrics

The super admin dashboard shows:
- **Total Tenants**: All registered businesses
- **Active Tenants**: Businesses with active subscriptions
- **Monthly Revenue**: Current month's revenue
- **Pending Payments**: Requests awaiting approval
- **Active Subscriptions**: Currently active subscriptions
- **Trial Tenants**: Businesses on trial period

## 🛠️ Troubleshooting

### Cannot Delete Plan
- **Issue**: Plan has active subscriptions
- **Solution**: Deactivate plan instead, or wait for subscriptions to expire

### Request Not Showing
- **Issue**: Payment status not PENDING
- **Solution**: Check payment status in database

### Admin Cannot See Plan
- **Issue**: Plan is deactivated
- **Solution**: Activate the plan from `/super-admin/plans`

## 📝 Best Practices

1. **Always review payment proof** before approving
2. **Provide clear rejection reasons** to help admins
3. **Don't delete plans** with active subscriptions
4. **Use descriptive plan names** (Starter, Professional, Enterprise)
5. **Set realistic limits** for distributors and shops
6. **Keep features list clear** and concise

## 🔗 Related Documentation

- Full implementation details: `SUPER_ADMIN_IMPLEMENTATION.md`
- API documentation: `API_DOCUMENTATION.md`
- Database schema: `DATABASE.md`

---

**Last Updated:** March 20, 2026
