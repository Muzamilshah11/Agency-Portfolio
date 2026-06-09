# Feature Specification: ExpertMind OS — Agency & Portfolio Platform

**Feature Branch**: `001-expertmind-os-platform`
**Created**: 2026-06-05
**Status**: Draft
**Input**: Complete project specification for ExpertMind OS autonomous AI agency platform and dynamic portfolio

---

## User Scenarios & Testing

### User Story 1 — Visitor Views Portfolio (Priority: P1)

A visitor lands on the homepage and browses the owner's portfolio, resume, projects, and research. All pages load with Urdu typography, proper SEO meta tags, and responsive design.

**Why this priority**: Portfolio is the public face of the platform — every visitor must see a polished, professional presentation.

**Independent Test**: A first-time visitor can navigate through all public portfolio pages (/, /about, /resume, /projects, /research, /services, /contact) and view complete owner profile information rendered with proper Urdu fonts and RTL layout.

**Acceptance Scenarios**:

1. **Given** a visitor accesses the homepage, **When** the page loads, **Then** the owner name, title, and professional summary are displayed with Urdu Nastaliq fonts and RTL direction
2. **Given** a visitor navigates to `/resume`, **When** the page renders, **Then** all education, experience, and skills entries are displayed and a PDF download button is present
3. **Given** a visitor views any public page, **When** the page renders, **Then** SEO meta tags, Open Graph tags, and JSON-LD structured data are present in the page head

---

### User Story 2 — Lead Submits Inquiry via Agency Services (Priority: P1)

A potential client visits the AI Agency services page, learns about available services, and submits a lead inquiry form.

**Why this priority**: Lead capture is the primary business conversion mechanism.

**Independent Test**: A prospective client can fill out the lead capture form on the services page, submit it with valid data, receive a confirmation message, and the admin can view the new lead in the admin dashboard.

**Acceptance Scenarios**:

1. **Given** a visitor is on the services page, **When** they view available services, **Then** each service is displayed with description
2. **Given** a visitor submits the lead form with valid data, **When** they click submit, **Then** a success confirmation is shown
3. **Given** a visitor submits the lead form with invalid data, **When** they click submit, **Then** field-level validation errors are displayed

---

### User Story 3 — User Submits a Complaint Ticket (Priority: P1)

A user visits the complaint cell, fills out the complaint form, submits it, receives a ticket ID, and can track the status in real-time.

**Why this priority**: The complaint cell is a core utility feature demonstrating real-time capability.

**Independent Test**: A user can submit a complaint, receive a unique ticket ID, view the ticket status timeline, and see the status update in real-time when an admin changes it.

**Acceptance Scenarios**:

1. **Given** a user is on the complaint submission page, **When** they fill all required fields and submit, **Then** a unique ticket ID is returned and displayed
2. **Given** a user has submitted a ticket, **When** they visit the ticket status page with their ID, **Then** the current status and timeline history are displayed
3. **Given** an admin updates a ticket status, **When** the user is viewing the ticket page, **Then** the status updates in real-time without page refresh

---

### User Story 4 — Admin Manages Platform Content (Priority: P2)

An admin logs into the dashboard and manages users, tickets, CMS content, and views analytics.

**Why this priority**: Admin functionality is essential for operations but follows user-facing features.

**Independent Test**: An admin can log in, navigate all admin sections, perform CRUD on users and content, view analytics charts, and read audit logs.

**Acceptance Scenarios**:

1. **Given** an admin is logged in, **When** they navigate to `/admin/users`, **Then** a list of users is displayed with options to create, edit, and deactivate
2. **Given** an admin views the analytics page, **When** the page loads, **Then** charts display tickets by status and leads by month
3. **Given** an admin performs any action, **When** the action completes, **Then** an audit log entry is created

---

### User Story 5 — Client Accesses Portal (Priority: P2)

A client logs into the client portal, views their project status, checks invoices, and sends a message to admin.

**Why this priority**: Client portal adds professional value but is secondary to core portfolio and lead capture.

**Independent Test**: A client can log in, see their assigned projects with status indicators, view invoice list, and send a message to the admin.

**Acceptance Scenarios**:

1. **Given** a client logs into the portal, **When** the dashboard loads, **Then** their active projects are listed with current status
2. **Given** a client views the invoices section, **When** the page loads, **Then** invoices are listed with amounts and payment status
3. **Given** a client sends a message, **When** they submit it, **Then** the admin receives the message

---

