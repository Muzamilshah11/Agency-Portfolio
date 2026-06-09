-- Ensure that the businessName and currencyCode columns exist in Settings table
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'Settings' AND column_name = 'businessName') THEN
        ALTER TABLE "Settings" ADD COLUMN "businessName" TEXT DEFAULT 'My Wholesale Business';
    END IF;

    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'Settings' AND column_name = 'logoUrl') THEN
        ALTER TABLE "Settings" ADD COLUMN "logoUrl" TEXT;
    END IF;

    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'Settings' AND column_name = 'currencyCode') THEN
        ALTER TABLE "Settings" ADD COLUMN "currencyCode" TEXT DEFAULT 'PKR';
    END IF;
END $$;

-- Only try to drop companyName if it exists
DO $$
BEGIN
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'Settings' AND column_name = 'companyName') THEN
        ALTER TABLE "Settings" DROP COLUMN "companyName";
    END IF;
END $$;