# API Specification: REST Endpoints

## Base URL

```
Development: http://localhost:8000
Production: https://api.todoapp.com
```

## Authentication

All endpoints except `/api/auth/*` require authentication via Bearer token in the Authorization header:

```
Authorization: Bearer <jwt_token>
```

## Endpoints

### Task Management

#### List All Tasks
```
GET /api/tasks
```

**Response:**
```json
{
  "tasks": [
    {
      "id": 1,
      "title": "Learn FastAPI",
      "description": "Study FastAPI documentation",
      "completed": false,
      "created_at": "2024-01-15T10:30:00Z",
      "updated_at": "2024-01-15T10:30:00Z"
    }
  ]
}
```

**Status Codes:**
- 200 OK - Success
- 401 Unauthorized - Missing or invalid token

---

#### Create Task
```
POST /api/tasks
```

**Request Body:**
```json
{
  "title": "Learn FastAPI",
  "description": "Study FastAPI documentation"
}
```

**Response:**
```json
{
  "id": 1,
  "title": "Learn FastAPI",
  "description": "Study FastAPI documentation",
  "completed": false,
  "created_at": "2024-01-15T10:30:00Z",
  "updated_at": "2024-01-15T10:30:00Z"
}
```

**Status Codes:**
- 201 Created - Success
- 400 Bad Request - Validation error
- 401 Unauthorized - Missing or invalid token

---

#### Get Task Details
```
GET /api/tasks/{id}
```

**Response:**
```json
{
  "id": 1,
  "title": "Learn FastAPI",
  "description": "Study FastAPI documentation",
  "completed": false,
  "created_at": "2024-01-15T10:30:00Z",
  "updated_at": "2024-01-15T10:30:00Z"
}
```

**Status Codes:**
- 200 OK - Success
- 401 Unauthorized - Missing or invalid token
- 404 Not Found - Task doesn't exist

---

#### Update Task
```
PUT /api/tasks/{id}
```

**Request Body:**
```json
{
  "title": "Learn FastAPI and SQLModel",
  "description": "Study both frameworks thoroughly"
}
```

**Response:**
```json
{
  "id": 1,
  "title": "Learn FastAPI and SQLModel",
  "description": "Study both frameworks thoroughly",
  "completed": false,
  "created_at": "2024-01-15T10:30:00Z",
  "updated_at": "2024-01-15T11:00:00Z"
}
```

**Status Codes:**
- 200 OK - Success
- 400 Bad Request - Validation error
- 401 Unauthorized - Missing or invalid token
- 404 Not Found - Task doesn't exist

---

#### Delete Task
```
DELETE /api/tasks/{id}
```

**Response:** Empty body

**Status Codes:**
- 204 No Content - Success
- 401 Unauthorized - Missing or invalid token
- 404 Not Found - Task doesn't exist

---

#### Toggle Task Completion
```
PATCH /api/tasks/{id}/complete
```

**Response:**
```json
{
  "id": 1,
  "title": "Learn FastAPI",
  "description": "Study FastAPI documentation",
  "completed": true,
  "created_at": "2024-01-15T10:30:00Z",
  "updated_at": "2024-01-15T12:00:00Z"
}
```

**Status Codes:**
- 200 OK - Success
- 401 Unauthorized - Missing or invalid token
- 404 Not Found - Task doesn't exist

### Authentication Endpoints (Proxied through frontend)

These endpoints are handled by Better Auth in the frontend:

```
POST /api/auth/register
POST /api/auth/login
POST /api/auth/logout
GET  /api/auth/session
```

## Error Response Format

All errors follow this structure:

```json
{
  "error": "Error description",
  "detail": "Detailed error message"
}
```

## Request/Response Models

### Task

```json
{
  "id": "integer",
  "title": "string (1-200 chars)",
  "description": "string (0-1000 chars, optional)",
  "completed": "boolean (default: false)",
  "created_at": "datetime",
  "updated_at": "datetime"
}
```

### CreateTaskRequest

```json
{
  "title": "string (required, 1-200 chars)",
  "description": "string (optional, max 1000 chars)"
}
```

### UpdateTaskRequest

```json
{
  "title": "string (optional, 1-200 chars)",
  "description": "string (optional, max 1000 chars)",
  "completed": "boolean (optional)"
}
```
