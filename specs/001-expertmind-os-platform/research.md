# Research: ExpertMind OS — Technology & Architecture Decisions

**Phase**: 0 — Outline & Research
**Branch**: `001-expertmind-os-platform`

---

## Research Areas

### 1. Urdu Font Loading Strategy

**Decision**: Self-host Jameel Noori Nastaliq with Noto Nastaliq Urdu as fallback via `@next/font` (next/font/local).

**Rationale**:
- Self-hosting eliminates CDN dependency and ensures privacy
- `next/font` provides automatic font optimization (subsetting, preloading)
- Jameel Noori Nastaliq is the preferred calligraphic font for Urdu
- Noto Nastaliq Urdu covers additional Unicode ranges

**Alternatives considered**:
- Google Fonts CDN: Rejected due to external dependency and privacy concerns
- Adobe Fonts: Rejected — not freely licensed
- System fonts only: Rejected — inconsistent rendering across platforms

**Implementation**:
- Font files stored in `public/fonts/`
- Loaded in root layout via `localFont()` from `next/font/local`
- CSS variables `--font-urdu` applied to `html` element
- RTL direction via `dir="rtl"` on Urdu content sections

### 2. Real-Time Technology for Complaint Cell

**Decision**: Supabase Realtime

**Rationale**:
- Native PostgreSQL binding — changes flow from DB directly to clients
- No additional infrastructure (uses Neon DB's PostgreSQL publication)
- WebSocket-based with automatic reconnection
- Broadcast and presence channels available for future features
- Free tier sufficient for initial scale

**Alternatives considered**:
- Pusher: Rejected — additional cost and external dependency
- Socket.io: Rejected — requires dedicated server infrastructure
- Server-Sent Events (SSE): Rejected — unidirectional only
- WebSocket directly: Rejected — requires custom server management

### 3. PDF Generation Approach

**Decision**: `@react-pdf/renderer` for server-side PDF generation

**Rationale**:
- React-based component model — reuses existing skills
- Server-side rendering produces buffer for download
- Supports custom fonts (Urdu) and styling
- Active maintenance and community

**Alternatives considered**:
- PDF-lib: Rejected — lower-level, more boilerplate
- jsPDF: Rejected — dated API, limited React integration
- Puppeteer: Rejected — heavy, slow for serverless
- Browser print-to-PDF: Rejected — inconsistent, client-dependent

### 4. Rich Text Editor for Admin CMS

**Decision**: Tiptap (ProseMirror-based)

**Rationale**:
- Headless UI — works with Shadcn/Radix styling
- Extensible with custom nodes (code blocks, embeds)
- MDX-compatible output for blog posts
- TypeScript-first API
- Active development and community

**Alternatives considered**:
- Quill: Rejected — dated architecture, limited extensibility
- Slate: Rejected — lower-level, more boilerplate
- Draft.js: Rejected — Facebook-maintained but no longer actively recommended
- CKEditor: Rejected — non-open-source core for premium features

### 5. Voice Input for Chatbot

**Decision**: Web Speech API (`SpeechRecognition`)

**Rationale**:
- Built into modern browsers — no additional SDK
- Supports Urdu language recognition
- Zero additional cost
- Progressive enhancement — falls back to text input

**Alternatives considered**:
- AssemblyAI: Rejected — external API cost for real-time
- Google Cloud Speech-to-Text: Rejected — API cost, latency
- Whisper (local): Rejected — too heavy for browser

### 6. File Storage for Uploads

**Decision**: Vercel Blob (primary) with Supabase Storage as fallback

**Rationale**:
- Native Vercel integration — no additional configuration
- CDN-backed delivery
- Secure upload URLs with expiry
- Generous free tier

**Alternatives considered**:
- AWS S3: Rejected — overkill for current scale, complex configuration
- Cloudinary: Rejected — focused on images, less suited for PDFs
- Local filesystem: Rejected — not suitable for serverless deployment

### 7. Image Optimization

**Decision**: Next.js `<Image>` component with `next.config.ts` remote patterns

**Rationale**:
- Automatic WebP/AVIF conversion
- Lazy loading by default
- Responsive image sets
- Blur placeholder support
- Remote patterns configured for Clerk avatars and external images

### 8. State Management

**Decision**: Zustand (minimal) + React Server Components (primary)

**Rationale**:
- Most state lives server-side (Prisma data)
- Zustand only for client-specific UI state (chat history, theme preference, sidebar state)
- No Redux overhead needed for this scale
- Zustand is 1KB — minimal bundle impact

**Alternatives considered**:
- Redux Toolkit: Rejected — unnecessary complexity for this scale
- Jotai: Rejected — less ecosystem maturity
- Context API alone: Rejected — re-render performance issues for chat

### 9. Rate Limiting Strategy

**Decision**: Vercel Edge Rate Limiting (`@vercel/edge-rate-limit`) or Upstash Rate Limiting

**Rationale**:
- Edge-native — no latency penalty
- Works with Vercel serverless functions
- IP-based + session-based rate limiting
- Free tier sufficient for initial scale

**Alternatives considered**:
- express-rate-limit: Rejected — not compatible with Edge runtime
- Redis-based custom solution: Rejected — operational overhead

### 10. MDX Rendering

**Decision**: `next-mdx-remote` (serialized MDX)

**Rationale**:
- Server-side MDX compilation
- Supports custom components
- Works with App Router
- No need for full MDX build step

**Alternatives considered**:
- Contentlayer: Rejected — deprecated in favor of Content Collections
- next-mdx (compile-time): Rejected — requires build-time content, not suitable for CMS-driven content
- marked + custom React renderer: Rejected — more manual work

## Consolidated Technology Stack

| Layer | Technology | Decision Rationale |
|-------|-----------|-------------------|
| Framework | Next.js 15 (App Router) | Server Components, Server Actions, Edge runtime |
| Language | TypeScript 5+ (Strict) | Required by Constitution C-05 |
| Styling | Tailwind CSS v4 + CSS Variables | Required by Constitution C-04 |
| UI Library | Shadcn UI (Radix primitives) | Accessible, customizable, Tree-shakeable |
| Animations | Framer Motion | Required by Constitution C-04 |
| Database | Neon DB (PostgreSQL 16) | Serverless, pgvector for RAG, generous free tier |
| ORM | Prisma | Required by Constitution C-05 |
| Auth | Clerk | Multi-provider, session management, webhooks |
| Validation | Zod | Required by Constitution C-05 |
| State (client) | Zustand | Minimal, 1KB bundle |
| AI (LLM) | Gemini API | Primary LLM per specification |
| AI (Agents) | LangGraph + CrewAI + AutoGen | Per specification, multi-agent orchestration |
| Real-time | Supabase Realtime | PostgreSQL-native WebSocket |
| Rich Editor | Tiptap | Headless, extensible, MDX-compatible |
| PDF | @react-pdf/renderer | Server-side, React components |
| MDX | next-mdx-remote | Server-side, CMS-friendly |
| File Storage | Vercel Blob | Native integration, CDN-backed |
| Voice | Web Speech API | Browser-native, free, Urdu support |
| Rate Limiting | Upstash / Vercel Edge | Edge-native, serverless-compatible |
| CI/CD | GitHub Actions → Vercel | Standard Next.js deployment pipeline |
| Container | Docker (local dev) | Consistent development environment |
