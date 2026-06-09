# ✅ Todo Full-Stack Web Application

A modern, professional Todo application built with Next.js 16+, FastAPI, and Better Auth.

[![Tech Stack](https://img.shields.io/badge/Tech-Next.js%20|%20FastAPI%20|%20PostgreSQL-blue)](https://github.com/Muzamilshah11/TodoApp-PIAIC)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---

## 🚀 Live Demo

- **Frontend:** [https://todoapp-frontend-xxx.vercel.app](https://todoapp-frontend-xxx.vercel.app) *(Update after deployment)*
- **Backend API:** [https://todoapp-backend-xxx.onrender.com](https://todoapp-backend-xxx.onrender.com) *(Update after deployment)*
- **API Docs:** [https://todoapp-backend-xxx.onrender.com/docs](https://todoapp-backend-xxx.onrender.com/docs)

-----

## 📸 Screenshots

*(Add screenshots here after deployment)*

---

## ✨ Features

### Core Features
- ✅ **User Authentication** - Sign up/Login with Better Auth + JWT
- ✅ **Create Tasks** - Add new todos with title and description
- ✅ **Read Tasks** - View all your tasks in a beautiful interface
- ✅ **Update Tasks** - Edit task details anytime
- ✅ **Delete Tasks** - Remove completed or unwanted tasks
- ✅ **Toggle Completion** - Mark tasks as done/undone with one click
- ✅ **User Isolation** - Each user only sees their own tasks

### Technical Features
- 🔐 **JWT Authentication** - Secure stateless auth with Bearer tokens
- 🎨 **Responsive UI** - Works on mobile, tablet, and desktop
- ⚡ **FastAPI Backend** - High-performance Python API
- 🗄️ **PostgreSQL Database** - Reliable data persistence with Neon
- 🔄 **Real-time Updates** - Instant UI updates on actions
- 🛡️ **CORS Protected** - Secure cross-origin requests

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | Next.js 16+ (App Router), TypeScript, Tailwind CSS |
| **Backend** | Python FastAPI, SQLModel |
| **Database** | Neon Serverless PostgreSQL |
| **Authentication** | Better Auth with JWT |
| **Deployment** | Vercel (Frontend), Render (Backend) |

---

## 📁 Project Structure

```
TodoApp-PIAIC/
├── 📁 frontend/                 # Next.js Frontend
│   ├── src/
│   │   ├── app/                # Next.js pages (login, register, dashboard)
│   │   ├── components/         # React components (TaskForm, TaskItem, TaskList)
│   │   └── lib/                # API client, Auth context, Better Auth config
│   ├── package.json            # Node dependencies
│   └── next.config.js          # Next.js configuration
├── 📁 backend/                 # FastAPI Backend
│   ├── routes/
│   │   ├── auth.py             # Auth endpoints
│   │   └── tasks.py            # Task CRUD endpoints
│   ├── models.py               # SQLModel database models
│   ├── auth_middleware.py      # JWT validation
│   ├── db.py                   # Database connection
│   ├── main.py                 # FastAPI application
│   └── requirements.txt        # Python dependencies
├── 📁 specs/                   # Project specifications
│   ├── features/               # Feature requirements
│   ├── api/                    # API documentation
│   ├── database/               # Schema definitions
│   └── ui/                     # UI specifications
├── 📁 .spec-kit/               # Spec-Kit configuration
├── docker-compose.yml          # Local development setup
├── render.yaml                 # Render deployment config
└── README.md                   # This file
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- Python 3.11+
- PostgreSQL (or use Neon free tier)

### Local Development

```bash
# 1. Clone repository
git clone https://github.com/Muzamilshah11/TodoApp-PIAIC.git
cd TodoApp-PIAIC

# 2. Setup Backend
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt

# 3. Setup Environment
cp .env.example .env
# Edit .env with your Neon PostgreSQL URL and JWT secrets

# 4. Run Backend
uvicorn main:app --reload --port 8000

# 5. Setup Frontend (new terminal)
cd frontend
npm install

# 6. Setup Environment
cp .env.example .env.local

# 7. Run Frontend
npm run dev
```

**Access the app:**
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs

---

## 🐳 Docker Compose (Easy Setup)

```bash
# Start everything with one command
docker-compose up -d

# Access:
# Frontend: http://localhost:3000
# API: http://localhost:8000
```

---

## 📦 Deployment Guide

### Backend (Render)

1. Go to [https://render.com](https://render.com)
2. Click **New +** → **Web Service**
3. Connect your GitHub repository
4. Configure:
   - **Name:** `todoapp-backend`
   - **Runtime:** Python 3
   - **Root Directory:** `backend`
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `gunicorn -w 4 -k uvicorn.workers.UvicornWorker main:app`
5. Add Environment Variables:
   ```env
   DATABASE_URL=your-neon-postgresql-url
   JWT_SECRET_KEY=your-secret-key
   BETTER_AUTH_SECRET=your-auth-secret
   FRONTEND_URL=https://your-frontend-url.vercel.app
   ```
6. Click **Create Web Service**

### Frontend (Vercel)

1. Go to [https://vercel.com/new](https://vercel.com/new)
2. Import your GitHub repository
3. Configure:
   - **Root Directory:** `frontend`
   - **Framework:** Next.js
4. Add Environment Variables:
   ```env
   NEXT_PUBLIC_API_URL=https://your-backend.onrender.com
   BETTER_AUTH_SECRET=your-auth-secret
   ```
5. Click **Deploy**

---

## 🔐 Authentication Flow

```
User Login → Better Auth Issues JWT → Frontend Sends JWT in Header
         ↓                                                     ↓
    Backend Verifies JWT → Extracts User ID → Returns User's Data Only
```

**Security Features:**
- Bearer token authentication
- JWT expiration (7 days default)
- Row-level security - users cannot access others' data
- CORS protection for cross-origin requests

---

## 📝 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | User login |
| POST | `/api/auth/register` | User registration |
| GET | `/api/auth/me` | Get current user |

### Tasks
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/{user_id}/tasks` | List all tasks |
| POST | `/api/{user_id}/tasks` | Create new task |
| GET | `/api/{user_id}/tasks/{id}` | Get task details |
| PUT | `/api/{user_id}/tasks/{id}` | Update task |
| DELETE | `/api/{user_id}/tasks/{id}` | Delete task |
| PATCH | `/api/{user_id}/tasks/{id}/complete` | Toggle completion |

**Auth Header Required:**
```
Authorization: Bearer <jwt_token>
```

---

## 🧪 Testing

```bash
# Backend tests
cd backend
pytest

# Frontend tests
cd frontend
npm test
```

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👤 Author

**Muzamil Shah**
- GitHub: [@Muzamilshah11](https://github.com/Muzamilshah11)
- Project: [TodoApp-PIAIC](https://github.com/Muzamilshah11/TodoApp-PIAIC)

---

## 🙏 Acknowledgments

- PIAIC for the Hackathon II project
- Spec-Kit for spec-driven development
- Better Auth for authentication

---

**⭐ Star this repo if you found it helpful!**
