-- Add profileImage column to User table
ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "profileImage" TEXT;

-- Verify the column was added
SELECT column_name, data_type
FROM information_schema.columns
WHERE table_name = 'User' AND column_name = 'profileImage';

-- Check if users exist
SELECT id, email, name, role FROM "User" LIMIT 5;
