const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Starting automatic setup...\n');

// Check if .env exists
const envPath = path.join(__dirname, '..', '.env');
if (!fs.existsSync(envPath)) {
  console.log('❌ .env file not found!');
  console.log('Please create .env file first.');
  process.exit(1);
}

try {
  // Step 1: Generate Prisma Client
  console.log('📦 Generating Prisma Client...');
  execSync('npx prisma generate', { stdio: 'inherit' });
  console.log('✅ Prisma Client generated\n');

  // Step 2: Push database schema
  console.log('🗄️  Setting up database...');
  execSync('npx prisma db push', { stdio: 'inherit' });
  console.log('✅ Database schema updated\n');

  // Step 3: Seed database
  console.log('🌱 Seeding database...');
  try {
    execSync('npx prisma db seed', { stdio: 'inherit' });
    console.log('✅ Database seeded\n');
  } catch (error) {
    console.log('⚠️  Seeding skipped (may already be seeded)\n');
  }

  console.log('✅ Setup complete! Starting development server...\n');
} catch (error) {
  console.error('❌ Setup failed:', error.message);
  process.exit(1);
}
