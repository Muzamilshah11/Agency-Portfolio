---
id: PHR-001
title: Generate ExpertMind OS Constitution
stage: constitution
date: 2026-06-05
surface: agent
model: deepseek-v4-flash-free
feature: none
branch: master
user: Muzamil Shah
command: /sp.constitution
labels: ["constitution", "governance", "principles", "project-identity"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - .specify/memory/constitution.md
tests:
  - none
---

## Prompt

You are a Principal AI Architect. Your ONLY task right now is to generate
a `constitution.md` file for the ExpertMind OS project.

This file is the supreme law of the project. Every developer, every AI
agent, and every code generation step MUST obey it.

Generate `constitution.md` with the following sections:

---

## PROJECT IDENTITY
- Project Name: ExpertMind OS
- Type: Autonomous AI Agency OS & Dynamic Portfolio
- Owner: Muzamil Shah
- Location: Musakali, Uttmanzai, Distt. Charsadda / Peshawar, KPK, Pakistan
- Phone: +92-348-1901987 | +92-302-8858859
- Email: muzamiloffical782@gmail.com
- LinkedIn: linkedin.com/in/muzammil-shah-0a535a2a0
- GitHub: github.com/Muzamilshah11
- Stack: Next.js 15+, TypeScript Strict, Tailwind CSS v4, Shadcn UI,
  Framer Motion, PostgreSQL (Neon), Prisma ORM, Clerk Auth, Zod,
  Zustand, Gemini API, LangGraph, CrewAI, AutoGen

---

## CONSTITUTION RULES (NEVER VIOLATE)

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

### C-07 — Performance Law
- Lighthouse score target: 95+
- All images via Next.js <Image> only
- Lazy loading on all below-fold components
- No blocking third-party scripts on initial load

### C-08 — Model Routing Law (OpenCode CLI)
- Frontend (UI, components, styling, animations) → MiniMax M3
- Backend (APIs, DB, auth, server actions) → DeepSeek V3
- AI/Agent workflows (LangGraph, CrewAI, AutoGen) → DeepSeek V3
- Architecture & planning → DeepSeek V3
- This routing is MANDATORY on every task

---

## FORBIDDEN PATTERNS
- No `any` in TypeScript
- No inline styles (Tailwind only)
- No placeholder implementations in final code
- No direct DB queries (Prisma only)
- No chatbot widget on /admin/* routes
- No Roman Urdu or Hindi in chatbot responses
- No skipping AIDD phases

---

Save as `constitution.md` in project root.
Do not generate any code yet.
Confirm: "Constitution generated. Ready for sp.specify."

You **MUST** consider the user input before proceeding (if not empty).

## Outline

You are updating the project constitution at `.specify/memory/constitution.md`. This file is a TEMPLATE containing placeholder tokens in square brackets (e.g. `[PROJECT_NAME]`, `[PRINCIPLE_1_NAME]`). Your job is to (a) collect/derive concrete values, (b) fill the template precisely, and (c) propagate any amendments across dependent artifacts.

[Full outline instructions followed — see constitution.md output for complete result]

## Response snapshot

Generated ExpertMind OS constitution v1.0.0 at `.specify/memory/constitution.md`. The template was fully populated with 8 constitutional rules (C-01 through C-08) covering typography, chatbot, admin zone, design, code quality, security, performance, and model routing. Added PROJECT IDENTITY, FORBIDDEN PATTERNS, and Governance sections. All template placeholders replaced with concrete values. Templates checked for consistency — no updates required. PHR created at `history/prompts/constitution/PHR-001-generate-expertmind-constitution.constitution.prompt.md`.

## Outcome

- ✅ Impact: Created foundational constitution document for ExpertMind OS project
- 🧪 Tests: none
- 📁 Files: .specify/memory/constitution.md
- 🔁 Next prompts: /sp.specify for feature specification
- 🧠 Reflection: First constitution establishes all 8 non-negotiable rules. Project identity clearly defined for developer/agent orientation.

## Evaluation notes (flywheel)

- Failure modes observed: None
- Graders run and results (PASS/FAIL): PASS
- Prompt variant (if applicable): constitution-initial
- Next experiment (smallest change to try): N/A
