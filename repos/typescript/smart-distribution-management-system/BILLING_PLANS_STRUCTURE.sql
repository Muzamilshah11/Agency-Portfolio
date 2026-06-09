-- Super Admin Billing Plans Setup
-- Run this after logging in as Super Admin

-- This file contains the plan structure for reference
-- You'll create these through the UI at: http://localhost:3004/super-admin/plans

/*
=================================================================
PLAN 1: FREE TRIAL (1 Month)
=================================================================
*/
Name: Free Trial
Description: 1 month free trial to test all features
Price: 0 (automatic)
Currency: PKR
Billing Cycle: Monthly
✓ This is a Free Trial Plan
Trial Days: 30
Max Users: 3
Max Distributors: 2
Max Shops: 10

Features:
Basic shop management
Distributor tracking
Visit recording
Ledger management
Basic reports
Email support

/*
=================================================================
PLAN 2: STARTER PLAN (Monthly) - Rs 2000
=================================================================
*/
Name: Starter (Monthly)
Description: Perfect for small businesses just getting started
Price: 2000
Currency: PKR
Billing Cycle: MONTHLY
Max Users: 5
Max Distributors: 5
Max Shops: 50

Features:
All Free Trial features
Advanced shop management
Real-time distributor tracking
Complete ledger system
Basic analytics dashboard
Priority email support
Mobile app access

Note: NO AI Chatbot, NO Advanced Analytics

/*
=================================================================
PLAN 3: BUSINESS PLAN (Monthly) - Rs 5000
=================================================================
*/
Name: Business (Monthly)
Description: For growing businesses with advanced needs
Price: 5000
Currency: PKR
Billing Cycle: MONTHLY
Max Users: 15
Max Distributors: 15
Max Shops: 200

Features:
All Starter features
AI-Powered Chatbot
Advanced Analytics Dashboard
Custom Reports
Data Export (Excel/PDF)
Route optimization
Inventory tracking
SMS notifications
Priority support (24/7)
API access

/*
=================================================================
PLAN 4: ENTERPRISE PLAN (Monthly) - Rs 10000
=================================================================
*/
Name: Enterprise (Monthly)
Description: Unlimited scale for large organizations
Price: 10000
Currency: PKR
Billing Cycle: MONTHLY
Max Users: 50
Max Distributors: 50
Max Shops: 1000

Features:
All Business features
Unlimited users (up to 50)
Advanced AI Chatbot with custom training
Real-time analytics
Custom integrations
Dedicated account manager
White-label options
Multi-location support
Advanced security features
Custom workflows
Dedicated support (24/7)
On-premise deployment option

/*
=================================================================
PLAN 5: STARTER PLAN (Yearly) - Rs 20000 (Save Rs 4000!)
=================================================================
*/
Name: Starter (Yearly)
Description: Annual plan with 2 months free - Best for small businesses
Price: 20000
Currency: PKR
Billing Cycle: YEARLY
Max Users: 5
Max Distributors: 5
Max Shops: 50

Features:
All Starter Monthly features
2 months FREE (Rs 24000 → Rs 20000)
Annual priority support
Free feature updates
Quarterly business review

Note: NO AI Chatbot, NO Advanced Analytics

/*
=================================================================
PLAN 6: BUSINESS PLAN (Yearly) - Rs 50000 (Save Rs 10000!)
=================================================================
*/
Name: Business (Yearly)
Description: Annual plan with 2 months free - Best for growing businesses
Price: 50000
Currency: PKR
Billing Cycle: YEARLY
Max Users: 15
Max Distributors: 15
Max Shops: 200

Features:
All Business Monthly features
2 months FREE (Rs 60000 → Rs 50000)
AI-Powered Chatbot
Advanced Analytics Dashboard
Annual priority support
Free feature updates
Quarterly business review
Custom training session

/*
=================================================================
PLAN 7: ENTERPRISE PLAN (Yearly) - Rs 100000 (Save Rs 20000!)
=================================================================
*/
Name: Enterprise (Yearly)
Description: Annual plan with 2 months free - Best for large organizations
Price: 100000
Currency: PKR
Billing Cycle: YEARLY
Max Users: 50
Max Distributors: 50
Max Shops: 1000

Features:
All Enterprise Monthly features
2 months FREE (Rs 120000 → Rs 100000)
Unlimited everything
Advanced AI with custom training
Dedicated account manager
White-label solution
Annual priority support
Free feature updates
Monthly business review
Custom development hours included
On-site training

/*
=================================================================
PRICING SUMMARY
=================================================================

FREE TRIAL:
- 1 Month: FREE (30 days trial)

MONTHLY PLANS:
- Starter:     Rs 2,000/month  (No AI, Basic Analytics)
- Business:    Rs 5,000/month  (AI Chatbot, Advanced Analytics)
- Enterprise:  Rs 10,000/month (Everything Unlimited)

YEARLY PLANS (Save 2 months!):
- Starter:     Rs 20,000/year  (Save Rs 4,000)
- Business:    Rs 50,000/year  (Save Rs 10,000)
- Enterprise:  Rs 100,000/year (Save Rs 20,000)

=================================================================
FEATURE COMPARISON
=================================================================

                    Free Trial  Starter  Business  Enterprise
Users               3           5        15        50
Distributors        2           5        15        50
Shops               10          50       200       1000
AI Chatbot          ❌          ❌       ✅        ✅
Advanced Analytics  ❌          ❌       ✅        ✅
Basic Analytics     ✅          ✅       ✅        ✅
API Access          ❌          ❌       ✅        ✅
White-label         ❌          ❌       ❌        ✅
Dedicated Support   ❌          ❌       ✅        ✅
Custom Integration  ❌          ❌       ❌        ✅

=================================================================
*/
