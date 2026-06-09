-- Step 1: Add missing columns to BillingPlan
ALTER TABLE "BillingPlan"
ADD COLUMN IF NOT EXISTS "description" TEXT NOT NULL DEFAULT '',
ADD COLUMN IF NOT EXISTS "currency" TEXT NOT NULL DEFAULT 'PKR',
ADD COLUMN IF NOT EXISTS "maxUsers" INTEGER NOT NULL DEFAULT 10,
ADD COLUMN IF NOT EXISTS "isTrial" BOOLEAN NOT NULL DEFAULT false;

-- Step 2: Alter existing columns
ALTER TABLE "BillingPlan"
ALTER COLUMN "price" SET DEFAULT 0,
ALTER COLUMN "billingCycle" SET DEFAULT 'MONTHLY';

-- Step 3: Make trialDays nullable
ALTER TABLE "BillingPlan"
ALTER COLUMN "trialDays" DROP NOT NULL;

ALTER TABLE "BillingPlan"
ALTER COLUMN "trialDays" DROP DEFAULT;

-- Step 4: Convert features to JSONB
-- First, create a temporary column
ALTER TABLE "BillingPlan"
ADD COLUMN IF NOT EXISTS "features_new" JSONB DEFAULT '[]'::jsonb;

-- Copy and convert data
UPDATE "BillingPlan"
SET "features_new" =
  CASE
    WHEN "features"::text = '' THEN '[]'::jsonb
    WHEN "features"::text ~ '^\[.*\]$' THEN "features"::jsonb
    ELSE jsonb_build_array("features"::text)
  END;

-- Drop old column and rename new one
ALTER TABLE "BillingPlan" DROP COLUMN "features";
ALTER TABLE "BillingPlan" RENAME COLUMN "features_new" TO "features";

-- Set default for features
ALTER TABLE "BillingPlan"
ALTER COLUMN "features" SET DEFAULT '[]'::jsonb;

-- Step 5: Create index on isTrial
CREATE INDEX IF NOT EXISTS "BillingPlan_isTrial_idx" ON "BillingPlan"("isTrial");
