# Feature Specification: ExpertMind OS — Agency & Portfolio Platform

**Feature Branch**: `001-expertmind-os-platform`
**Created**: 2026-06-05
**Status**: Draft
**Input**: Complete project specification for ExpertMind OS autonomous AI agency platform and dynamic portfolio

---

## Owner Profile

| Field | Value |
|-------|-------|
| Name | Muzamil Shah |
| DOB | 27 May 1991 |
| Nationality | Pakistani |
| Location | Musakali, Uttmanzai, Distt. Charsadda / Peshawar, KPK, Pakistan |
| Phone | +92-348-1901987 |
| WhatsApp | +92-302-8858859 |
| Email | muzamiloffical782@gmail.com |
| LinkedIn | linkedin.com/in/muzammil-shah-0a535a2a0 |
| GitHub | github.com/Muzamilshah11 |

**Roles**: AI Full-Stack Architect | Agentic AI Researcher | Generative AI Engineer | ML/DL Specialist | Enterprise IT Specialist

**Professional Summary**: Highly analytical AI Engineer, Software Developer, Full-Stack Architect with expertise in Agentic AI systems, enterprise automation, cloud-ready applications, and scalable digital transformation. Skilled at converting innovative ideas into practical high-performance products for real-world business environments.

### Education

| Degree | Institution | Period |
|--------|-------------|--------|
| MS Computer Science | Bacha Khan University Charsadda (BKUC) | 2025–2027 (expected) |
| BS Information Technology | University of Agriculture Peshawar (UAP) | 2014–2018 |
| BA | University of Peshawar | 2011–2013 |
| D.COM | Qutaiba College of Commerce | 2009 |
| Matric | Govt High School Muhammad Nari | 2007–2008 |

### Experience

1. **Agentic AI Engineer & Full-Stack Developer** | Freelance | Oct 2018–Present
   - Production apps: FastAPI, Next.js, TypeScript, AI workflows
   - Multi-agent systems: LangGraph, CrewAI
   - Spec-Driven Development (SDD) methodology
   - Complex client ideas → functional software products

2. **ICT Officer** | Alkhidmat Hospital Charsadda | May 2018 – July 2024
   - Enterprise IT infrastructure, networking, hardware, servers
   - Medical database reliability and operational continuity
   - Digital transformation: manual → digital workflows

3. **Freelance Roles** (Ongoing):
   - AI Chatbot Developer (NLP, Dialogflow, TensorFlow)
   - Teachable Machine Expert (image/sound/pose recognition)
   - MERN Stack Developer (MongoDB, Express, React, Node.js)
   - CMS & E-commerce (WooCommerce, Shopify, Magento, Wix)
   - SEO & Digital Marketing (Google Ads, Facebook Ads)

### Core Competencies

Agentic AI, LangGraph, CrewAI, Gemini Live API, FastAPI, Next.js, React, TypeScript, Tailwind CSS, PostgreSQL, Prisma, Neon DB, Xata, Docker, GitHub Actions, Power BI, Web3/Blockchain, TensorFlow, OpenCV

### Languages

| Language | Proficiency |
|----------|-------------|
| Pashto | Native |
| Urdu | C2 |
| English | C1 |
| Arabic | B2 |
| Chinese | B1 |

---

## Module Specifications

### M-01: Dynamic Portfolio

**Routes**: `/`, `/about`, `/resume`, `/projects`, `/research`, `/services`, `/contact`

- CMS-driven content via admin panel
- SEO: meta tags, Open Graph, JSON-LD on every page
- Dynamic Resume PDF download (server-side generated)
- All owner profile data injected into content

### M-02: AI Agency Platform

**Services**: AI Dev, AI Agents, LangGraph, CrewAI, AutoGen, AI Consulting, Enterprise Automation, Digital Transformation

- Lead capture form with field-level validation
- AI-powered proposal generator
- Quotation system with PDF export

### M-03: Real-Time Complaint Cell

- Public complaint submission form
- Ticket ID generated on submission
- Real-time status updates via WebSocket
- Status timeline UI component showing history
- Department assignment + escalation workflow
- SMS-ready and WhatsApp-ready notification hooks
- Status lifecycle: OPEN → ASSIGNED → IN_PROGRESS → RESOLVED → CLOSED | REJECTED

### M-04: Media Hub

