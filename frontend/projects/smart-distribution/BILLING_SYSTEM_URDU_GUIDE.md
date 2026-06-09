# Billing Plans System - Complete Guide (Urdu/English)

## Aapke Sawalon Ke Jawab

### Sawaal 1: Kya Owner/Admin wali plans kam karenge?
**Jawab: JI HAAN, bilkul kam karenge!**

Owner/Admin apne dashboard se:
1. ✅ Available plans dekh sakte hain
2. ✅ Free trial (1 month) start kar sakte hain
3. ✅ Paid plan select kar sakte hain
4. ✅ Payment kar sakte hain (Bank Transfer, EasyPaisa, JazzCash)
5. ✅ Payment proof upload kar sakte hain
6. ✅ Subscription status check kar sakte hain

### Sawaal 2: Kya Super Admin dashboard mein sab kuch show hoga?
**Jawab: JI HAAN, Super Admin ko sab kuch dikhega!**

Super Admin dashboard mein ye sab show hoga:
1. ✅ **Sabhi Tenants ki list** - Konsi company ne konsa plan liya
2. ✅ **Subscription Status** - TRIAL, ACTIVE, PAYMENT_REQUIRED, EXPIRED
3. ✅ **Pending Payments** - Jo payments approve hone ka wait kar rahi hain
4. ✅ **Payment Proof** - Bank transfer ki screenshots
5. ✅ **Transaction IDs** - EasyPaisa/JazzCash ke transaction numbers
6. ✅ **Revenue Tracking** - Kitna paisa aaya, kis plan se aaya
7. ✅ **Approval System** - Approve/Reject buttons

### Sawaal 3: Payment approval aur bank transfer kaise hoga?
**Jawab: Ye complete process hai:**

#### Step-by-Step Payment Flow:

**Owner ki taraf se:**
1. Owner plan select karta hai (e.g., Starter Plan - PKR 5000/month)
2. Payment method choose karta hai:
   - Bank Transfer
   - EasyPaisa
   - JazzCash
3. Payment karta hai
4. Payment proof upload karta hai (screenshot/receipt)
5. Wait karta hai approval ka

**Super Admin ki taraf se:**
1. Super Admin ko notification milti hai
2. Dashboard mein "Pending Payments" section mein dikhta hai
3. Payment details open karta hai:
   - Tenant name
   - Plan name
   - Amount (PKR 5000)
   - Payment method
   - Payment proof image
4. Apne bank account check karta hai
5. Agar paisa aa gaya hai, to "Approve" click karta hai
6. Agar paisa nahi aaya, to "Reject" click karta hai

**System automatically:**
1. ✅ Payment status update karta hai (COMPLETED)
2. ✅ Subscription activate kar deta hai (ACTIVE)
3. ✅ Owner ko access mil jata hai
4. ✅ Invoice generate hota hai
5. ✅ Revenue dashboard mein add ho jata hai
6. ✅ Super Admin ke account mein payment show hota hai

---

## Complete System Flow (Urdu/English)

### Phase 1: Super Admin - Plans Banaye

1. **Super Admin Login**
   ```
   URL: http://localhost:3004/super-admin
   ```

2. **Plans Page pe jaye**
   ```
   URL: http://localhost:3004/super-admin/plans
   ```

3. **Free Trial Plan banaye (1 month)**
   - Click "Create Plan"
   - Name: "Free Trial"
   - Description: "1 month free trial"
   - ✓ Check "This is a Free Trial Plan"
   - Trial Days: 30
   - Max Users: 5
   - Max Distributors: 3
   - Max Shops: 20
   - Features:
     ```
     Full system access
     Basic support
     All features included
     ```

4. **Paid Plans banaye**

   **Starter Plan:**
   - Name: "Starter"
   - Price: 5000 PKR
   - Billing: Monthly
   - Max Users: 10
   - Max Distributors: 5
   - Max Shops: 50

   **Professional Plan:**
   - Name: "Professional"
   - Price: 10000 PKR
   - Billing: Monthly
   - Max Users: 25
   - Max Distributors: 15
   - Max Shops: 200

   **Enterprise Plan:**
   - Name: "Enterprise"
   - Price: 25000 PKR
   - Billing: Monthly
   - Max Users: 100
   - Max Distributors: 50
   - Max Shops: 1000

---

### Phase 2: Owner/Admin - Plan Purchase Kare

1. **Owner Login kare**
   ```
   URL: http://localhost:3004/login
   ```

2. **Plans dekhe**
   ```
   URL: http://localhost:3004/billing/pricing
   ```

3. **Free Trial Start kare**
   - "Free Trial" plan pe click kare
   - "Start Free Trial" button click kare
   - System automatically:
     - Subscription create karega (status: TRIAL)
     - 30 days ka access dega
     - Trial end date set karega

