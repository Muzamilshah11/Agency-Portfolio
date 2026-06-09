-- AlterTable
ALTER TABLE "Settings"
ADD COLUMN "business_name" TEXT DEFAULT 'My Wholesale Business',
ADD COLUMN "logo_url" TEXT,
ADD COLUMN "currency_code" TEXT DEFAULT 'PKR',
DROP COLUMN "companyName",
ALTER COLUMN "defaultThreshold" SET DEFAULT 7;

-- Rename columns in Settings table
ALTER TABLE "Settings" RENAME COLUMN "business_name" TO "businessName";
ALTER TABLE "Settings" RENAME COLUMN "currency_code" TO "currencyCode";

-- Drop the old columns that will be replaced
ALTER TABLE "Shop"
DROP COLUMN "totalCredit",
DROP COLUMN "totalDebit";

-- Add new column for current balance
ALTER TABLE "Shop"
ADD COLUMN "currentBalance" DOUBLE PRECISION DEFAULT 0;

-- Update LedgerEntry table structure
ALTER TABLE "LedgerEntry"
ADD COLUMN "amountDue" DOUBLE PRECISION DEFAULT 0,
ADD COLUMN "cashReceived" DOUBLE PRECISION DEFAULT 0,
ADD COLUMN "balance" DOUBLE PRECISION DEFAULT 0,
ADD COLUMN "recordedById" TEXT;

-- Update LedgerEntry table by copying distributorId to recordedById initially
UPDATE "LedgerEntry" SET "recordedById" = "distributorId";

-- Add foreign key constraint for recordedById
ALTER TABLE "LedgerEntry"
ADD CONSTRAINT "LedgerEntry_recordedById_fkey"
FOREIGN KEY ("recordedById") REFERENCES "User"("id") ON DELETE CASCADE;

-- Remove the old amount and type columns
ALTER TABLE "LedgerEntry"
DROP COLUMN "amount",
DROP COLUMN "type";

-- Create a function to calculate balance when inserting/updating ledger entries
CREATE OR REPLACE FUNCTION update_shop_balance()
RETURNS TRIGGER AS $$
DECLARE
    new_balance DOUBLE PRECISION;
    current_balance DOUBLE PRECISION;
BEGIN
    -- Get the current balance of the shop
    SELECT COALESCE(currentBalance, 0) INTO current_balance
    FROM "Shop"
    WHERE id = NEW."shopId";

    -- Calculate the new balance: Previous Balance + New Due - Cash Received
    new_balance := current_balance + COALESCE(NEW."amountDue", 0) - COALESCE(NEW."cashReceived", 0);

    -- Update the shop's balance
    UPDATE "Shop"
    SET currentBalance = new_balance
    WHERE id = NEW."shopId";

    -- Update the ledger entry's balance
    NEW.balance := new_balance;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create a trigger to automatically update balance
CREATE TRIGGER trigger_update_shop_balance
    BEFORE INSERT ON "LedgerEntry"
    FOR EACH ROW
    EXECUTE FUNCTION update_shop_balance();