- Blog, Articles, News, Publications
- Categories + Tags + Full-text search
- Reading time estimates
- Social share buttons
- MDX support for rich content

### M-05: Research Repository

- Upload and manage research papers (PDF)
- Download tracking with analytics
- Auto-generated APA/IEEE citations
- Publication metadata: author, year, journal, DOI
- Featured papers from owner's own research highlighted

### M-06: ExpertMind AI Widget + Page

- Floating AI chat widget on all public pages
- Full dedicated page at `/expertmind`
- Chat, Voice, Vision, Document analysis
- RAG pipeline for knowledge retrieval
- All responses in pure Urdu Nastaliq script ONLY
- Powered by LangGraph + CrewAI + AutoGen orchestration

### M-07: Admin Dashboard

**Routes**: `/admin/*`

- User management (CRUD, role assignment)
- Ticket management (assign, escalate, resolve)
- CMS for posts, projects, services
- Analytics dashboard (tickets by status, leads by month)
- Audit log viewer
- English ONLY, LTR layout, NO chatbot widget

### M-08: Client Portal

- Client login via Clerk
- Project status tracking
- Invoice listing and download
- Direct message thread with admin

---

## User Scenarios & Testing

### User Story 1 — Visitor Views Portfolio (Priority: P1)

A visitor lands on the homepage and browses the owner's portfolio, resume, projects, and research. All pages load with Urdu typography, proper SEO meta tags, and responsive design.

**Why this priority**: Portfolio is the public face of the platform — every visitor must see a polished, professional presentation. This is the entry point for all other interactions.

**Independent Test**: A first-time visitor can navigate through all public portfolio pages (/, /about, /resume, /projects, /research, /services, /contact) and view complete owner profile information rendered with proper Urdu fonts and RTL layout.

**Acceptance Scenarios**:

1. **Given** a visitor accesses the homepage, **When** the page loads, **Then** the owner name, title, and professional summary are displayed with Urdu Nastaliq fonts and RTL direction
2. **Given** a visitor navigates to `/resume`, **When** the page renders, **Then** all education, experience, and skills entries are displayed and a PDF download button is present
3. **Given** a visitor navigates to `/projects`, **When** the page loads, **Then** a grid of portfolio projects is displayed with title, description, and links
4. **Given** a visitor views any public page, **When** the page renders, **Then** SEO meta tags, Open Graph tags, and JSON-LD structured data are present in the page head

---

### User Story 2 — Lead Submits Inquiry via Agency Services (Priority: P1)

A potential client visits the AI Agency services page, learns about available services, and submits a lead inquiry form. The system captures the lead, generates a confirmation, and notifies the admin.

**Why this priority**: Lead capture is the primary business conversion mechanism. Without it, the agency cannot generate client engagements.

**Independent Test**: A prospective client can fill out the lead capture form on the services page, submit it with valid data, receive a confirmation message, and the admin can view the new lead in the admin dashboard.

**Acceptance Scenarios**:

1. **Given** a visitor is on the services page, **When** they view available services, **Then** each service (AI Dev, AI Agents, LangGraph, CrewAI, AutoGen, AI Consulting, Enterprise Automation, Digital Transformation) is displayed with description
2. **Given** a visitor submits the lead form with valid data, **When** they click submit, **Then** a success confirmation is shown
3. **Given** a visitor submits the lead form with invalid data (missing required fields, invalid email), **When** they click submit, **Then** field-level validation errors are displayed
4. **Given** a lead is submitted, **When** the admin views the admin dashboard, **Then** the new lead appears in the leads list

---

### User Story 3 — User Submits a Complaint Ticket (Priority: P1)

A user visits the complaint cell, fills out the complaint form, submits it, receives a ticket ID, and can track the status in real-time as the ticket progresses through resolution stages.

**Why this priority**: The complaint cell is a core utility feature that demonstrates real-time capability and multi-step workflow management.

**Independent Test**: A user can submit a complaint, receive a unique ticket ID, view the ticket status timeline, and see the status update in real-time when an admin changes it.

**Acceptance Scenarios**:

