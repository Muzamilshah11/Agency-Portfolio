# Backend - TodoApp API

## Overview
FastAPI-based backend for the TodoApp with SQLModel ORM and JWT authentication.

## Technology Stack
- FastAPI: Modern, fast web framework
- SQLModel: SQL ORM for Python (combines SQLAlchemy + Pydantic)
- Async PostgreSQL: asyncpg for async database operations
- PyJWT: JWT token handling

## Project Structure
```
backend/
├── main.py           # FastAPI application entry point
├── models.py         # SQLModel schema definitions
├── db.py            # Database configuration and session management
├── auth_middleware.py # JWT authentication middleware
├── requirements.txt  # Python dependencies
├── Dockerfile       # Container configuration
├── .env.example     # Environment variable template
└── routes/
    ├── auth.py      # Authentication routes
    └── tasks.py     # Task CRUD operations
```

## Environment Variables
Copy `.env.example` to `.env` and fill in your values:
- DATABASE_URL: PostgreSQL connection string
- JWT_SECRET_KEY: Secret for JWT signing (must match frontend)
- FRONTEND_URL: CORS allowed origin
- BETTER_AUTH_SECRET: Shared secret with Better Auth

## Running Locally
```bash
cd backend
# Create virtual environment
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Set environment and run
python main.py
```

## API Documentation
When running, visit:
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## Authentication
All task endpoints require JWT authentication via Bearer token in the Authorization header.

JWT tokens are issued by Better Auth in the frontend and validated in this backend.

## Database Migrations
Tables are auto-created on startup. For production, consider using Alembic for migrations.