4. **Paid Plan Purchase kare**
   - Koi bhi paid plan select kare (e.g., Starter)
   - Payment method choose kare:

     **Option A: Bank Transfer**
     - Super Admin ka bank account details dikhega
     - Owner apne bank se paisa transfer karega
     - Payment proof (screenshot) upload karega
     - Submit karega

     **Option B: EasyPaisa**
     - EasyPaisa number dikhega
     - Owner EasyPaisa app se payment karega
     - Transaction ID enter karega
     - Submit karega

     **Option C: JazzCash**
     - JazzCash number dikhega
     - Owner JazzCash app se payment karega
     - Transaction ID enter karega
     - Submit karega

5. **Payment Status Check kare**
   - Dashboard mein "Payment Status: PENDING" dikhega
   - Wait kare Super Admin ke approval ka

---

### Phase 3: Super Admin - Payment Approve Kare

1. **Pending Payments dekhe**
   ```
   URL: http://localhost:3004/super-admin/payments
   ```

2. **Payment Details dekhe**
   - Tenant name: "ABC Company"
   - Plan: "Starter Plan"
   - Amount: PKR 5000
   - Payment Method: "Bank Transfer"
   - Payment Proof: [Image dikhega]
   - Date: 21 March 2026

3. **Bank Account Check kare**
   - Apna bank account login kare
   - Check kare ke PKR 5000 aaya hai ya nahi
   - Transaction date match kare

4. **Approve kare**
   - Agar paisa aa gaya hai:
     - "Approve" button click kare
     - System automatically:
       - Payment status: COMPLETED
       - Subscription status: ACTIVE
       - Owner ko access mil jayega
       - Invoice generate hoga
       - Revenue mein add hoga

5. **Reject kare (agar zarurat ho)**
   - Agar paisa nahi aaya:
     - "Reject" button click kare
     - Reason enter kare: "Payment not received"
     - Owner ko notification jayegi
     - Owner phir se payment kar sakta hai

---

## Super Admin Dashboard - Kya Kya Dikhega?

### 1. Main Dashboard
```
Total Revenue:           PKR 150,000
Active Subscriptions:    15
Trial Subscriptions:     5
Pending Payments:        3
```

### 2. All Tenants List
```
Company Name    | Plan         | Status  | Expiry Date
----------------|--------------|---------|-------------
ABC Company     | Starter      | ACTIVE  | 21 Apr 2026
XYZ Business    | Professional | ACTIVE  | 25 Apr 2026
Test Company    | Free Trial   | TRIAL   | 20 Apr 2026
New Business    | -            | PENDING | -
```

### 3. Pending Payments
```
Company      | Plan    | Amount     | Method        | Action
-------------|---------|------------|---------------|--------
ABC Co.      | Starter | PKR 5,000  | Bank Transfer | [Approve] [Reject]
XYZ Co.      | Pro     | PKR 10,000 | EasyPaisa     | [Approve] [Reject]
```

### 4. Revenue Breakdown
```
Plan Name     | Subscribers | Monthly Revenue
--------------|-------------|----------------
Starter       | 8           | PKR 40,000
Professional  | 5           | PKR 50,000
Enterprise    | 2           | PKR 50,000
Total         | 15          | PKR 140,000
```

### 5. Payment History
```
Date        | Company   | Plan    | Amount     | Status
------------|-----------|---------|------------|----------
21 Mar 2026 | ABC Co.   | Starter | PKR 5,000  | COMPLETED
20 Mar 2026 | XYZ Co.   | Pro     | PKR 10,000 | COMPLETED
19 Mar 2026 | Test Co.  | Starter | PKR 5,000  | PENDING
```

---

## Bank Account Setup (Super Admin)

Super Admin ko apna bank account details system mein add karna hoga:

```
Bank Name:        HBL
Account Title:    Smart Distribution System
Account Number:   1234567890123
IBAN:            PK12HABB1234567890123
Branch:          Karachi Main Branch
```

Ye details owners ko dikhenge jab wo bank transfer karenge.

---

## Testing Checklist

### Super Admin Tests:
- [ ] Login as Super Admin
- [ ] Create Free Trial plan (1 month)
- [ ] Create Starter plan (PKR 5000)
- [ ] Create Professional plan (PKR 10000)
- [ ] Create Enterprise plan (PKR 25000)
- [ ] Edit a plan
- [ ] Deactivate a plan
- [ ] Activate a plan
- [ ] Delete a plan
- [ ] View all tenants
- [ ] View pending payments
- [ ] Approve a payment
- [ ] Reject a payment
- [ ] View revenue dashboard

