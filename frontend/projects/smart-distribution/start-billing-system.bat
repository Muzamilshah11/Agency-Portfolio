@echo off
echo ========================================
echo Billing Plans System - Startup Script
echo ========================================
echo.

echo Step 1: Stopping any running Node processes...
taskkill /F /IM node.exe 2>nul
timeout /t 2 /nobreak >nul

echo Step 2: Cleaning Prisma temp files...
del /F /Q "node_modules\.prisma\client\*.tmp*" 2>nul

echo Step 3: Generating Prisma client...
call npx prisma generate

echo Step 4: Starting development server...
call npm run dev

pause
