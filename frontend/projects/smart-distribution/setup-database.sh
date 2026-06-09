#!/bin/bash

echo "=========================================="
echo "Billing Plans System - Database Setup"
echo "=========================================="
echo ""

echo "Checking database connection..."
npx prisma db execute --stdin < /dev/null 2>&1 | grep -q "Error" && {
    echo "⚠️  Database connection failed. Please check:"
    echo "   1. Is your Neon database running?"
    echo "   2. Is DATABASE_URL correct in .env?"
    echo "   3. Wait 10-20 seconds for database to wake up"
    echo ""
    read -p "Press Enter to continue anyway..."
}

echo ""
echo "Step 1: Applying database migration..."
npx prisma db push --skip-generate

echo ""
echo "Step 2: Generating Prisma client..."
npx prisma generate

echo ""
echo "✅ Database setup complete!"
echo ""
echo "Next steps:"
echo "1. Run: npm run dev"
echo "2. Open: http://localhost:3004/super-admin/plans"
echo "3. Create your billing plans"
echo ""
echo "For detailed guide, see: BILLING_PLANS_SETUP_GUIDE.md"
echo ""

read -p "Press Enter to exit..."
