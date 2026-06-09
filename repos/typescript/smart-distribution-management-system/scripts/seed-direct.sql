-- Direct SQL to create users and billing plans
-- Run this in your database

-- 1. Create Super Admin Tenant (if not exists)
INSERT INTO "Tenant" (id, "businessName", "businessType", slug, "subscriptionStatus", "isActive", "createdAt", "updatedAt")
VALUES (
  'super-admin-tenant-001',
  'Super Admin Platform',
  'Platform Management',
  'super-admin',
  'ACTIVE',
  true,
  NOW(),
  NOW()
)
ON CONFLICT (slug) DO NOTHING;

-- 2. Create Super Admin User (if not exists)
-- Password: superadmin123 (bcrypt hash)
INSERT INTO "User" (id, email, password, name, role, "tenantId", "createdAt", "updatedAt")
VALUES (
  'super-admin-user-001',
  'superadmin@sdms.com',
  '$2a$10$YourHashedPasswordHere',
  'Super Admin',
  'SUPER_ADMIN',
  'super-admin-tenant-001',
  NOW(),
  NOW()
)
ON CONFLICT (email) DO UPDATE SET
  password = '$2a$10$YourHashedPasswordHere',
  role = 'SUPER_ADMIN';

-- 3. Create Admin Tenant (if not exists)
INSERT INTO "Tenant" (id, "businessName", "businessType", slug, "subscriptionStatus", "isActive", "createdAt", "updatedAt")
VALUES (
  'demo-tenant-001',
  'Demo Business',
  'Wholesale',
  'demo-business',
  'TRIAL',
  true,
  NOW(),
  NOW()
)
ON CONFLICT (slug) DO NOTHING;

-- 4. Create Admin User (if not exists)
-- Password: admin123 (bcrypt hash)
INSERT INTO "User" (id, email, password, name, role, "tenantId", "createdAt", "updatedAt")
VALUES (
  'admin-user-001',
  'admin@sdms.com',
  '$2a$10$YourHashedPasswordHere',
  'Admin User',
  'ADMIN',
  'demo-tenant-001',
  NOW(),
  NOW()
)
ON CONFLICT (email) DO UPDATE SET
  password = '$2a$10$YourHashedPasswordHere';

-- 5. Create Billing Plans
INSERT INTO "BillingPlan" (id, name, description, price, currency, "billingCycle", "maxUsers", "maxDistributors", "maxShops", features, "isActive", "isTrial", "trialDays", "createdAt", "updatedAt")
VALUES
-- Free Trial
('plan-free-trial', 'Free Trial', '1 month free trial to test all features', 0, 'PKR', 'MONTHLY', 3, 2, 10,
'["Basic shop management","Distributor tracking","Visit recording","Ledger management","Basic reports","Email support"]'::jsonb,
true, true, 30, NOW(), NOW()),

-- Starter Monthly
('plan-starter-monthly', 'Starter (Monthly)', 'Perfect for small businesses just getting started', 2000, 'PKR', 'MONTHLY', 5, 5, 50,
'["All Free Trial features","Advanced shop management","Real-time distributor tracking","Complete ledger system","Basic analytics dashboard","Priority email support","Mobile app access"]'::jsonb,
true, false, NULL, NOW(), NOW()),

-- Business Monthly
('plan-business-monthly', 'Business (Monthly)', 'For growing businesses with advanced needs', 5000, 'PKR', 'MONTHLY', 15, 15, 200,
'["All Starter features","AI-Powered Chatbot","Advanced Analytics Dashboard","Custom Reports","Data Export (Excel/PDF)","Route optimization","Inventory tracking","SMS notifications","Priority support (24/7)","API access"]'::jsonb,
true, false, NULL, NOW(), NOW()),

-- Enterprise Monthly
('plan-enterprise-monthly', 'Enterprise (Monthly)', 'Unlimited scale for large organizations', 10000, 'PKR', 'MONTHLY', 50, 50, 1000,
'["All Business features","Unlimited users (up to 50)","Advanced AI Chatbot with custom training","Real-time analytics","Custom integrations","Dedicated account manager","White-label options","Multi-location support","Advanced security features","Custom workflows","Dedicated support (24/7)","On-premise deployment option"]'::jsonb,
true, false, NULL, NOW(), NOW()),

-- Starter Yearly
('plan-starter-yearly', 'Starter (Yearly)', 'Annual plan with 2 months free - Best for small businesses', 20000, 'PKR', 'YEARLY', 5, 5, 50,
'["All Starter Monthly features","2 months FREE (Save Rs 4,000)","Annual priority support","Free feature updates","Quarterly business review"]'::jsonb,
true, false, NULL, NOW(), NOW()),

-- Business Yearly
('plan-business-yearly', 'Business (Yearly)', 'Annual plan with 2 months free - Best for growing businesses', 50000, 'PKR', 'YEARLY', 15, 15, 200,
'["All Business Monthly features","2 months FREE (Save Rs 10,000)","AI-Powered Chatbot","Advanced Analytics Dashboard","Annual priority support","Free feature updates","Quarterly business review","Custom training session"]'::jsonb,
true, false, NULL, NOW(), NOW()),

-- Enterprise Yearly
('plan-enterprise-yearly', 'Enterprise (Yearly)', 'Annual plan with 2 months free - Best for large organizations', 100000, 'PKR', 'YEARLY', 50, 50, 1000,
'["All Enterprise Monthly features","2 months FREE (Save Rs 20,000)","Unlimited everything","Advanced AI with custom training","Dedicated account manager","White-label solution","Annual priority support","Free feature updates","Monthly business review","Custom development hours included","On-site training"]'::jsonb,
true, false, NULL, NOW(), NOW())

ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  features = EXCLUDED.features,
  "updatedAt" = NOW();

-- Done!
SELECT 'Database seeded successfully!' as message;
