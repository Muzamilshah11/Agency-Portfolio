@echo off
echo ========================================
echo COMPLETE FIX - Database + Users + Plans
echo ========================================
echo.

echo Step 1: Generating password hashes...
node -e "const bcrypt = require('bcryptjs'); console.log('superadmin123:', bcrypt.hashSync('superadmin123', 10)); console.log('admin123:', bcrypt.hashSync('admin123', 10));"

echo.
echo Step 2: Instructions
echo ========================================
echo.
echo The database schema is out of sync.
echo.
echo OPTION 1: Use Neon Console (RECOMMENDED)
echo 1. Go to: https://console.neon.tech
echo 2. Open your project
echo 3. Go to SQL Editor
echo 4. Copy password hashes from above
echo 5. Run the SQL commands manually
echo.
echo OPTION 2: Wait for database to wake up
echo 1. Wait 30 seconds
echo 2. Run: npx prisma db push
echo 3. Run: npx tsx scripts/seed-complete.ts
echo.
pause
