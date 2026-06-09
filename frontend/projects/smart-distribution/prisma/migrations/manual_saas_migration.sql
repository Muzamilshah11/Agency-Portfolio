-- Step 1: Add new columns to Tenant table
ALTER TABLE "Tenant" ADD COLUMN IF NOT EXISTS "slug" TEXT;
ALTER TABLE "Tenant" ADD COLUMN IF NOT EXISTS "subscriptionStatus" TEXT DEFAULT 'TRIAL';
ALTER TABLE "Tenant" ADD COLUMN IF NOT EXISTS "trialEndsAt" TIMESTAMP(3);
ALTER TABLE "Tenant" ADD COLUMN IF NOT EXISTS "currentDistributors" INTEGER DEFAULT 0;
ALTER TABLE "Tenant" ADD COLUMN IF NOT EXISTS "currentShops" INTEGER DEFAULT 0;

-- Step 2: Populate slug for existing tenants
UPDATE "Tenant" SET "slug" = LOWER(REPLACE("businessName", ' ', '-')) || '-' || SUBSTRING("id", 1, 8) WHERE "slug" IS NULL;

-- Step 3: Set trial end date for existing tenants (30 days from now)
UPDATE "Tenant" SET "trialEndsAt" = NOW() + INTERVAL '30 days' WHERE "trialEndsAt" IS NULL;

-- Step 4: Count current distributors and shops
UPDATE "Tenant" t
SET "currentDistributors" = (
  SELECT COUNT(*) FROM "Distributor" d WHERE d."tenantId" = t."id" AND d."isActive" = true
);

UPDATE "Tenant" t
SET "currentShops" = (
  SELECT COUNT(*) FROM "Shop" s WHERE s."tenantId" = t."id"
);

-- Step 5: Add unique constraint to slug
CREATE UNIQUE INDEX IF NOT EXISTS "Tenant_slug_key" ON "Tenant"("slug");

-- Step 6: Update Role enum - Add new roles
ALTER TYPE "Role" ADD VALUE IF NOT EXISTS 'SUPER_ADMIN';
ALTER TYPE "Role" ADD VALUE IF NOT EXISTS 'MANAGER';

-- Step 7: Update SubscriptionStatus enum
ALTER TYPE "SubscriptionStatus" ADD VALUE IF NOT EXISTS 'PAYMENT_REQUIRED';

-- Step 8: Update Subscription table
ALTER TABLE "Subscription" ADD COLUMN IF NOT EXISTS "activatedAt" TIMESTAMP(3);
ALTER TABLE "Subscription" ADD COLUMN IF NOT EXISTS "cancelledAt" TIMESTAMP(3);
ALTER TABLE "Subscription" ADD COLUMN IF NOT EXISTS "cancellationReason" TEXT;
ALTER TABLE "Subscription" RENAME COLUMN "trialEndDate" TO "trialEndsAt";
ALTER TABLE "Subscription" ALTER COLUMN "autoRenew" SET DEFAULT true;

-- Step 9: Add tenant relation to Subscription
ALTER TABLE "Subscription" ADD CONSTRAINT "Subscription_tenantId_fkey"
  FOREIGN KEY ("tenantId") REFERENCES "Tenant"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- Step 10: Create Invoice table
CREATE TABLE IF NOT EXISTS "Invoice" (
    "id" TEXT NOT NULL,
    "invoiceNumber" TEXT NOT NULL,
    "tenantId" TEXT NOT NULL,
    "subscriptionId" TEXT NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,
    "currency" TEXT NOT NULL DEFAULT 'PKR',
    "status" TEXT NOT NULL DEFAULT 'PENDING',
    "dueDate" TIMESTAMP(3) NOT NULL,
    "paidAt" TIMESTAMP(3),
    "pdfUrl" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Invoice_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX IF NOT EXISTS "Invoice_invoiceNumber_key" ON "Invoice"("invoiceNumber");
CREATE INDEX IF NOT EXISTS "Invoice_tenantId_idx" ON "Invoice"("tenantId");
CREATE INDEX IF NOT EXISTS "Invoice_subscriptionId_idx" ON "Invoice"("subscriptionId");
CREATE INDEX IF NOT EXISTS "Invoice_status_idx" ON "Invoice"("status");

ALTER TABLE "Invoice" ADD CONSTRAINT "Invoice_subscriptionId_fkey"
  FOREIGN KEY ("subscriptionId") REFERENCES "Subscription"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- Step 11: Drop PlanApprovalRequest table (no longer needed)
DROP TABLE IF EXISTS "PlanApprovalRequest" CASCADE;

-- Step 12: Update existing users to ADMIN role (from old ADMIN)
UPDATE "User" SET "role" = 'ADMIN' WHERE "role" = 'ADMIN';

-- Step 13: Create InvoiceStatus enum
DO $$ BEGIN
    CREATE TYPE "InvoiceStatus" AS ENUM ('PENDING', 'PAID', 'OVERDUE', 'CANCELLED');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;
