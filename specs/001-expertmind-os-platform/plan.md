# Implementation Plan: ExpertMind OS — Agency & Portfolio Platform

**Branch**: `001-expertmind-os-platform` | **Date**: 2026-06-05 | **Spec**: [specification.md](./specification.md)
**Input**: Feature specification from `specs/001-expertmind-os-platform/spec.md`

---

## Summary

Build ExpertMind OS — a single Next.js 15 (App Router) application combining an
AI agency platform, dynamic portfolio, real-time complaint cell, media hub,
research repository, AI chatbot, admin dashboard, and client portal. The
application uses PostgreSQL (Neon), Prisma ORM, Clerk Auth, Gemini API,
LangGraph, and CrewAI — delivered across 11 sprints with 58 granular tasks.

## Technical Context

**Language/Version**: TypeScript 5+ (Strict), Node.js 20+ LTS
**Primary Dependencies**: Next.js 15, Tailwind CSS v4, Shadcn UI, Framer Motion, Prisma, Zod, Zustand, Clerk, Gemini API, LangGraph, CrewAI, AutoGen, Supabase Realtime, react-pdf
**Storage**: PostgreSQL 16 (Neon DB), pgvector extension for RAG embeddings, Vercel Blob / Supabase Storage for file uploads
**Testing**: Vitest (unit), Playwright (E2E)
**Target Platform**: Web (Vercel serverless), iOS Safari + Android Chrome
**Project Type**: Web application (single Next.js app with frontend + backend)
**Performance Goals**: Lighthouse 95+ across all public pages, chatbot <5s response, real-time updates <2s
**Constraints**: Urdu Nastaliq fonts on all public pages, RTL layout for Urdu content, English/LTR only for admin, no chatbot widget on /admin/*, TypeScript strict mode, Zod validation on all inputs
**Scale/Scope**: Single-user portfolio + multi-user agency with admin + client portal, target 10k monthly visitors, 1k concurrent users

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Constitution Rule | Compliance Check | Status |
|-------------------|------------------|--------|
| C-01 Typography Law | Urdu fonts loaded globally, RTL for Urdu sections | ✅ PASS |
| C-02 ExpertMind Chatbot Law | Widget on all public pages, Urdu-only responses | ✅ PASS |
| C-03 Admin Zone Law | Admin routes English/LTR, no widget, RBAC | ✅ PASS |
| C-04 Design Law | Mobile-first, Bento Grid, sticky navbar, dark/light mode, glassmorphism, Framer Motion | ✅ PASS |
| C-05 Code Quality Law | TypeScript strict, Zod validation, Prisma only, Server Actions for mutations | ✅ PASS |
| C-06 Security Law | RBAC, rate limiting, audit logs, secure headers, CSRF | ✅ PASS |
| C-07 Performance Law | Lighthouse 95+, Next.js Image, lazy loading, no blocking scripts | ✅ PASS |
| C-08 Model Routing Law | MiniMax M3 for frontend, DeepSeek V3 for backend/AI | ✅ PASS |
| Forbidden Patterns | No `any`, no inline styles, no placeholders, no raw SQL, no widget on admin | ✅ PASS |

**No violations found.** Complexity tracking not required.

## Project Structure

### Documentation (this feature)

```text
specs/001-expertmind-os-platform/
├── specification.md         # Full feature specification
├── architecture.md          # System architecture
├── plan.md                  # Implementation plan (this file)
├── task-breakdown.md        # Granular task breakdown
├── implementation-plan.md   # Sprint-based execution
├── folder-structure.md      # Complete project tree
├── research.md              # Phase 0 research output
├── data-model.md            # Phase 1 data model
├── quickstart.md            # Phase 1 quickstart guide
├── checklists/
│   └── requirements.md      # Spec quality checklist
├── contracts/               # API contracts
│   ├── openapi.yaml
│   └── api-endpoints.md
└── tasks.md                 # Phase 2 (sp.tasks output)
```

### Source Code (repository root)

```text
expertmind-os/
├── prisma/
├── src/
│   ├── app/                 # Next.js App Router
│   ├── components/          # React components
│   ├── lib/                 # Utilities, clients
│   ├── server/              # Server Actions, services, AI
│   └── types/               # TypeScript types
├── public/
├── tests/
└── config files
```

**Structure Decision**: Single Next.js 15 App Router project (Option 2: web
application) with clear separation via `src/` directory. No separate backend
repo — all backend logic lives in Server Actions and Route Handlers within the
same Next.js app. Full tree documented in `folder-structure.md`.

## Complexity Tracking

> No constitution violations detected. Complexity tracking skipped.
