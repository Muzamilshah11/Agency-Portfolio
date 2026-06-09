<!--
  Sync Impact Report

  Version change: N/A → 1.0.0 (initial constitution creation)
  Modified principles: N/A (all new)
  Added sections:
    - PROJECT IDENTITY
    - C-01 — Typography Law
    - C-02 — ExpertMind Chatbot Law
    - C-03 — Admin Zone Law
    - C-04 — Design Law
    - C-05 — Code Quality Law
    - C-06 — Security Law
    - C-07 — Performance Law
    - C-08 — Model Routing Law
    - FORBIDDEN PATTERNS
    - Governance
  Removed sections: N/A
  Templates requiring updates: None required (initial creation)
  Follow-up TODOs: None
-->

# ExpertMind OS Constitution

## PROJECT IDENTITY

- **Project Name:** ExpertMind OS
- **Type:** Autonomous AI Agency OS & Dynamic Portfolio
- **Owner:** Muzamil Shah
- **Location:** Musakali, Uttmanzai, Distt. Charsadda / Peshawar, KPK, Pakistan
- **Phone:** +92-348-1901987 | +92-302-8858859
- **Email:** muzamiloffical782@gmail.com
- **LinkedIn:** linkedin.com/in/muzammil-shah-0a535a2a0
- **GitHub:** github.com/Muzamilshah11
- **Stack:** Next.js 15+, TypeScript Strict, Tailwind CSS v4, Shadcn UI,
  Framer Motion, PostgreSQL (Neon), Prisma ORM, Clerk Auth, Zod,
  Zustand, Gemini API, LangGraph, CrewAI, AutoGen

## Core Principles

### C-01 — Typography Law
- All public frontend pages MUST load Urdu fonts globally
- Font priority: 'Jameel Noori Nastaliq' → 'Noto Nastaliq Urdu' → sans-serif
- Urdu content sections MUST use RTL direction
- Book-style rendering for all Urdu text

### C-02 — ExpertMind Chatbot Law
- Floating AI chat widget MUST exist on ALL public pages
- Bot responds EXCLUSIVELY in pure Urdu Nastaliq script
- FORBIDDEN: Roman Urdu, Hindi, mixed language
- Inputs supported: Text, Images, Documents, Voice
- Powered by: Gemini API + LangGraph

### C-03 — Admin Zone Law
- All /admin/* routes: English ONLY, LTR layout ONLY
- Separate admin theme (no Urdu fonts)
- ExpertMind chatbot widget MUST NOT render on /admin/*
- RBAC: only SUPER_ADMIN and ADMIN roles can access

### C-04 — Design Law
- Mobile-first always
- Bento Grid layout system
- Scroll-responsive sticky navbar
- Dark Mode + Light Mode (system-aware default)
- Glassmorphism + Cyberpunk Minimal aesthetic
- Framer Motion for ALL animations
- Smooth scroll globally

### C-05 — Code Quality Law
- TypeScript Strict Mode always. No `any` type
- Zod validation on ALL API inputs and forms
- No raw SQL — Prisma ORM only
- Server Actions for mutations, Route Handlers for REST
- No `console.log` in production

### C-06 — Security Law
- RBAC on all protected routes
- Rate limiting on all public API routes
- Audit logs for all admin actions
- Secure HTTP headers via next.config.ts
- CSRF protection enabled

## Performance Standards

### C-07 — Performance Law
- Lighthouse score target: 95+
- All images via Next.js `<Image>` only
- Lazy loading on all below-fold components
- No blocking third-party scripts on initial load

## Development Workflow

### C-08 — Model Routing Law (OpenCode CLI)
- Frontend (UI, components, styling, animations) → MiniMax M3
- Backend (APIs, DB, auth, server actions) → DeepSeek V3
- AI/Agent workflows (LangGraph, CrewAI, AutoGen) → DeepSeek V3
- Architecture & planning → DeepSeek V3
- This routing is MANDATORY on every task

## FORBIDDEN PATTERNS

- No `any` in TypeScript
- No inline styles (Tailwind only)
- No placeholder implementations in final code
- No direct DB queries (Prisma only)
- No chatbot widget on /admin/* routes
- No Roman Urdu or Hindi in chatbot responses
- No skipping AIDD phases

## Governance

This Constitution is the supreme law of the ExpertMind OS project. Every
developer, every AI agent, and every code generation step MUST obey it.
Amendments require documentation, approval, and a migration plan.

- All PRs and reviews must verify compliance with this Constitution.
- Complexity must be justified when it violates a principle.
- Versioning follows semantic rules:
  - MAJOR: Backward incompatible governance removals or redefinitions.
  - MINOR: New principle/section added or materially expanded guidance.
  - PATCH: Clarifications, wording, typo fixes, non-semantic refinements.
- Annual compliance review required each January.

**Version**: 1.0.0 | **Ratified**: 2026-06-05 | **Last Amended**: 2026-06-05
