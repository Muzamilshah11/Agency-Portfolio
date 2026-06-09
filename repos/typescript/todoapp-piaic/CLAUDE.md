# TodoApp-PIAIC

## Project Description
A full-stack Todo application with modern technologies and secure authentication.

## Technology Stack

### Frontend
- Next.js 16+ (App Router)
- TypeScript
- Tailwind CSS
- Better Auth (JWT authentication)

### Backend
- FastAPI
- SQLModel (SQLAlchemy + Pydantic)
- PostgreSQL (Neon Serverless)
- PyJWT

## Quick Start

### Prerequisites
- Node.js 18+
- Python 3.11+
- PostgreSQL (or use Docker)

### Local Development

#### Using Docker Compose (Recommended)
```bash
# Start all services
docker-compose up -d

# Access the app
# Frontend: http://localhost:3000
# Backend API: http://localhost:8000
# API Docs: http://localhost:8000/docs
```

#### Manual Setup

1. **Backend Setup**
```bash
cd backend
cp .env.example .env
# Edit .env with your database URL

python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
python main.py
```

2. **Frontend Setup**
```bash
cd frontend
cp .env.example .env.local
# Edit .env.local with your API URL

npm install
npm run dev
```

## Environment Variables

### Backend (.env)
```
DATABASE_URL=postgresql+asyncpg://user:password@localhost:5432/todoapp
JWT_SECRET_KEY=your-super-secret-key
JWT_ALGORITHM=HS256
FRONTEND_URL=http://localhost:3000
BETTER_AUTH_SECRET=shared-secret
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:8000
BETTER_AUTH_SECRET=shared-secret
```

## API Endpoints

All endpoints require JWT authentication via `Authorization: Bearer <token>` header.

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/tasks | List all tasks |
| POST | /api/tasks | Create a new task |
| GET | /api/tasks/{id} | Get task details |
| PUT | /api/tasks/{id} | Update task |
| DELETE | /api/tasks/{id} | Delete task |
| PATCH | /api/tasks/{id}/complete | Toggle completion |

## Deployment

### Backend (Render)
1. Push code to GitHub
2. Connect repo to Render
3. Set environment variables
4. Deploy

### Frontend (Vercel)
1. Push code to GitHub
2. Import project in Vercel
3. Set environment variables
4. Deploy

## Spec-Driven Development

This project uses a spec-driven approach. See the `specs/` directory for:
- Feature specifications
- API contract
- Database schema
- UI component specifications

## Project Structure
```
TodoApp-PIAIC/
├── specs/              # Spec-driven development files
│   ├── features/
│   ├── api/
│   ├── database/
│   └── ui/
├── backend/            # FastAPI backend
│   ├── routes/
│   ├── models.py
│   ├── auth_middleware.py
│   └── ...
├── frontend/           # Next.js frontend
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   └── lib/
│   └── ...
├── docker-compose.yml  # Development environment
├── render.yaml         # Render deployment config
└── vercel.json         # Vercel deployment config
```

## License
MIT
