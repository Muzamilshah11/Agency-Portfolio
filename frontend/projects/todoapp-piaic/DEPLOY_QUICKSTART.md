# 🚀 Quick Deployment Guide

## Step 1: Push Code to GitHub (Khud karna hai)

```bash
# Local se push karne ke liye terminal mein:
cd TodoApp-PIAIC
git add .
git commit -m "Ready for deployment"
git push origin main

# Agar authentication maange to GitHub token use karo:
# https://github.com/settings/tokens se Personal Access Token banao
```

---

## Step 2: Backend Deploy - Render.com

### 2.1 Account Setup:
1. https://dashboard.render.com pe jao
2. GitHub se sign in karo

### 2.2 New Web Service:
1. Click **"New +"** → **"Web Service"**
2. Connect your GitHub: **Muzamilshah11/TodoApp-PIAIC**
3. Settings:
   - **Name**: `todoapp-backend`
   - **Runtime**: Python 3
   - **Branch**: `main`
   - **Root Directory**: `backend`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `gunicorn -w 4 -k uvicorn.workers.UvicornWorker main:app`

### 2.3 Environment Variables:
Add yeh 5 variables:

```
DATABASE_URL=postgresql+asyncpg://neondb_owner:npg_sJRDQXh3lg4C@ep-still-tree-a7x4tdrd-pooler.ap-southeast-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require

JWT_SECRET_KEY=YjSGL9GhyNMqUZjxL8X6vukUvoGS7EhT
JWT_ALGORITHM=HS256
FRONTEND_URL=https://todoapp-frontend-muzamilshah11.vercel.app
BETTER_AUTH_SECRET=YjSGL9GhyNMqUZjxL8X6vukUvoGS7EhT
```

### 2.4 Deploy:
Click **"Create Web Service"**
Wait karo (5-10 minutes)
**URL copy karo** (e.g., `https://todoapp-backend-xxx.onrender.com`)

---

## Step 3: Frontend Deploy - Vercel.com

### 3.1 Account Setup:
1. https://vercel.com pe jao
2. GitHub se sign in karo

### 3.2 New Project:
1. Click **"Add New..."** → **"Project"**
2. Import **Muzamilshah11/TodoApp-PIAIC**

### 3.3 Configure Project:
- **Framework**: Next.js (Auto detect hoga)
- **Root Directory**: `frontend`
- **Build Command**: `npm run build` (default)
- **Output Directory**: `.next` (default)

### 3.4 Environment Variables:
Add yeh 2 variables:

```
NEXT_PUBLIC_API_URL=https://todoapp-backend-xxx.onrender.com
BETTER_AUTH_SECRET=YjSGL9GhyNMqUZjxL8X6vukUvoGS7EhT
```

Note: `todoapp-backend-xxx` ki jagah apni actual Render URL daalna

### 3.5 Deploy:
Click **"Deploy"**
Wait karo (2-3 minutes)
**URL copy karo** (e.g., `https://todoapp-frontend.vercel.app`)

---

## Step 4: Update CORS (Important!)

1. Render Dashboard pe jao
2. Your Web Service → Environment
3. `FRONTEND_URL` ko update karo with actual Vercel URL
4. Backend restart hoga automatically

---

## ✅ Test Your App

1. **Register**: Vercel URL + `/register`
2. **Login**: Vercel URL + `/login`
3. **Add Tasks**: Test karo task create karna
4. **Refresh**: Verify data persist hota hai

---

## 📱 WhatsApp pe Live URL

Jab deploy ho jaye, yeh URLs copy karke WhatsApp +923481901987 pe send karna:

```
Frontend: https://todoapp-frontend-xxx.vercel.app
Backend: https://todoapp-backend-xxx.onrender.com
API Docs: https://todoapp-backend-xxx.onrender.com/docs
```

---

## 🆘 Common Issues

### CORS Error:
FRONTEND_URL environment variable update karo

### Database Error:
Neon URL check karo (sslmode=require hona chahiye)

### Auth Error:
BETTER_AUTH_SECRET frontend/backend dono mein same hona chahiye

---

**Ready? Start with Step 1 - Push to GitHub!**