### Owner/Admin Tests:
- [ ] Login as Owner
- [ ] View available plans
- [ ] Start free trial
- [ ] Use system for 30 days
- [ ] Select paid plan (Starter)
- [ ] Choose Bank Transfer
- [ ] Upload payment proof
- [ ] Check payment status (PENDING)
- [ ] Wait for approval
- [ ] Check status after approval (ACTIVE)
- [ ] Access full system
- [ ] View invoice

---

## Important URLs

```
Super Admin Dashboard:     http://localhost:3004/super-admin
Plans Management:          http://localhost:3004/super-admin/plans
Payments Approval:         http://localhost:3004/super-admin/payments
Revenue Dashboard:         http://localhost:3004/super-admin/revenue
Tenants List:             http://localhost:3004/super-admin/tenants

Owner Dashboard:           http://localhost:3004/dashboard
Billing & Plans:          http://localhost:3004/billing/pricing
Payment Status:           http://localhost:3004/billing/payment
Invoices:                 http://localhost:3004/billing/invoices
```

---

## Database Setup (Important!)

Pehle ye command run kare:

```bash
# Option 1: Automatic
npx prisma db push
npx prisma generate

# Option 2: Manual (if database connection fails)
psql $DATABASE_URL -f prisma/migrations/20260321_add_billing_plan_fields/migration.sql
```

---

## Start the System

```bash
# Windows users:
./start-billing-system.bat

# Or manually:
taskkill /F /IM node.exe
npx prisma generate
npm run dev
```

Server start hone ke baad:
```
✓ Ready on http://localhost:3004
```

---

## Summary - Kya Kya Ho Raha Hai?

### 1. Super Admin:
✅ Plans create karta hai (Free Trial + Paid Plans)
✅ Pending payments dekh sakta hai
✅ Payment proof dekh sakta hai
✅ Payments approve/reject kar sakta hai
✅ Revenue track kar sakta hai
✅ Sabhi tenants ki list dekh sakta hai
✅ Subscription status dekh sakta hai

### 2. Owner/Admin:
✅ Available plans dekh sakta hai
✅ Free trial start kar sakta hai (1 month)
✅ Paid plan purchase kar sakta hai
✅ Payment kar sakta hai (Bank/EasyPaisa/JazzCash)
✅ Payment proof upload kar sakta hai
✅ Payment status check kar sakta hai
✅ Approval ke baad full access milta hai

### 3. Payment Flow:
✅ Owner payment karta hai
✅ Super Admin ko notification milti hai
✅ Super Admin payment verify karta hai
✅ Super Admin approve karta hai
✅ System automatically subscription activate karta hai
✅ Owner ko access mil jata hai
✅ Revenue dashboard update hota hai

---

## Aapke Specific Questions Ke Jawab

### Q1: Edit, Delete, Create Plan kam nahi kar raha?
**A:** Ab sab kuch kam kar raha hai! Schema update ho gaya hai. Bas database migration run karna hai.

### Q2: Free trial 1 month ka kaise add kare?
**A:** Plan create karte waqt:
- ✓ Check "This is a Free Trial Plan"
- Trial Days: 30
- Price automatically 0 ho jayegi

### Q3: Owner/Admin plans purchase kar sakenge?
**A:** JI HAAN! Owner billing page se plans dekh kar purchase kar sakta hai.

### Q4: Super Admin ko payment dikhegi?
**A:** JI HAAN! Super Admin dashboard mein:
- Pending payments list
- Payment proof images
- Approve/Reject buttons
- Revenue tracking
- Payment history

### Q5: Bank payment kaise approve hogi?
**A:**
1. Owner bank transfer karega
2. Screenshot upload karega
3. Super Admin apna bank check karega
4. Paisa aane ke baad approve karega
5. System automatically subscription activate karega

---

## Next Steps

1. **Database migration run kare:**
   ```bash
   npx prisma db push
   ```

2. **Server start kare:**
   ```bash
   npm run dev
   ```

3. **Super Admin login kare:**
   ```
   http://localhost:3004/super-admin
   ```

4. **Plans create kare:**
   - Free Trial (1 month)
   - Starter (PKR 5000)
   - Professional (PKR 10000)
   - Enterprise (PKR 25000)

5. **Test kare:**
   - Owner se plan purchase karao
   - Payment upload karao
   - Super Admin se approve karao
   - Check karo subscription active ho gaya

---

## Support & Help

Agar koi issue aaye to:
1. Browser console check kare (F12)
2. Server logs dekhe
3. Database connection verify kare
4. Migration applied hai ya nahi check kare

**Detailed Guide:** BILLING_PLANS_SETUP_GUIDE.md
**Quick Start:** QUICK_START_BILLING.md

---

**Last Updated:** 21 March 2026
**Status:** ✅ Ready for Testing