### User Story 6 — Visitor Interacts with AI Chatbot (Priority: P2)

A visitor on any public page sees the floating AI chat widget, opens it, asks a question in Urdu, and receives a response in pure Urdu Nastaliq script.

**Why this priority**: The AI chatbot is a signature feature but content and lead capture provide more immediate value.

**Independent Test**: A visitor can open the chatbot widget from any public page, type an Urdu text query, and receive a response in pure Urdu Nastaliq. The widget is not present on `/admin/*` pages.

**Acceptance Scenarios**:

1. **Given** a visitor is on any public page, **When** the page loads, **Then** a floating chatbot widget is visible
2. **Given** a visitor opens the chatbot and types a message in Urdu, **When** they send it, **Then** the response is displayed in pure Urdu Nastaliq script
3. **Given** a visitor navigates to `/admin/*`, **When** the page loads, **Then** the chatbot widget is NOT rendered

---

### Edge Cases

- What happens when the user submits a ticket with empty required fields? Form validation rejects with specific error messages per field.
- How does the AI chatbot respond to inappropriate inputs? Returns a polite Urdu message indicating inability to process.
- What happens when the resume PDF generation fails? Fallback message with option to retry or contact via email.
- How does the system handle a lead form submission when the AI proposal generator is unavailable? Submits the lead without AI proposal and queues generation for later.
- What happens when a user tries to access an invalid ticket ID? Returns "Ticket not found" message.

---

## Requirements

### Functional Requirements

- **FR-001**: System MUST serve public portfolio pages (/, /about, /resume, /projects, /research, /services, /contact)
- **FR-002**: System MUST generate SEO meta tags, Open Graph tags, and JSON-LD for every public page
- **FR-003**: System MUST generate a downloadable PDF version of the resume server-side
- **FR-004**: System MUST display a list of AI services with descriptions
- **FR-005**: System MUST provide a lead capture form with field-level Zod validation
- **FR-006**: System MUST generate an AI-powered project proposal using Gemini API
- **FR-007**: System MUST provide a public complaint submission form with unique ticket ID generation
- **FR-008**: System MUST support real-time status updates visible to the complainant
- **FR-009**: Ticket statuses MUST follow: OPEN → ASSIGNED → IN_PROGRESS → RESOLVED → CLOSED | REJECTED
- **FR-010**: System MUST support publishing blog posts with categories, tags, and full-text search
- **FR-011**: System MUST support uploading research papers (PDF) with metadata and citation generation
- **FR-012**: System MUST render a floating AI chat widget on all public pages
- **FR-013**: Chatbot MUST respond exclusively in pure Urdu Nastaliq script
- **FR-014**: System MUST provide admin interface at `/admin/*` routes (English only, no chatbot widget)
- **FR-015**: System MUST support user CRUD and role assignment (SUPER_ADMIN, ADMIN)
- **FR-016**: System MUST provide client login via Clerk authentication
- **FR-017**: System MUST display project status for logged-in clients
- **FR-018**: System MUST log all admin actions in an audit log

### Key Entities

- **User**: System user with authentication, roles, and permissions
- **Profile**: Extended user profile with bio, avatar, contact info
- **Role**: Named role (SUPER_ADMIN, ADMIN, CLIENT)
- **Permission**: Granular permission for RBAC
- **Ticket**: Complaint ticket with status, department, priority
- **Post**: Blog/article content with MDX support
- **ResearchPaper**: Uploaded research PDF with metadata
- **Project**: Portfolio project entry
- **Service**: AI service offering
- **Lead**: Captured lead from service inquiry
- **Client**: Client account with portal access
- **Invoice**: Client invoice record
- **AuditLog**: Admin action audit trail

---

## Success Criteria

- **SC-001**: All public portfolio pages achieve Lighthouse performance score of 95+
- **SC-002**: Lead capture form rejects invalid inputs with field-level error messages within 100ms
- **SC-003**: Ticket status updates reflect on the user-facing page within 2 seconds via real-time channel
- **SC-004**: AI chatbot responds to Urdu text queries in under 5 seconds with pure Urdu Nastaliq output
- **SC-005**: Admin can complete user creation workflow (form → validation → save → confirmation) in under 30 seconds
- **SC-006**: All public pages render correctly on Chrome, Firefox, Safari, and Edge (last 2 versions)
- **SC-007**: All pages pass WCAG 2.1 AA accessibility audit
- **SC-008**: Chatbot widget is present on all public pages and absent on all `/admin/*` pages
