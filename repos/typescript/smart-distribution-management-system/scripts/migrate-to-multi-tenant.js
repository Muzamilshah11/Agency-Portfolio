const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function migrate() {
  try {
    console.log('Starting migration to multi-tenant schema...');

    // Create Tenant table
    await prisma.$executeRawUnsafe(`
      CREATE TABLE IF NOT EXISTS "Tenant" (
        id TEXT PRIMARY KEY,
        "businessName" TEXT NOT NULL,
        "businessType" TEXT,
        "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
        "updatedAt" TIMESTAMP(3) NOT NULL,
        "isActive" BOOLEAN NOT NULL DEFAULT true
      );
    `);
    console.log('Tenant table created');

    // Create a default tenant
    await prisma.$executeRawUnsafe(`
      INSERT INTO "Tenant" (id, "businessName", "createdAt", "updatedAt", "isActive")
      VALUES ('default-tenant-id', 'Default Business', NOW(), NOW(), true)
      ON CONFLICT (id) DO NOTHING;
    `);

    console.log('Default tenant created');

    // Add tenantId column to User table with default value
    await prisma.$executeRawUnsafe(`
      ALTER TABLE "User"
      ADD COLUMN IF NOT EXISTS "tenantId" TEXT DEFAULT 'default-tenant-id';
    `);
    console.log('Added tenantId to User table');

    // Add tenantId column to Shop table with default value
    await prisma.$executeRawUnsafe(`
      ALTER TABLE "Shop"
      ADD COLUMN IF NOT EXISTS "tenantId" TEXT DEFAULT 'default-tenant-id';
    `);
    console.log('Added tenantId to Shop table');

    // Add tenantId column to Distributor table with default value
    await prisma.$executeRawUnsafe(`
      ALTER TABLE "Distributor"
      ADD COLUMN IF NOT EXISTS "tenantId" TEXT DEFAULT 'default-tenant-id';
    `);
    console.log('Added tenantId to Distributor table');

    // Add tenantId column to Settings table with default value
    await prisma.$executeRawUnsafe(`
      ALTER TABLE "Settings"
      ADD COLUMN IF NOT EXISTS "tenantId" TEXT DEFAULT 'default-tenant-id';
    `);
    console.log('Added tenantId to Settings table');

    // Add foreign key constraints (drop first if exists, then add)
    try {
      await prisma.$executeRawUnsafe(`ALTER TABLE "User" DROP CONSTRAINT IF EXISTS "User_tenantId_fkey";`);
      await prisma.$executeRawUnsafe(`
        ALTER TABLE "User"
        ADD CONSTRAINT "User_tenantId_fkey"
        FOREIGN KEY ("tenantId") REFERENCES "Tenant"(id) ON DELETE CASCADE;
      `);
    } catch (e) { console.log('User constraint already exists or error:', e.message); }

    try {
      await prisma.$executeRawUnsafe(`ALTER TABLE "Shop" DROP CONSTRAINT IF EXISTS "Shop_tenantId_fkey";`);
      await prisma.$executeRawUnsafe(`
        ALTER TABLE "Shop"
        ADD CONSTRAINT "Shop_tenantId_fkey"
        FOREIGN KEY ("tenantId") REFERENCES "Tenant"(id) ON DELETE CASCADE;
      `);
    } catch (e) { console.log('Shop constraint already exists or error:', e.message); }

    try {
      await prisma.$executeRawUnsafe(`ALTER TABLE "Distributor" DROP CONSTRAINT IF EXISTS "Distributor_tenantId_fkey";`);
      await prisma.$executeRawUnsafe(`
        ALTER TABLE "Distributor"
        ADD CONSTRAINT "Distributor_tenantId_fkey"
        FOREIGN KEY ("tenantId") REFERENCES "Tenant"(id) ON DELETE CASCADE;
      `);
    } catch (e) { console.log('Distributor constraint already exists or error:', e.message); }

    try {
      await prisma.$executeRawUnsafe(`ALTER TABLE "Settings" DROP CONSTRAINT IF EXISTS "Settings_tenantId_fkey";`);
      await prisma.$executeRawUnsafe(`
        ALTER TABLE "Settings"
        ADD CONSTRAINT "Settings_tenantId_fkey"
        FOREIGN KEY ("tenantId") REFERENCES "Tenant"(id) ON DELETE CASCADE;
      `);
    } catch (e) { console.log('Settings constraint already exists or error:', e.message); }

    console.log('Foreign key constraints added');

    // Add missing columns to other tables if needed (Product and Brand may not exist yet)
    try {
      await prisma.$executeRawUnsafe(`
        ALTER TABLE "Product"
        ADD COLUMN IF NOT EXISTS "tenantId" TEXT DEFAULT 'default-tenant-id';
      `);
      await prisma.$executeRawUnsafe(`ALTER TABLE "Product" DROP CONSTRAINT IF EXISTS "Product_tenantId_fkey";`);
      await prisma.$executeRawUnsafe(`
        ALTER TABLE "Product"
        ADD CONSTRAINT "Product_tenantId_fkey"
        FOREIGN KEY ("tenantId") REFERENCES "Tenant"(id) ON DELETE CASCADE;
      `);
      console.log('Product table migrated');
    } catch (e) { console.log('Product table does not exist yet, skipping'); }

    try {
      await prisma.$executeRawUnsafe(`
        ALTER TABLE "Brand"
        ADD COLUMN IF NOT EXISTS "tenantId" TEXT DEFAULT 'default-tenant-id';
      `);
      await prisma.$executeRawUnsafe(`ALTER TABLE "Brand" DROP CONSTRAINT IF EXISTS "Brand_tenantId_fkey";`);
      await prisma.$executeRawUnsafe(`
        ALTER TABLE "Brand"
        ADD CONSTRAINT "Brand_tenantId_fkey"
        FOREIGN KEY ("tenantId") REFERENCES "Tenant"(id) ON DELETE CASCADE;
      `);
      console.log('Brand table migrated');
    } catch (e) { console.log('Brand table does not exist yet, skipping'); }

    console.log('Migration completed successfully!');
  } catch (error) {
    console.error('Migration failed:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

migrate();
