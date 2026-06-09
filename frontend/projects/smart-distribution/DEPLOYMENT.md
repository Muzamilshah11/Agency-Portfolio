# Deployment Guide

## 🚀 Production Deployment

### Prerequisites
- Neon PostgreSQL production database
- Node.js 20+ on server
- Domain name (optional)
- SSL certificate (recommended)

---

## 🌐 Deployment Platforms

### Option 1: Vercel (Recommended - Easiest)

1. **Push to GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-repo-url>
git push -u origin main
```

2. **Deploy on Vercel**
- Go to [vercel.com](https://vercel.com)
- Import your GitHub repository
- Add environment variables:
  - `DATABASE_URL`
  - `NEXTAUTH_SECRET`
  - `NEXTAUTH_URL`
  - `NEXT_PUBLIC_APP_URL`
- Deploy!

3. **Run Database Migrations**
```bash
npx prisma migrate deploy
```

---

### Option 2: Railway

1. **Install Railway CLI**
```bash
npm i -g @railway/cli
railway login
```

2. **Initialize Project**
```bash
railway init
railway link
```

3. **Add Environment Variables**
```bash
railway variables set DATABASE_URL="your-neon-url"
railway variables set NEXTAUTH_SECRET="your-secret"
railway variables set NEXTAUTH_URL="https://your-app.railway.app"
railway variables set NEXT_PUBLIC_APP_URL="https://your-app.railway.app"
```

4. **Deploy**
```bash
railway up
```

---

### Option 3: DigitalOcean App Platform

1. **Create App**
- Go to DigitalOcean dashboard
- Create new App
- Connect GitHub repository

2. **Configure Build**
- Build Command: `npm run build`
- Run Command: `npm start`

3. **Add Environment Variables**
- Add all required env vars in settings

4. **Deploy**

---

### Option 4: VPS (Ubuntu Server)

1. **Setup Server**
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js 20
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Install PM2
sudo npm install -g pm2
```

2. **Clone & Setup**
```bash
git clone <your-repo>
cd smart-distribution-management-system
npm install
```

3. **Configure Environment**
```bash
nano .env
# Add production environment variables
```

4. **Build & Start**
```bash
npm run build
pm2 start npm --name "sdms" -- start
pm2 save
pm2 startup
```

5. **Setup Nginx (Optional)**
```bash
sudo apt install nginx
sudo nano /etc/nginx/sites-available/sdms
```

```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/sdms /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

6. **SSL with Certbot**
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com
```

---

## 🔒 Production Environment Variables

```env
# Database
DATABASE_URL="postgresql://user:pass@host.neon.tech/db?sslmode=require&channel_binding=require"

# NextAuth
NEXTAUTH_SECRET="generate-strong-secret-min-32-chars"
NEXTAUTH_URL="https://yourdomain.com"

# App
NEXT_PUBLIC_APP_URL="https://yourdomain.com"
NODE_ENV="production"
```

**Generate secure secret:**
```bash
openssl rand -base64 32
```

---

## 📊 Database Migration

```bash
# Production migration
npx prisma migrate deploy

# Seed initial data (first time only)
npx prisma db seed
```

---

## 🔍 Health Checks

Test your deployment:

```bash
# API health
curl https://yourdomain.com/api/health

# Database connection
npx prisma db pull
```

---

## 📈 Monitoring

### PM2 Monitoring (VPS)
```bash
pm2 monit
pm2 logs sdms
pm2 restart sdms
```

### Vercel Monitoring
- Built-in analytics dashboard
- Real-time logs
- Performance metrics

---

## 🔄 Updates & Maintenance

### Update Application
```bash
git pull origin main
npm install
npm run build
pm2 restart sdms
```

### Database Backup
```bash
# Export database
pg_dump $DATABASE_URL > backup-$(date +%Y%m%d).sql

# Restore
psql $DATABASE_URL < backup-20260308.sql
```

---

## ⚡ Performance Optimization

### 1. Enable Caching
```typescript
// next.config.ts
export default {
  compress: true,
  poweredByHeader: false,
}
```

### 2. Database Connection Pooling
Use Neon's pooled connection string:
```
postgresql://user:pass@host-pooler.neon.tech/db
```

### 3. CDN for Static Assets
- Use Vercel Edge Network
- Or CloudFlare CDN

---

## 🐛 Troubleshooting

### Build Fails
```bash
rm -rf .next node_modules
npm install
npm run build
```

### Database Connection Issues
- Check DATABASE_URL format
- Verify Neon project is active
- Check IP allowlist settings

### 500 Errors
```bash
# Check logs
pm2 logs sdms --lines 100

# Or Vercel logs
vercel logs
```

---

## 📞 Support

For deployment issues:
1. Check platform-specific documentation
2. Review application logs
3. Test database connectivity
4. Verify environment variables

---

**Last Updated**: March 2026
