# Frontend - TodoApp

## Overview
Next.js 16+ frontend for the TodoApp with Better Auth integration, TypeScript, and Tailwind CSS.

## Technology Stack
- Next.js: React framework with App Router
- TypeScript: Type-safe JavaScript
- Tailwind CSS: Utility-first CSS framework
- Better Auth: Authentication library with JWT support

## Project Structure
```
frontend/
├── next.config.js         # Next.js configuration
├── package.json           # Dependencies
├── tailwind.config.js     # Tailwind configuration
├── tsconfig.json          # TypeScript configuration
├── src/
│   ├── app/              # Next.js App Router pages
│   │   ├── layout.tsx    # Root layout with AuthProvider
│   │   ├── page.tsx      # Home page (todo list)
│   │   ├── login/        # Login page
│   │   └── register/     # Register page
│   ├── components/       # React components
│   │   ├── TaskForm.tsx  # Task creation form
│   │   ├── TaskItem.tsx  # Individual task component
│   │   └── TaskList.tsx  # Task list component
│   └── lib/             # Utilities
│       ├── api.ts       # API client
│       ├── better-auth.ts # Better Auth configuration
│       └── auth-context.tsx # Authentication context
```

## Environment Variables
Copy `.env.local` and fill in your values:
- NEXT_PUBLIC_API_URL: Backend API URL
- BETTER_AUTH_SECRET: Must match backend JWT secret

## Running Locally
```bash
cd frontend
# Install dependencies
npm install

# Run development server
npm run dev
```

## Authentication Flow
1. User registers/logs in via Better Auth
2. JWT token is stored automatically by Better Auth
3. Token is extracted and sent with API requests via Authorization header
4. Backend validates JWT and returns user-specific data

## API Integration
- All API calls go through `/lib/api.ts`
- JWT token is automatically attached to requests
- Error handling is consistent across all endpoints

## Protected Routes
All routes except `/login` and `/register` require authentication.
The `AuthProvider` component handles route protection automatically.
