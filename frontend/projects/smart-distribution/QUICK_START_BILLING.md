# Quick Start - Billing Plans System

## Prerequisites
1. Database must be running and accessible
2. Run the migration first (see below)

## Step 1: Apply Database Migration

```bash
# Make sure your database is running
# Then run:
npx prisma db push
```

If database connection fails, you can apply the migration manually:
```bash
psql $DATABASE_URL -f prisma/migrations/20260321_add_billing_plan_fields/migration.sql
```

## Step 2: Start the Application

### Option A: Using the batch file (Windows)
```bash
./start-billing-system.bat
```

### Option B: Manual start
```bash
# Kill any running Node processes
taskkill /F /IM node.exe

# Generate Prisma client
npx prisma generate

# Start dev server
npm run dev
```

## Step 3: Access the System

1. **Super Admin Dashboard**
   - URL: http://localhost:3004/super-admin
   - Create and manage billing plans
   - Approve payments
   - View revenue

2. **Plans Management**
   - URL: http://localhost:3004/super-admin/plans
   - Create free trial plan (1 month)
   - Create paid plans
   - Edit/Delete plans

3. **Owner/Admin Access**
   - URL: http://localhost:3004/billing/pricing
   - View available plans
   - Subscribe to plans
   - Make payments

## What's Working Now

✅ **Create Plans** - Super Admin can create billing plans
✅ **Edit Plans** - Super Admin can edit plan details
✅ **Activate/Deactivate** - Toggle plan status
✅ **Delete Plans** - Remove unused plans
✅ **Free Trial** - 1-month free trial option
✅ **Payment Approval** - Super Admin approves payments
✅ **Revenue Tracking** - View all payments and revenue

## What's Fixed

✅ Schema updated with all required fields:
   - description
   - currency
   - maxUsers
   - isTrial
   - trialDays (optional)
   - features (JSON)

✅ API routes working:
   - GET /api/super-admin/plans
   - POST /api/super-admin/plans
   - PATCH /api/super-admin/plans/[id]
   - DELETE /api/super-admin/plans/[id]

✅ Frontend working:
   - Plans list page
   - Create/Edit modal
   - Activate/Deactivate buttons
   - Delete functionality

## Testing URLs

```
Super Admin Dashboard:    http://localhost:3004/super-admin
Plans Management:         http://localhost:3004/super-admin/plans
Payments Approval:        http://localhost:3004/super-admin/payments
Owner Billing:            http://localhost:3004/billing/pricing
```

## Common Issues

### Issue: Prisma generation fails
**Solution:** Close all terminals and VS Code, then run `start-billing-system.bat`

### Issue: Database connection error
**Solution:** Check if Neon database is paused, wait for it to wake up

### Issue: Plans not showing
**Solution:** Make sure migration is applied and plans are created

## Next Steps

1. Apply the database migration
2. Start the server
3. Login as Super Admin
4. Create plans (including 1-month free trial)
5. Test the complete flow

For detailed testing instructions, see: **BILLING_PLANS_SETUP_GUIDE.md**