1. **Given** a user is on the complaint submission page, **When** they fill all required fields and submit, **Then** a unique ticket ID is returned and displayed
2. **Given** a user has submitted a ticket, **When** they visit the ticket status page with their ID, **Then** the current status, timeline history, and department assignment are displayed
3. **Given** an admin updates a ticket status, **When** the user is viewing the ticket page, **Then** the status updates in real-time without page refresh
4. **Given** a ticket is created, **When** the status transitions through OPEN → ASSIGNED → IN_PROGRESS → RESOLVED → CLOSED, **Then** each transition is recorded with a timestamp in the timeline

---

### User Story 4 — Admin Manages Platform Content (Priority: P2)

An admin logs into the dashboard and manages users, tickets, CMS content, and views analytics. All interactions in English with LTR layout.

**Why this priority**: Admin functionality is essential for day-to-day operations but can follow initial user-facing features.

**Independent Test**: An admin can log in, navigate all admin sections, perform CRUD on users and content, view analytics charts, and read audit logs.

**Acceptance Scenarios**:

1. **Given** an admin is logged in, **When** they navigate to `/admin/users`, **Then** a list of users is displayed with options to create, edit, and deactivate
2. **Given** an admin views the analytics page, **When** the page loads, **Then** charts display tickets by status and leads by month
3. **Given** an admin performs any action, **When** the action completes, **Then** an audit log entry is created with timestamp, actor, and action description

---

### User Story 5 — Client Accesses Portal (Priority: P2)

A client logs into the client portal, views their project status, checks invoices, and sends a message to admin.

**Why this priority**: Client portal adds professional value but is secondary to core portfolio and lead capture.

**Independent Test**: A client can log in, see their assigned projects with status indicators, view invoice list, and send a message to the admin.

**Acceptance Scenarios**:

1. **Given** a client logs into the portal, **When** the dashboard loads, **Then** their active projects are listed with current status
2. **Given** a client views the invoices section, **When** the page loads, **Then** invoices are listed with amounts and payment status
3. **Given** a client sends a message, **When** they submit it, **Then** the admin receives the message in the admin dashboard

---

### User Story 6 — Visitor Interacts with AI Chatbot (Priority: P2)

A visitor on any public page sees the floating AI chat widget, opens it, asks a question in Urdu, and receives a response in pure Urdu Nastaliq script. The chatbot can also process images and documents.

**Why this priority**: The AI chatbot is a signature feature of ExpertMind OS but the content and lead capture features provide more immediate value.

**Independent Test**: A visitor can open the chatbot widget from any public page, type an Urdu text query, and receive a response in pure Urdu Nastaliq. The chatbot widget is not present on any `/admin/*` page.

**Acceptance Scenarios**:

1. **Given** a visitor is on any public page, **When** the page loads, **Then** a floating chatbot widget is visible in the bottom corner
2. **Given** a visitor opens the chatbot and types a message in Urdu, **When** they send it, **Then** the response is displayed in pure Urdu Nastaliq script (no Roman Urdu, no Hindi)
3. **Given** a visitor navigates to `/admin/*`, **When** the page loads, **Then** the chatbot widget is NOT rendered

---

### User Story 7 — Researcher Browses Research Repository (Priority: P3)

A visitor browses the research repository, searches for papers by keyword, views publication details, downloads a PDF, and copies an auto-generated APA citation.

**Why this priority**: Research repository adds academic credibility but serves a narrower audience.

**Independent Test**: A visitor can browse research papers, search by keyword, view paper metadata, download a PDF, and copy a citation in APA format.

**Acceptance Scenarios**:

1. **Given** a visitor is on the research page, **When** the page loads, **Then** a list of papers with title, author, year, journal is displayed
2. **Given** a visitor searches for a keyword, **When** they submit the search, **Then** matching papers are displayed with highlighted keywords
3. **Given** a visitor views a paper detail page, **When** they click the citation button, **Then** an APA-formatted citation is displayed and can be copied

---

### User Story 8 — Visitor Reads Media Hub Content (Priority: P3)

A visitor browses the blog and articles, filters by category or tag, searches by keyword, reads an article with estimated reading time, and shares it on social media.

**Why this priority**: Media hub enriches the platform with content marketing but is lower priority than core functionality.

**Independent Test**: A visitor can browse articles, filter by category, search by keyword, read an article with reading time displayed, and share via social media buttons.

**Acceptance Scenarios**:

