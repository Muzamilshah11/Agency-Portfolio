# Database Configuration - Neon PostgreSQL

## 🗄️ Database Provider: Neon PostgreSQL

This project uses **Neon PostgreSQL** - a serverless PostgreSQL platform with the following benefits:

- ✅ Serverless architecture (auto-scaling)
- ✅ Free tier available (0.5 GB storage)
- ✅ Automatic backups
- ✅ Branch-based development
- ✅ Connection pooling built-in
- ✅ Low latency globally

---

## 🔗 Connection String Format

```
postgresql://[user]:[password]@[host]/[database]?sslmode=require&channel_binding=require
```

### Parameters Explained:
- `user`: Database username (e.g., `neondb_owner`)
- `password`: Database password
- `host`: Neon endpoint (e.g., `ep-xxx.region.aws.neon.tech`)
- `database`: Database name (e.g., `neondb`)
- `sslmode=require`: Enforces SSL/TLS encryption
- `channel_binding=require`: Additional security layer

---

## 📝 Setup Instructions

### 1. Get Your Neon Connection String

1. Visit [Neon Console](https://console.neon.tech)
2. Create a new project or select existing
3. Go to **Dashboard** → **Connection Details**
4. Copy the **Connection String** (Pooled connection recommended)

### 2. Add to `.env` File

```env
DATABASE_URL="postgresql://neondb_owner:npg_xxxxx@ep-xxxxx.region.aws.neon.tech/neondb?sslmode=require&channel_binding=require"
```

### 3. Test Connection

```bash
npx prisma db pull
```

If successful, you'll see: `Introspecting based on datasource defined in prisma/schema.prisma`

---

## 🔧 Prisma Configuration

The `prisma/schema.prisma` file is configured for PostgreSQL:

```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}
```

---

## 🚀 Database Operations

### Initialize Database
```bash
# Generate Prisma Client
npx prisma generate

# Push schema to database
npx prisma db push

# Run migrations (production)
npx prisma migrate deploy
```

### Seed Database
```bash
# Seed initial data (admin + test accounts)
npx prisma db seed
```

### Database GUI
```bash
# Open Prisma Studio
npx prisma studio
```

Access at: `http://localhost:5555`

---

## 📊 Schema Overview

### Tables Created:
1. **User** - Authentication & user profiles
2. **Distributor** - Distributor-specific settings
3. **Shop** - Shop information with GPS
4. **ShopAssignment** - Distributor-Shop mapping
5. **Visit** - GPS-tracked visit logs
6. **LedgerEntry** - Financial transactions
7. **Settings** - System configuration

### Indexes:
- Shop: `name`, `ownerName`
- Visit: `shopId`, `distributorId`, `visitedAt`
- LedgerEntry: `shopId + createdAt`, `distributorId`, `recordedById`

---

## 🔒 Security Best Practices

### Connection Security
- ✅ Always use `sslmode=require`
- ✅ Enable `channel_binding=require`
- ✅ Use connection pooling for production
- ✅ Never commit `.env` to git

### Database Security
- ✅ Use strong passwords
- ✅ Limit database user permissions
- ✅ Enable Neon's IP allowlist (if needed)
- ✅ Regular backups (Neon auto-backup enabled)

---

## 🌐 Connection Pooling

Neon provides built-in connection pooling. Use the **pooled connection string** for production:

```
postgresql://user:pass@ep-xxx-pooler.region.aws.neon.tech/db?sslmode=require
```

Benefits:
- Handles multiple concurrent connections
- Reduces connection overhead
- Better performance under load

---

## 🐛 Troubleshooting

### Error: Can't reach database server

**Possible causes:**
1. Internet connectivity issue
2. Incorrect connection string
3. Neon project suspended (free tier inactivity)
4. Firewall blocking port 5432

**Solutions:**
```bash
# Test DNS resolution
nslookup ep-xxxxx.region.aws.neon.tech

# Check connection string format
echo $DATABASE_URL

# Verify Neon project status in console
# Reactivate if suspended
```

### Error: SSL connection required

**Solution:** Ensure `sslmode=require` is in connection string

### Error: Authentication failed

**Solution:**
1. Regenerate password in Neon Console
2. Update `.env` with new password
3. Restart application

---

## 📈 Monitoring

### Neon Console Metrics
- Query performance
- Storage usage
- Connection count
- Branch activity

### Prisma Logging
Enable in `lib/prisma.ts`:
```typescript
const prisma = new PrismaClient({
  log: ['query', 'error', 'warn'],
})
```

---

## 🔄 Migrations

### Development
```bash
# Create migration
npx prisma migrate dev --name description

# Reset database (⚠️ deletes all data)
npx prisma migrate reset
```

### Production
```bash
# Deploy migrations
npx prisma migrate deploy

# Check migration status
npx prisma migrate status
```

---

## 💾 Backup & Restore

### Neon Auto-Backup
- Automatic daily backups (retained 7 days on free tier)
- Point-in-time recovery available

### Manual Backup
```bash
# Export data
pg_dump $DATABASE_URL > backup.sql

# Restore
psql $DATABASE_URL < backup.sql
```

---

## 🌍 Multi-Region Setup

Neon supports multiple regions:
- `us-east-1` (US East)
- `us-west-2` (US West)
- `eu-central-1` (Europe)
- `ap-southeast-1` (Asia Pacific)
- `ap-southeast-2` (Australia)

Choose region closest to your users for best performance.

---

## 📞 Resources

- [Neon Documentation](https://neon.tech/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [PostgreSQL Documentation](https://www.postgresql.org/docs)

---

**Note**: This project does NOT use SQLite. All references to SQLite have been removed.
