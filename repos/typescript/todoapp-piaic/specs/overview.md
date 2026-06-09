# TodoApp-PIAIC Specification Overview

## Project Description
A full-stack Todo application built with modern technologies, featuring secure authentication, task management, and a responsive UI.

## Technology Stack

### Frontend
- **Framework:** Next.js 16+ (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Authentication:** Better Auth with JWT

### Backend
- **Framework:** FastAPI
- **Language:** Python 3.11+
- **ORM:** SQLModel
- **Database:** Neon Serverless PostgreSQL

## Core Features

### 1. Task CRUD Operations
- Create new tasks with title and description
- Read/View all tasks for authenticated user
- Read/View single task details
- Update task information
- Delete tasks
- Toggle task completion status

### 2. Authentication
- User registration
- User login with JWT tokens
- Protected routes
- Row-level security (users only see their own tasks)

## API Endpoints

### Task Endpoints
All endpoints require JWT authentication in the Authorization header.

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/tasks | List all tasks for current user |
| POST | /api/tasks | Create a new task |
| GET | /api/tasks/{id} | Get task details |
| PUT | /api/tasks/{id} | Update entire task |
| DELETE | /api/tasks/{id} | Delete a task |
| PATCH | /api/tasks/{id}/complete | Toggle completion status |

## UI Components

### TaskForm
- Form for creating and editing tasks
- Title input (required, 1-200 chars)
- Description textarea (optional, max 1000 chars)
- Submit button with loading state

### TaskItem
- Display individual task
- Shows title, description (collapsed), completion status
- Edit and delete actions
- Toggle completion checkbox

### TaskList
- Displays list of TaskItem components
- Empty state when no tasks
- Loading skeleton

## Security Model

1. JWT tokens are issued by Better Auth
2. FastAPI middleware validates JWT tokens
3. All API routes extract user_id from JWT
4. Database queries filter by authenticated user_id
5. No user can access another user's tasks