1. **Given** a visitor is on the media hub, **When** they filter by a category, **Then** only articles in that category are shown
2. **Given** a visitor reads an article, **When** the page loads, **Then** estimated reading time and social share buttons are displayed
3. **Given** a visitor searches for a term, **When** they submit the search, **Then** matching articles are returned with full-text search

---

### Edge Cases

- What happens when the user submits a ticket with empty required fields? Form validation rejects with specific error messages per field.
- How does the system handle concurrent ticket status updates by multiple admins? Last-write-wins with audit trail showing all changes.
- How does the AI chatbot respond to inappropriate or offensive inputs? Returns a polite Urdu message indicating inability to process the request.
- What happens when the resume PDF generation fails? Fallback message with option to retry or contact via email.
- How does the system handle a lead form submission when the AI proposal generator is unavailable? Submits the lead without AI proposal and queues proposal generation for later.
- What happens when a user tries to access an invalid ticket ID? Returns a "Ticket not found" message with option to re-enter.
- How does the system handle file uploads that exceed size limits? Rejects with clear size limit message.
- What happens when the real-time connection drops? Falls back to polling with user-visible connection status indicator.

---

## Requirements

### Functional Requirements

#### M-01: Dynamic Portfolio
- **FR-001**: System MUST serve a public portfolio homepage at `/` with owner name, title, and professional summary
- **FR-002**: System MUST serve an about page at `/about` with detailed biography
- **FR-003**: System MUST serve a resume page at `/resume` with education, experience, skills, and PDF download
- **FR-004**: System MUST serve a projects page at `/projects` with filterable project grid
- **FR-005**: System MUST serve a research page at `/research` with publications list
- **FR-006**: System MUST serve a services page at `/services` with AI service offerings
- **FR-007**: System MUST serve a contact page at `/contact` with contact form
- **FR-008**: System MUST generate SEO meta tags, Open Graph tags, and JSON-LD for every public page
- **FR-009**: System MUST generate a downloadable PDF version of the resume server-side
- **FR-010**: All public portfolio content MUST be manageable through an admin CMS

#### M-02: AI Agency Platform
- **FR-011**: System MUST display a list of AI services with descriptions
- **FR-012**: System MUST provide a lead capture form with field-level Zod validation
- **FR-013**: System MUST capture lead name, email, phone, company, service interest, and message
- **FR-014**: System MUST generate an AI-powered project proposal using Gemini API when lead is submitted
- **FR-015**: System MUST generate a quotation PDF for leads that request it
- **FR-016**: System MUST send admin notification on new lead submission

#### M-03: Real-Time Complaint Cell
- **FR-017**: System MUST provide a public complaint submission form
- **FR-018**: System MUST generate a unique ticket ID for each complaint submission
- **FR-019**: System MUST support real-time status updates visible to the complainant
- **FR-020**: System MUST display a status timeline showing all transitions with timestamps
- **FR-021**: System MUST support department assignment and escalation workflow
- **FR-022**: System MUST provide notification hooks for SMS and WhatsApp integration
- **FR-023**: Ticket statuses MUST follow: OPEN → ASSIGNED → IN_PROGRESS → RESOLVED → CLOSED | REJECTED
- **FR-024**: System MUST allow the complainant to check ticket status using their ticket ID

#### M-04: Media Hub
- **FR-025**: System MUST support publishing blog posts, articles, and news
- **FR-026**: System MUST support categories and tags for content organization
- **FR-027**: System MUST provide full-text search across all media content
- **FR-028**: System MUST display estimated reading time for each article
- **FR-029**: System MUST provide social share buttons for each article
- **FR-030**: System MUST support MDX for rich article content

#### M-05: Research Repository
- **FR-031**: System MUST support uploading and managing research papers (PDF)
- **FR-032**: System MUST track paper download counts
- **FR-033**: System MUST auto-generate APA and IEEE citation formats
- **FR-034**: System MUST store publication metadata: author, year, journal, DOI
- **FR-035**: System MUST allow marking papers as "featured" for owner's own research

#### M-06: ExpertMind AI Widget + Page
- **FR-036**: System MUST render a floating AI chat widget on all public pages
- **FR-037**: System MUST serve a dedicated AI chat page at `/expertmind`
- **FR-038**: Chatbot MUST accept text, image, document, and voice inputs
- **FR-039**: Chatbot MUST respond exclusively in pure Urdu Nastaliq script
- **FR-040**: Chatbot MUST NOT respond in Roman Urdu, Hindi, or mixed language
- **FR-041**: System MUST implement a RAG pipeline for knowledge retrieval
- **FR-042**: System MUST use LangGraph for agentic orchestration

