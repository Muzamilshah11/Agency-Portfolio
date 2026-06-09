-- Step 1: Create default tenant for existing data
INSERT INTO "Tenant" (id, "businessName", "businessType", "createdAt", "updatedAt", "isActive")
VALUES ('default-tenant-001', 'Default Business', 'Wholesale Distribution', NOW(), NOW(), true);

-- Step 2: Update existing users to belong to default tenant
UPDATE "User" SET "tenantId" = 'default-tenant-001' WHERE "tenantId" IS NULL;

-- Step 3: Update existing distributors to belong to default tenant
UPDATE "Distributor" SET "tenantId" = 'default-tenant-001' WHERE "tenantId" IS NULL;

-- Step 4: Update existing shops to belong to default tenant
UPDATE "Shop" SET "tenantId" = 'default-tenant-001' WHERE "tenantId" IS NULL;

-- Step 5: Update settings to belong to default tenant
UPDATE "Settings" SET "tenantId" = 'default-tenant-001' WHERE "tenantId" IS NULL;

-- Step 6: Make tenantId NOT NULL
ALTER TABLE "User" ALTER COLUMN "tenantId" SET NOT NULL;
ALTER TABLE "Distributor" ALTER COLUMN "tenantId" SET NOT NULL;
ALTER TABLE "Shop" ALTER COLUMN "tenantId" SET NOT NULL;
ALTER TABLE "Settings" ALTER COLUMN "tenantId" SET NOT NULL;

-- Step 7: Add primary key back to Settings
ALTER TABLE "Settings" ADD CONSTRAINT "Settings_pkey" PRIMARY KEY ("id");
