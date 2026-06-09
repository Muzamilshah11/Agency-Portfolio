const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function migrate() {
  console.log('Starting SaaS migration...')

  try {
    // Step 1: Add columns to Tenant one by one
    console.log('Step 1: Adding columns to Tenant...')
    await prisma.$executeRawUnsafe(`ALTER TABLE "Tenant" ADD COLUMN IF NOT EXISTS "slug" TEXT`)
    await prisma.$executeRawUnsafe(`ALTER TABLE "Tenant" ADD COLUMN IF NOT EXISTS "subscriptionStatus" TEXT DEFAULT 'TRIAL'`)
    await prisma.$executeRawUnsafe(`ALTER TABLE "Tenant" ADD COLUMN IF NOT EXISTS "trialEndsAt" TIMESTAMP(3)`)
    await prisma.$executeRawUnsafe(`ALTER TABLE "Tenant" ADD COLUMN IF NOT EXISTS "currentDistributors" INTEGER DEFAULT 0`)
    await prisma.$executeRawUnsafe(`ALTER TABLE "Tenant" ADD COLUMN IF NOT EXISTS "currentShops" INTEGER DEFAULT 0`)

    // Step 2: Populate slug
    console.log('Step 2: Populating slug...')
    await prisma.$executeRawUnsafe(`
      UPDATE "Tenant"
      SET "slug" = LOWER(REPLACE("businessName", ' ', '-')) || '-' || SUBSTRING("id", 1, 8)
      WHERE "slug" IS NULL
    `)

    // Step 3: Set trial dates
    console.log('Step 3: Setting trial dates...')
    await prisma.$executeRawUnsafe(`
      UPDATE "Tenant"
      SET "trialEndsAt" = NOW() + INTERVAL '30 days'
      WHERE "trialEndsAt" IS NULL
    `)

    // Step 4: Count distributors
    console.log('Step 4: Counting distributors...')
    await prisma.$executeRawUnsafe(`
      UPDATE "Tenant" t
      SET "currentDistributors" = (
        SELECT COUNT(*) FROM "Distributor" d
        WHERE d."tenantId" = t."id" AND d."isActive" = true
      )
    `)

    // Step 5: Count shops
    console.log('Step 5: Counting shops...')
    await prisma.$executeRawUnsafe(`
      UPDATE "Tenant" t
      SET "currentShops" = (
        SELECT COUNT(*) FROM "Shop" s WHERE s."tenantId" = t."id"
      )
    `)

    // Step 6: Add unique constraint
    console.log('Step 6: Adding unique constraint...')
    await prisma.$executeRawUnsafe(`CREATE UNIQUE INDEX IF NOT EXISTS "Tenant_slug_key" ON "Tenant"("slug")`)

    // Step 7: Update Role enum - Add SUPER_ADMIN
    console.log('Step 7: Updating Role enum...')
    try {
      await prisma.$executeRawUnsafe(`ALTER TYPE "Role" ADD VALUE 'SUPER_ADMIN'`)
    } catch (e) {
      console.log('SUPER_ADMIN already exists')
    }

    // Step 8: Add MANAGER role
    console.log('Step 8: Adding MANAGER role...')
    try {
      await prisma.$executeRawUnsafe(`ALTER TYPE "Role" ADD VALUE 'MANAGER'`)
    } catch (e) {
      console.log('MANAGER already exists')
    }

    // Step 9: Update SubscriptionStatus enum
    console.log('Step 9: Updating SubscriptionStatus enum...')
    try {
      await prisma.$executeRawUnsafe(`ALTER TYPE "SubscriptionStatus" ADD VALUE 'PAYMENT_REQUIRED'`)
    } catch (e) {
      console.log('PAYMENT_REQUIRED already exists')
    }

    // Step 10: Update Subscription table
    console.log('Step 10: Updating Subscription table...')
    await prisma.$executeRawUnsafe(`ALTER TABLE "Subscription" ADD COLUMN IF NOT EXISTS "activatedAt" TIMESTAMP(3)`)
    await prisma.$executeRawUnsafe(`ALTER TABLE "Subscription" ADD COLUMN IF NOT EXISTS "cancelledAt" TIMESTAMP(3)`)
    await prisma.$executeRawUnsafe(`ALTER TABLE "Subscription" ADD COLUMN IF NOT EXISTS "cancellationReason" TEXT`)

    // Check if column exists before renaming
    const columnExists = await prisma.$queryRawUnsafe(`
      SELECT column_name
      FROM information_schema.columns
      WHERE table_name='Subscription' AND column_name='trialEndDate'
    `)

    if (columnExists.length > 0) {
      console.log('Step 11: Renaming trialEndDate to trialEndsAt...')
      await prisma.$executeRawUnsafe(`ALTER TABLE "Subscription" RENAME COLUMN "trialEndDate" TO "trialEndsAt"`)
    }

    // Step 12: Create Invoice table
    console.log('Step 12: Creating Invoice table...')
    await prisma.$executeRawUnsafe(`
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
        "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
        CONSTRAINT "Invoice_pkey" PRIMARY KEY ("id")
      )
    `)

    console.log('Step 13: Creating Invoice indexes...')
    await prisma.$executeRawUnsafe(`CREATE UNIQUE INDEX IF NOT EXISTS "Invoice_invoiceNumber_key" ON "Invoice"("invoiceNumber")`)
    await prisma.$executeRawUnsafe(`CREATE INDEX IF NOT EXISTS "Invoice_tenantId_idx" ON "Invoice"("tenantId")`)
    await prisma.$executeRawUnsafe(`CREATE INDEX IF NOT EXISTS "Invoice_subscriptionId_idx" ON "Invoice"("subscriptionId")`)
    await prisma.$executeRawUnsafe(`CREATE INDEX IF NOT EXISTS "Invoice_status_idx" ON "Invoice"("status")`)

    // Step 14: Drop PlanApprovalRequest
    console.log('Step 14: Dropping PlanApprovalRequest...')
    await prisma.$executeRawUnsafe(`DROP TABLE IF EXISTS "PlanApprovalRequest" CASCADE`)

    console.log('✅ Migration completed successfully!')
  } catch (error) {
    console.error('❌ Migration failed:', error)
    throw error
  } finally {
    await prisma.$disconnect()
  }
}

migrate()