#### M-07: Admin Dashboard
- **FR-043**: System MUST provide admin interface at `/admin/*` routes
- **FR-044**: Admin interface MUST be English-only with LTR layout
- **FR-045**: Admin interface MUST NOT render the chatbot widget
- **FR-046**: System MUST support user CRUD and role assignment (SUPER_ADMIN, ADMIN)
- **FR-047**: System MUST support ticket management (assign, escalate, resolve)
- **FR-048**: System MUST provide CMS for posts, projects, and services
- **FR-049**: System MUST display analytics charts (tickets by status, leads by month)
- **FR-050**: System MUST log all admin actions in an audit log

#### M-08: Client Portal
- **FR-051**: System MUST provide client login via Clerk authentication
- **FR-052**: System MUST display project status for logged-in clients
- **FR-053**: System MUST list invoices with payment status
- **FR-054**: System MUST support direct messaging between client and admin

### Key Entities

- **User**: System user with authentication, roles, and permissions
- **Profile**: Extended user profile with bio, avatar, contact info
- **Role**: Named role (SUPER_ADMIN, ADMIN, CLIENT)
- **Permission**: Granular permission for RBAC
- **Ticket**: Complaint ticket with status, department, priority
- **TicketUpdate**: Status change history for a ticket
- **Department**: Support department for ticket routing
- **Post**: Blog/article content with MDX support
- **Category**: Content categorization
- **Tag**: Content tagging
- **ResearchPaper**: Uploaded research PDF with metadata
- **Project**: Portfolio project entry
- **Service**: AI service offering
- **Lead**: Captured lead from service inquiry
- **ContactMessage**: Message from contact form
- **Client**: Client account with portal access
- **Invoice**: Client invoice record
- **Notification**: System notification (in-app, SMS, WhatsApp)
- **AuditLog**: Admin action audit trail
- **ChatMessage**: Chatbot conversation message

---

## Non-Functional Requirements

- **Performance**: Lighthouse score target of 95+ on all pages
- **Security**: RBAC on all protected routes, rate limiting on public APIs, audit logs for admin actions, secure HTTP headers, CSRF protection
- **Accessibility**: WCAG 2.1 AA compliance
- **Browser Support**: Chrome, Firefox, Safari, Edge (last 2 versions)
- **Mobile**: iOS Safari, Android Chrome
- **Uptime**: 99.9% target
- **All images** must use Next.js optimized Image component
- **Lazy loading** on all below-fold components
- **No blocking third-party scripts** on initial load

---

## Success Criteria

- **SC-001**: All public portfolio pages achieve Lighthouse performance score of 95+
- **SC-002**: Lead capture form rejects invalid inputs with field-level error messages within 100ms
- **SC-003**: Ticket status updates reflect on the user-facing page within 2 seconds via real-time channel
- **SC-004**: AI chatbot responds to Urdu text queries in under 5 seconds with pure Urdu Nastaliq output
- **SC-005**: Admin can complete user creation workflow (form → validation → save → confirmation) in under 30 seconds
- **SC-006**: Research paper search returns results within 2 seconds for a corpus of 100+ papers
- **SC-007**: All public pages render correctly on Chrome, Firefox, Safari, and Edge (last 2 versions)
- **SC-008**: All pages pass WCAG 2.1 AA accessibility audit
- **SC-009**: System maintains 99.9% uptime as measured by external monitoring
- **SC-010**: Chatbot widget is present on all public pages and absent on all `/admin/*` pages

---

## Assumptions

- Urdu fonts (Jameel Noori Nastaliq / Noto Nastaliq Urdu) are available via CDN or self-hosted
- Gemini API key will be provisioned and configured via environment variables
- Neon DB connection string will be provided as environment variable
- Clerk project will be created and configured with required OAuth providers
- SMS and WhatsApp integration will use third-party providers (Twilio or similar)
- PDF generation will use a server-side library compatible with Next.js server actions
- Voice input for chatbot will use browser's Web Speech API or MediaRecorder
- File uploads will use server-side storage or cloud storage (S3-compatible)
