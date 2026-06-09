# Feature: Authentication (Better Auth + JWT)

## User Stories

### User Registration
**As a** new user  
**I want to** create an account  
**So that** I can use the Todo application

**Acceptance Criteria:**
- User can register with email and password
- Password must be at least 8 characters
- Email must be valid format and unique
- Account is created in Better Auth
- JWT token is issued upon successful registration

### User Login
**As a** registered user  
**I want to** log in to my account  
**So that** I can access my tasks

**Acceptance Criteria:**
- User can log in with email and password
- JWT token is issued upon successful authentication
- Token expires after 24 hours
- Invalid credentials return appropriate error

### Protected Routes
**As a** user  
**I want** my tasks to be private  
**So that** only I can see them

**Acceptance Criteria:**
- All API endpoints require valid JWT token
- Frontend routes require authentication
- Users can only access their own data
- Session persists across page refreshes

### Logout
**As a** logged-in user  
**I want to** log out  
**So that** I can secure my account

**Acceptance Criteria:**
- JWT token is invalidated
- User is redirected to login page
- All session data is cleared

## Authentication Flow

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│   Frontend   │     │ Better Auth  │     │   Backend    │
└──────────────┘     └──────────────┘     └──────────────┘
       │                   │                   │
       │  1. Register/     │                   │
       │     Login         │                   │
       │──────────────────>│                   │
       │                   │                   │
       │  2. JWT Token     │                   │
       │<──────────────────│                   │
       │                   │                   │
       │  3. API Request   │                   │
       │  + Authorization:  │                   │
       │    Bearer <token> │                   │
       │                   │                   │
       │──────────────────────────────────────>│
       │                   │                   │
       │                   │  4. Validate JWT  │
       │                   │<──────────────────│
       │                   │                   │
       │  5. Response      │                   │
       │<──────────────────────────────────────│
```

## JWT Configuration

### Token Structure
- **Header:** Algorithm and token type
- **Payload:** user_id, email, exp (expiration)
- **Signature:** Signed with JWT_SECRET

### Security Requirements
- **Expiration:** 24 hours
- **Storage:** HttpOnly cookies preferred (or secure local storage)
- **Transmission:** Always over HTTPS in production
- **Secret:** Minimum 32 characters, stored securely

## Frontend Auth State

```typescript
interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}
```

## Backend Middleware Requirements

1. Extract JWT from `Authorization: Bearer <token>` header
2. Validate token signature with JWT_SECRET
3. Extract user_id from token payload
4. Attach user_id to request state
5. Return 401 for missing/invalid tokens

## Error Handling

| Error Code | Description |
|------------|-------------|
| 400 | Invalid request format |
| 401 | Missing or invalid JWT token |
| 403 | Valid token but insufficient permissions |
| 409 | Email already exists (registration) |
| 429 | Too many login attempts |
