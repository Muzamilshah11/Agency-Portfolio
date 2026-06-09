# 🚀 Complete Deployment Guide

This guide walks you through deploying the Todo Full-Stack Web Application to production.

---

## 📋 Pre-Deployment Checklist

- [ ] GitHub repository is updated with latest code
- [ ] Neon PostgreSQL database is created
- [ ] Render account created (free)
- [ ] Vercel account created (free)

---

## 🗄️ Step 1: Database Setup (Neon)

Already done ✅

**Database URL:** `postgresql+asyncpg://neondb_owner:npg_sJRDQXh3lg4C@ep-still-tree-a7x4tdrd-pooler.ap-southeast-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require`

---

## 🔧 Step 2: Environment Variables

### Backend Environment (Render)

```env
DATABASE_URL=postgresql+asyncpg://neondb_owner:npg_sJRDQXh3lg4C@ep-still-tree-a7x4tdrd-pooler.ap-southeast-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require
JWT_SECRET_KEY=YjSGL9GhyNMqUZjxL8X6vukUvoGS7EhT
JWT_ALGORITHM=HS256
JWT_ACCESS_TOKEN_EXPIRE_MINUTES=1440
FRONTEND_URL=https://[YOUR-VERCEL-URL].vercel.app
BETTER_AUTH_SECRET=YjSGL9GhyNMqUZjxL8X6vukUvoGS7EhT
```

### Frontend Environment (Vercel)

```env
NEXT_PUBLIC_API_URL=https://[YOUR-RENDER-URL].onrender.com
BETTER_AUTH_SECRET=YjSGL9GhyNMqUZjxL8X6vukUvoGS7EhT
```

---

## 🚀 Step 3: Deploy Backend (Render)

### 3.1 Create Web Service

1. Go to [https://dashboard.render.com](https://dashboard.render.com)
2. Click **"New +"** → **"Web Service"**
3. Select **"Build and deploy from a Git repository"**
4. Connect your GitHub account and select `TodoApp-PIAIC`

### 3.2 Configure Build

| Setting | Value |
|---------|-------|
| **Name** | `todoapp-backend` |
| **Runtime** | Python 3 |
| **Branch** | `main` |
| **Root Directory** | `backend` |
| **Build Command** | `pip install -r requirements.txt` |
| **Start Command** | `gunicorn -w 4 -k uvicorn.workers.UvicornWorker main:app` |

### 3.3 Add Environment Variables

Click **"Add Environment Variables"** and add these:

```
DATABASE_URL=postgresql+asyncpg://neondb_owner:npg_sJRDQXh3lg4C@ep-still-tree-a7x4tdrd-pooler.ap-southeast-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require
JWT_SECRET_KEY=YjSGL9GhyNMqUZjxL8X6vukUvoGS7EhT
JWT_ALGORITHM=HS256
FRONTEND_URL=https://todoapp-frontend.vercel.app
BETTER_AUTH_SECRET=YjSGL9GhyNMqUZjxL8X6vukUvoGS7EhT
```

### 3.4 Deploy

Click **"Create Web Service"**

Wait 5-10 minutes for deployment.

### 3.5 Copy Backend URL

Once deployed, copy your backend URL:
```
https://todoapp-backend-abc123.onrender.com
```

---

## 🎨 Step 4: Deploy Frontend (Vercel)

### 4.1 Create New Project

1. Go to [https://vercel.com/new](https://vercel.com/new)
2. Import `Muzamilshah11/TodoApp-PIAIC` from GitHub

### 4.2 Configure Project

| Setting | Value |
|---------|-------|
| **Framework** | Next.js |
| **Root Directory** | `frontend` |

### 4.3 Add Environment Variables

Add these variables:

```
NEXT_PUBLIC_API_URL=<PASTE YOUR RENDER BACKEND URL HERE>
BETTER_AUTH_SECRET=YjSGL9GhyNMqUZjxL8X6vukUvoGS7EhT
```

**Important:** Replace `<PASTE YOUR RENDER BACKEND URL HERE>` with actual URL from Step 3!

Example:
```
NEXT_PUBLIC_API_URL=https://todoapp-backend-abc123.onrender.com
```

### 4.4 Deploy

Click **"Deploy"**

Wait 2-3 minutes for deployment.

### 4.5 Copy Frontend URL

Once deployed, copy your frontend URL:
```
https://todoapp-frontend-xyz789.vercel.app
```

---

## 🔗 Step 5: Update CORS (IMPORTANT!)

After getting the Vercel URL, update the backend:

1. Go to [https://dashboard.render.com](https://dashboard.render.com)
2. Click your Web Service (`todoapp-backend`)
3. Go to **Environment** tab
4. Find `FRONTEND_URL` and update it:
   ```
   FRONTEND_URL=https://[YOUR-ACTUAL-VERCEL-URL].vercel.app
   ```
5. Click **Save Changes**
6. Service will restart automatically

---

## ✅ Step 6: Test Your App

### 6.1 Open Frontend

Navigate to your Vercel URL:
```
https://[YOUR-VERCEL-URL].vercel.app
```

### 6.2 Create Account

1. Click **Register**
2. Fill in email and password (minimum 8 characters)
3. Submit

### 6.3 Login

1. Use your credentials
2. You should see the dashboard

### 6.4 Test Features

- [ ] Create a new task
- [ ] Mark task as complete
- [ ] Edit task
- [ ] Delete task
- [ ] Refresh page - tasks should persist
- [ ] Logout and login again

---

## 🐛 Troubleshooting

### CORS Error
```
Access to fetch at '...' from origin '...' has been blocked by CORS policy
```
**Solution:** Update `FRONTEND_URL` in Render environment variables.

### Database Connection Error
```
Error connecting to database
```
**Solution:** Verify `DATABASE_URL` in Render matches Neon connection string.

### Authentication Error
```
401 Unauthorized
```
**Solution:** Backend and frontend `BETTER_AUTH_SECRET` must match.

---

## 📱 Live URLs

After successful deployment, your app will be live at:

```
🌐 Frontend: https://[your-vercel-url].vercel.app
🔧 Backend: https://[your-render-url].onrender.com
📚 API Docs: https://[your-render-url].onrender.com/docs
```

---

## 🎯 Post-Deployment

- Update README.md with your actual live URLs
- Share your app!
- Add screenshots to README

---

**Need Help?** Check the [README.md](./README.md) for detailed documentation.
