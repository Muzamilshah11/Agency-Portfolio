@echo off
echo ========================================
echo Fixing Billing System - Complete Setup
echo ========================================
echo.

echo Step 1: Stopping all Node processes...
taskkill /F /IM node.exe 2>nul
timeout /t 3 /nobreak >nul

echo Step 2: Cleaning Prisma files...
del /F /Q "node_modules\.prisma\client\*.tmp*" 2>nul
del /F /Q "node_modules\.prisma\client\*.node" 2>nul

echo Step 3: Generating Prisma client...
call npx prisma generate

echo Step 4: Seeding Super Admin...
call npx tsx scripts/seed-super-admin-only.ts

echo.
echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo Super Admin Credentials:
echo Email:    superadmin@sdms.com
echo Password: superadmin123
echo.
echo Next Steps:
echo 1. Run: npm run dev
echo 2. Open: http://localhost:3004/login
echo 3. Login with above credentials
echo 4. Go to: http://localhost:3004/super-admin/plans
echo.
pause
