# 🚀 Server Running - Testing URLs

## ✅ Server Status: RUNNING
- **Local URL**: http://localhost:3001
- **Network URL**: http://10.64.77.251:3001
- **Status**: Ready for testing

---

## 🔐 Login Credentials

### Super Admin (Platform Owner)
```
Email:    superadmin@sdms.com
Password: superadmin123
```

### Admin (Tenant Owner)
```
Email:    admin@sdms.com
Password: admin123
```

### Distributor (Field User)
```
Email:    distributor@sdms.com
Password: dist123
```

---

## 🌐 Testing URLs

### 1. Login Page
**URL**: http://localhost:3001/login
- Test all three user logins here

### 2. Super Admin Routes
**Dashboard**: http://localhost:3001/super-admin
- View platform statistics
- Quick access to all management areas

**Manage Plans**: http://localhost:3001/super-admin/plans
- Create new billing plans
- Edit existing plans
- Activate/Deactivate plans
- Delete plans

**Subscription Requests**: http://localhost:3001/super-admin/requests
- View pending subscription requests
- Approve/Reject requests
- Review payment details

**Tenants**: http://localhost:3001/super-admin/tenants
- View all registered tenants

**Payments**: http://localhost:3001/super-admin/payments
- View payment history

### 3. Admin Routes
**Dashboard**: http://localhost:3001/admin
- Admin dashboard

**View Plans**: http://localhost:3001/billing/upgrade
- View available billing plans
- Purchase/upgrade subscription

**Billing**: http://localhost:3001/billing
- View current subscription

**Invoices**: http://localhost:3001/billing/invoices
- View invoices

### 4. Distributor Routes
**Dashboard**: http://localhost:3001/distributor
- Distributor dashboard

---

## 🧪 Testing Steps

### Test 1: Super Admin Login & Dashboard
1. Go to: http://localhost:3001/login
2. Login with: superadmin@sdms.com / superadmin123
3. Should redirect to: http://localhost:3001/super-admin
4. ✅ Check if dashboard shows statistics

### Test 2: Create Billing Plan
1. Go to: http://localhost:3001/super-admin/plans
2. Click "Add New Plan"
3. Fill in:
   - Name: Starter
   - Price: 5000
   - Billing Cycle: monthly
   - Max Distributors: 5
   - Max Shops: 100
   - Features: Basic reporting, Email support, 5 users
4. Click "Create Plan"
5. ✅ Plan should appear in the list

### Test 3: Admin Purchase Flow
1. Logout from super admin
2. Login as: admin@sdms.com / admin123
3. Go to: http://localhost:3001/billing/upgrade
4. Select the "Starter" plan
5. Choose payment method (Bank Transfer)
6. Upload payment proof (any image)
7. Submit request
8. ✅ Request should be created

### Test 4: Super Admin Approval
1. Logout from admin
2. Login as: superadmin@sdms.com / superadmin123
3. Go to: http://localhost:3001/super-admin/requests
4. Click "Review" on the pending request
5. Click "Approve"
6. ✅ Request should be approved

### Test 5: Verify Admin Subscription
1. Logout from super admin
2. Login as: admin@sdms.com / admin123
3. Go to: http://localhost:3001/billing
4. ✅ Subscription should show as ACTIVE

---

## 📱 Quick Access Links

### For Super Admin Testing:
- Login: http://localhost:3001/login
- Dashboard: http://localhost:3001/super-admin
- Plans: http://localhost:3001/super-admin/plans
- Requests: http://localhost:3001/super-admin/requests

### For Admin Testing:
- Login: http://localhost:3001/login
- Upgrade: http://localhost:3001/billing/upgrade
- Billing: http://localhost:3001/billing

---

## 🔍 What to Check

### Super Admin Dashboard:
- [ ] Total Tenants count
- [ ] Monthly Revenue
- [ ] Active Subscriptions
- [ ] Pending Payments
- [ ] Recent Tenants list

### Plans Management:
- [ ] Create plan button works
- [ ] Form validation works
- [ ] Plans display correctly
- [ ] Edit button works
- [ ] Activate/Deactivate works
- [ ] Delete button works (with validation)

### Subscription Requests:
- [ ] Pending requests show up
- [ ] Review modal opens
- [ ] Payment details visible
- [ ] Approve button works
- [ ] Reject button works (with reason)
- [ ] Real-time updates

### Admin Experience:
- [ ] Can view plans
- [ ] Can select plan
- [ ] Can submit payment
- [ ] Cannot access super admin routes
- [ ] Subscription activates after approval

---

## 🐛 Common Issues & Fixes

### Issue: Cannot login
**Fix**: Make sure database is seeded
```bash
npm run db:seed
```

### Issue: Routes not accessible
**Fix**: Check if server is running on port 3001
```bash
Server should show: http://localhost:3001
```

### Issue: Plans not showing
**Fix**: Create plans first as super admin at /super-admin/plans

### Issue: Request not appearing
**Fix**: Make sure admin submitted payment from /billing/upgrade

---

## 📊 Server Logs

Server is running and ready at:
- **Local**: http://localhost:3001
- **Network**: http://10.64.77.251:3001

To stop server: Press Ctrl+C in terminal

---

## ✅ Ready for Testing!

**Start Here**: http://localhost:3001/login

Login as Super Admin first to create billing plans, then test the complete workflow!

---

**Last Updated**: March 20, 2026 - 06:37 AM
**Status**: ✅ Server Running & Ready
