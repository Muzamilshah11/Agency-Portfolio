# Setup Guide - Smart Distribution Management System

## 🚀 Quick Start

### Prerequisites
- Node.js 20 or higher
- npm or yarn
- Neon PostgreSQL account (free tier available)
- Git (optional)

---

## 📦 Step 1: Installation

```bash
# Clone or download the project
cd smart-distribution-management-system

# Install dependencies
npm install
```

---

## 🔧 Step 2: Database Setup (Neon PostgreSQL)

### 2.1 Create Neon Database

1. Go to [Neon Console](https://console.neon.tech)
2. Create a new project
3. Copy your connection string

### 2.2 Configure Environment Variables

Create `.env` file in root directory:

```env
# Database - Neon PostgreSQL
DATABASE_URL="postgresql://username:password@host.region.aws.neon.tech/dbname?sslmode=require&channel_binding=require"

# NextAuth Configuration
NEXTAUTH_SECRET="your-secret-key-here"
NEXTAUTH_URL="http://localhost:3000"

# Application
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### 2.3 Generate NextAuth Secret

```bash
# On Linux/Mac
openssl rand -base64 32

# On Windows (PowerShell)
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))
```

Copy the output and paste it as `NEXTAUTH_SECRET` value.

---

## 🗄️ Step 3: Database Migration

```bash
# Generate Prisma Client
npx prisma generate

# Push schema to database
npx prisma db push

# Seed initial data (admin & test accounts)
npx prisma db seed
```

---

## 🎯 Step 4: Run Application

```bash
# Development mode
npm run dev

# Production build
npm run build
npm start
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🔐 Step 5: Login

### Admin Account
- **Email**: `admin@sdms.com`
- **Password**: `admin123`

### Test Distributor Account
- **Email**: `distributor@sdms.com`
- **Password**: `dist123`

⚠️ **Change these passwords immediately after first login!**

---

## 🛠️ Useful Commands

```bash
# Database
npm run db:push          # Push schema changes
npm run db:migrate       # Run migrations
npm run db:seed          # Seed database
npm run db:studio        # Open Prisma Studio (GUI)

# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm start                # Start production server
npm run lint             # Run linter

# Quick setup (all-in-one)
npm run setup            # Install + generate + push + seed
```

---

## 🐛 Troubleshooting

### Database Connection Failed

**Error**: `Can't reach database server`

**Solutions**:
1. Check internet connection
2. Verify DATABASE_URL in `.env`
3. Ensure Neon project is active
4. Check firewall settings

```bash
# Test connection
npx prisma db pull
```

### Prisma Client Not Generated

**Error**: `Cannot find module '@prisma/client'`

**Solution**:
```bash
npx prisma generate
```

### Port Already in Use

**Error**: `Port 3000 is already in use`

**Solution**:
```bash
# Kill process on port 3000 (Windows)
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Or use different port
PORT=3001 npm run dev
```

### Build Errors

```bash
# Clear cache and rebuild
rm -rf .next node_modules package-lock.json
npm install
npm run dev
```

---

## 📊 Database Schema Overview

### Core Models
- **User**: Authentication & profiles
- **Distributor**: Distributor settings & thresholds
- **Shop**: Shop details with GPS coordinates
- **ShopAssignment**: Distributor-Shop relationships
- **Visit**: GPS-tracked visit logs
- **LedgerEntry**: Financial transactions (khata)
- **Settings**: System-wide configuration

### Relationships
```
User 1:1 Distributor
Distributor N:M Shop (via ShopAssignment)
Distributor 1:N Visit
Shop 1:N Visit
Shop 1:N LedgerEntry
Distributor 1:N LedgerEntry
```

---

## 🔒 Security Checklist

- [ ] Change default admin password
- [ ] Generate strong NEXTAUTH_SECRET
- [ ] Use environment variables for secrets
- [ ] Enable HTTPS in production
- [ ] Set secure CORS policies
- [ ] Regular database backups
- [ ] Monitor API rate limits

---

## 📱 Mobile Testing

For testing GPS features on mobile:

1. Get your local IP:
```bash
# Windows
ipconfig

# Linux/Mac
ifconfig
```

2. Update `.env`:
```env
NEXTAUTH_URL="http://192.168.x.x:3000"
NEXT_PUBLIC_APP_URL="http://192.168.x.x:3000"
```

3. Access from mobile browser: `http://192.168.x.x:3000`

---

## 🚀 Production Deployment

### Environment Variables
```env
DATABASE_URL="your-production-neon-url"
NEXTAUTH_SECRET="strong-production-secret"
NEXTAUTH_URL="https://yourdomain.com"
NEXT_PUBLIC_APP_URL="https://yourdomain.com"
NODE_ENV="production"
```

### Deploy Steps
```bash
# 1. Build
npm run build

# 2. Run migrations
npx prisma migrate deploy

# 3. Start
npm start
```

### Recommended Platforms
- **Vercel** (easiest, automatic)
- **Railway** (simple, affordable)
- **DigitalOcean** (full control)
- **AWS/Azure** (enterprise)

---

## 📞 Support

For issues or questions:
1. Check `README.md`
2. Review `PROJECT_STRUCTURE.md`
3. Check Prisma logs: `npx prisma studio`
4. Review Next.js logs in terminal

---

**Last Updated**: March 2026
