# Project Folder Structure: ExpertMind OS

**Branch**: `001-expertmind-os-platform`

---

```
expertmind-os/
│
├── .env.example                    # Environment variable template
├── .env.local                      # Local environment variables (gitignored)
├── .gitignore
├── .prettierrc
├── .eslintrc.json
├── next.config.ts                  # Next.js config (security headers, images)
├── tailwind.config.ts              # Tailwind CSS v4 config
├── postcss.config.mjs
├── tsconfig.json                   # TypeScript strict mode
├── package.json
├── pnpm-lock.yaml
├── Dockerfile                      # Node 20 + pnpm
├── docker-compose.yml              # App + PostgreSQL local dev
│
├── prisma/
│   ├── schema.prisma               # Full DB schema (21 models)
│   ├── migrations/                  # Auto-generated migrations
│   └── seed.ts                     # Seed data (services, departments, roles)
│
├── public/
│   ├── fonts/
│   │   ├── JameelNooriNastaliq.woff2
│   │   └── NotoNastaliqUrdu.woff2
│   ├── images/
│   │   ├── logo.svg
│   │   ├── og-default.png          # Default Open Graph image
│   │   └── resume-preview.png
│   └── resumes/                    # Generated PDF resumes
│
├── src/
│   ├── app/                        # Next.js 15 App Router
│   │   ├── layout.tsx              # Root layout: fonts, ThemeProvider, ClerkProvider, widget
│   │   ├── globals.css             # Tailwind base + Urdu fonts + RTL + theme vars
│   │   ├── not-found.tsx           # Custom 404 page
│   │   ├── error.tsx               # Global error boundary
│   │   │
│   │   ├── (public)/               # Route group: public pages
│   │   │   ├── page.tsx            # Homepage — Bento Grid hero
│   │   │   ├── about/
│   │   │   │   └── page.tsx        # About — timeline, languages, hobbies
│   │   │   ├── resume/
│   │   │   │   └── page.tsx        # Resume — CV display + PDF download
│   │   │   ├── projects/
│   │   │   │   └── page.tsx        # Projects — filterable card grid
│   │   │   ├── research/
│   │   │   │   └── page.tsx        # Research — papers listing + citations
│   │   │   ├── services/
│   │   │   │   └── page.tsx        # Services — Bento grid service cards
│   │   │   ├── contact/
│   │   │   │   └── page.tsx        # Contact — form + map + social links
│   │   │   └── expertmind/
│   │   │       └── page.tsx        # ExpertMind AI — full chat page
│   │   │
│   │   ├── complaints/             # Module M-03: Complaint Cell
│   │   │   ├── page.tsx            # Complaint submission form
│   │   │   └── [ticketId]/
│   │   │       └── page.tsx        # Ticket status tracking + timeline
│   │   │
│   │   ├── blog/                   # Module M-04: Media Hub
│   │   │   ├── page.tsx            # Blog listing (paginated, filters, search)
│   │   │   └── [slug]/
│   │   │       └── page.tsx        # Blog post (MDX)
│   │   │
│   │   ├── admin/                  # Module M-07: Admin Dashboard
│   │   │   ├── layout.tsx          # Admin layout: English, LTR, sidebar, no widget
│   │   │   ├── page.tsx            # Admin dashboard — analytics + charts
│   │   │   ├── users/
│   │   │   │   └── page.tsx        # User CRUD table
│   │   │   ├── tickets/
│   │   │   │   ├── page.tsx        # Ticket management list
│   │   │   │   └── [id]/
│   │   │   │       └── page.tsx    # Ticket detail + timeline
│   │   │   ├── content/
│   │   │   │   ├── posts/
│   │   │   │   │   ├── page.tsx    # Posts list
│   │   │   │   │   ├── new/
│   │   │   │   │   │   └── page.tsx # Create post (rich editor)
│   │   │   │   │   └── [id]/
│   │   │   │   │       ├── page.tsx # Edit post
│   │   │   │   │       └── edit/
│   │   │   │   │           └── page.tsx
│   │   │   │   ├── projects/
│   │   │   │   │   └── page.tsx    # Projects CRUD
│   │   │   │   └── services/
│   │   │   │       └── page.tsx    # Services CRUD
│   │   │   ├── analytics/
│   │   │   │   └── page.tsx        # Charts: tickets by status, leads by month
│   │   │   ├── logs/
│   │   │   │   └── page.tsx        # Audit log viewer
│   │   │   └── settings/
│   │   │       └── page.tsx        # Admin settings
│   │   │
│   │   ├── portal/                 # Module M-08: Client Portal
│   │   │   ├── layout.tsx          # Client portal layout
│   │   │   ├── page.tsx            # Client dashboard
│   │   │   ├── projects/
│   │   │   │   └── page.tsx        # Project status tracking
│   │   │   ├── invoices/
│   │   │   │   └── page.tsx        # Invoice listing
│   │   │   └── messages/
│   │   │       └── page.tsx        # Message thread with admin
│   │   │
│   │   └── api/                    # Route Handlers (REST)
│   │       ├── services/
│   │       │   └── route.ts        # GET /api/services
│   │       ├── tickets/
│   │       │   ├── route.ts        # POST /api/tickets
│   │       │   └── [id]/
│   │       │       └── route.ts    # GET /api/tickets/[id]
│   │       ├── leads/
│   │       │   └── route.ts        # POST /api/leads
│   │       ├── proposals/
│   │       │   └── route.ts        # POST /api/proposals
│   │       ├── contact/
│   │       │   └── route.ts        # POST /api/contact
│   │       ├── research/
│   │       │   └── download/
│   │       │       └── [id]/
│   │       │           └── route.ts # GET /api/research/download/[id]
│   │       ├── chatbot/
│   │       │   ├── route.ts        # POST /api/chatbot
│   │       │   ├── voice/
│   │       │   │   └── route.ts    # POST /api/chatbot/voice
│   │       │   └── upload/
│   │       │       └── route.ts    # POST /api/chatbot/upload
│   │       └── webhooks/
│   │           ├── clerk/
│   │           │   └── route.ts    # POST Clerk user sync webhook
│   │           └── payments/
│   │               └── route.ts    # POST payment webhook (future)
│   │
│   ├── components/
│   │   ├── ui/                     # Shadcn UI primitives
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── input.tsx
│   │   │   ├── select.tsx
│   │   │   ├── table.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── avatar.tsx
│   │   │   ├── dropdown-menu.tsx
│   │   │   └── sheet.tsx
│   │   │
│   │   ├── layout/
│   │   │   ├── navbar.tsx          # Scroll-responsive, theme toggle, mobile menu
│   │   │   ├── footer.tsx          # Links, social icons, Urdu tagline
│   │   │   ├── admin-sidebar.tsx   # Admin navigation sidebar
│   │   │   ├── mobile-nav.tsx      # Mobile hamburger menu
│   │   │   └── theme-toggle.tsx    # Dark/light mode switch
│   │   │
│   │   ├── portfolio/              # Module M-01 components
│   │   │   ├── hero-section.tsx    # Bento Grid hero
│   │   │   ├── bento-grid.tsx      # Bento layout component
│   │   │   ├── project-card.tsx    # Project display card
│   │   │   ├── service-card.tsx    # Service offering card
│   │   │   ├── timeline.tsx        # Experience/education timeline
│   │   │   ├── resume-section.tsx  # Resume content sections
│   │   │   ├── language-badge.tsx  # Language proficiency badge
│   │   │   ├── skills-cloud.tsx    # Skills tag cloud
│   │   │   ├── contact-form.tsx    # Contact form (React Hook Form)
│   │   │   └── map-embed.tsx       # Location map embed
│   │   │
│   │   ├── complaint/              # Module M-03 components
│   │   │   ├── ticket-form.tsx     # Complaint submission form
│   │   │   ├── status-badge.tsx    # Ticket status colored badge
│   │   │   ├── status-timeline.tsx # Animated status history
│   │   │   └── ticket-search.tsx   # Ticket lookup by ID
│   │   │
│   │   ├── blog/                   # Module M-04 components
│   │   │   ├── post-card.tsx       # Blog post preview card
│   │   │   ├── post-list.tsx       # Paginated post grid
│   │   │   ├── category-filter.tsx # Category/tag filter chips
│   │   │   ├── search-bar.tsx      # Full-text search input
│   │   │   ├── reading-time.tsx    # Reading time estimate
│   │   │   └── social-share.tsx    # Social share buttons
│   │   │
│   │   ├── research/               # Module M-05 components
│   │   │   ├── paper-card.tsx      # Research paper card
│   │   │   ├── citation-display.tsx # APA/IEEE citation
│   │   │   └── download-button.tsx # Paper download with counter
│   │   │
│   │   ├── expertmind/             # Module M-06 components
│   │   │   ├── chat-widget.tsx     # Floating widget (public pages only)
│   │   │   ├── chat-page.tsx       # Full /expertmind page
│   │   │   ├── chat-message.tsx    # Single message bubble
│   │   │   ├── chat-input.tsx      # Text input + send
│   │   │   ├── voice-input.tsx     # Voice recording button
│   │   │   ├── file-upload.tsx     # Image/document upload
│   │   │   └── typing-indicator.tsx # Typing animation
│   │   │
│   │   ├── admin/                  # Module M-07 components
│   │   │   ├── data-table.tsx      # Sortable/filterable table
│   │   │   ├── analytics-card.tsx  # Metric display card
│   │   │   ├── analytics-chart.tsx # Chart.js wrapper
│   │   │   ├── user-form.tsx       # User create/edit form
│   │   │   ├── audit-log-table.tsx # Audit log entries
│   │   │   └── rich-editor.tsx     # Tiptap rich text editor
│   │   │
│   │   ├── portal/                 # Module M-08 components
│   │   │   ├── project-card.tsx    # Client project status card
│   │   │   ├── invoice-list.tsx    # Invoice table
│   │   │   └── message-thread.tsx  # Client-admin chat
│   │   │
│   │   └── shared/
│   │       ├── loading-spinner.tsx  # Loading state
│   │       ├── loading-skeleton.tsx # Skeleton loader
│   │       ├── error-boundary.tsx   # Error fallback
│   │       ├── empty-state.tsx      # Empty data state
│   │       ├── animated-section.tsx # Framer Motion reveal
│   │       └── seo-head.tsx         # SEO metadata helper
│   │
│   ├── lib/
│   │   ├── prisma.ts               # Prisma client singleton
│   │   ├── gemini.ts               # Gemini API client (chat, vision, docs)
│   │   ├── langgraph/
│   │   │   ├── index.ts            # LangGraph agent definition
│   │   │   ├── state.ts            # Agent state type
│   │   │   └── tools.ts            # Agent tool nodes
│   │   ├── crewai/
│   │   │   └── orchestrator.ts     # CrewAI multi-agent setup
│   │   ├── rag/
│   │   │   ├── embeddings.ts       # pgvector embedding functions
│   │   │   ├── search.ts           # Similarity search
│   │   │   └── ingest.ts           # Knowledge ingestion pipeline
│   │   ├── auth/
│   │   │   └── rbac.ts             # Role/permission helpers
│   │   ├── notifications/
│   │   │   ├── email.ts            # Email sender (Resend/SendGrid)
│   │   │   ├── sms.ts              # SMS interface (Twilio-ready)
│   │   │   └── whatsapp.ts         # WhatsApp interface
│   │   ├── validations/
│   │   │   ├── lead.schema.ts      # Lead Zod schema
│   │   │   ├── ticket.schema.ts    # Ticket Zod schema
│   │   │   ├── contact.schema.ts   # Contact Zod schema
│   │   │   ├── post.schema.ts      # Post Zod schema
│   │   │   ├── user.schema.ts      # User Zod schema
│   │   │   └── project.schema.ts   # Project Zod schema
│   │   ├── pdf.ts                  # PDF generation (resume, quotation)
│   │   ├── citations.ts            # APA/IEEE citation generator
│   │   ├── constants.ts            # App constants
│   │   └── utils.ts                # Shared utilities (cn(), formatDate, etc.)
│   │
│   ├── server/
│   │   ├── actions/
│   │   │   ├── tickets.ts          # createTicket, updateStatus, assignDept
│   │   │   ├── leads.ts            # createLead, generateProposal
│   │   │   ├── posts.ts            # CRUD posts + categories + tags
│   │   │   ├── projects.ts         # CRUD portfolio projects
│   │   │   ├── services.ts         # CRUD services
│   │   │   ├── users.ts            # CRUD users + role assignment
│   │   │   ├── research.ts         # Upload paper, track download
│   │   │   ├── contact.ts          # submitContactMessage
│   │   │   ├── profile.ts          # updateProfile
│   │   │   ├── portal.ts           # Client portal actions
│   │   │   └── ai.ts               # Chatbot, proposal, RAG actions
│   │   ├── services/
│   │   │   ├── ticket-service.ts   # Ticket business logic
│   │   │   ├── lead-service.ts     # Lead business logic
│   │   │   ├── proposal-service.ts # AI proposal orchestration
│   │   │   ├── notification-service.ts # Multi-channel notifications
│   │   │   ├── audit-service.ts    # Audit log creation
│   │   │   └── chatbot-service.ts  # Chatbot routing logic
│   │   └── ai/
│   │       ├── gemini-client.ts    # Gemini API wrapper
│   │       ├── langgraph-agent.ts  # LangGraph state machine
│   │       ├── crewai-orchestrator.ts # CrewAI multi-agent
│   │       ├── rag-pipeline.ts     # RAG query + context assembly
│   │       └── proposal-generator.ts # Proposal generation
│   │
│   ├── types/
│   │   ├── index.ts               # Shared type exports
│   │   ├── ticket.types.ts         # Ticket, TicketUpdate, TicketStatus
│   │   ├── user.types.ts           # User, Role, Permission
│   │   ├── post.types.ts           # Post, Category, Tag
│   │   ├── lead.types.ts           # Lead, LeadStatus
│   │   ├── project.types.ts        # Project
│   │   ├── research.types.ts       # ResearchPaper
│   │   ├── client.types.ts         # Client, Invoice, ClientProject
│   │   ├── ai.types.ts             # ChatMessage, AgentState, RAGResult
│   │   └── api.types.ts            # API response types (ActionResponse<T>)
│   │
│   └── middleware.ts                # Clerk auth + RBAC route protection
│
├── tests/
│   ├── unit/
│   │   ├── server/
│   │   │   ├── tickets.test.ts
│   │   │   ├── leads.test.ts
│   │   │   └── posts.test.ts
│   │   └── lib/
│   │       ├── validations/
│   │       │   ├── lead.schema.test.ts
│   │       │   ├── ticket.schema.test.ts
│   │       │   └── contact.schema.test.ts
│   │       └── utils.test.ts
│   └── e2e/
│       ├── complaint-flow.spec.ts   # Submit ticket → track status
│       ├── admin-ticket.spec.ts     # Admin assigns + resolves ticket
│       ├── lead-capture.spec.ts     # Submit lead → view in admin
│       └── portfolio-navigation.spec.ts # Browse all public pages
│
├── specs/
│   └── 001-expertmind-os-platform/
│       ├── specification.md
│       ├── architecture.md
│       ├── plan.md
│       ├── task-breakdown.md
│       ├── implementation-plan.md
│       ├── folder-structure.md
│       ├── research.md
│       ├── data-model.md
│       ├── quickstart.md
│       ├── checklists/
│       │   └── requirements.md
│       └── contracts/
│           ├── openapi.yaml
│           └── api-endpoints.md
│
└── .github/
    └── workflows/
        └── ci-cd.yml                # GitHub Actions: lint → test → build → deploy
```
