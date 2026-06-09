# API Contracts: ExpertMind OS

**Phase**: 1 — Design & Contracts
**Branch**: `001-expertmind-os-platform`

---

## Route Handlers (REST)

### GET /api/services

List all AI agency services.

**Auth**: Public
**Response**:
```json
{
  "services": [
    {
      "id": "clx...",
      "title": "AI Development",
      "slug": "ai-development",
      "description": "...",
      "icon": "brain",
      "order": 0
    }
  ]
}
```

---

### POST /api/tickets

Create a new complaint ticket.

**Auth**: Public
**Body**:
```json
{
  "title": "Issue with billing",
  "description": "I was charged incorrectly",
  "submitterName": "John Doe",
  "submitterEmail": "john@example.com",
  "submitterPhone": "+923001234567",
  "departmentId": "clx..."
}
```
**Response** (201):
```json
{
  "ticketId": "TKT-A7F2",
  "status": "OPEN",
  "message": "Ticket created successfully"
}
```
**Validation** (422):
```json
{
  "error": "Validation failed",
  "details": [
    { "field": "submitterEmail", "message": "Invalid email format" }
  ]
}
```

---

### GET /api/tickets/[id]

Get ticket by ID.

**Auth**: Public
**Response**:
```json
{
  "ticketId": "TKT-A7F2",
  "title": "Issue with billing",
  "status": "IN_PROGRESS",
  "priority": "MEDIUM",
  "department": "Billing",
  "assignedTo": "Jane Smith",
  "createdAt": "2026-06-05T10:00:00Z",
  "timeline": [
    {
      "fromStatus": null,
      "toStatus": "OPEN",
      "comment": "Ticket created",
      "timestamp": "2026-06-05T10:00:00Z"
    },
    {
      "fromStatus": "OPEN",
      "toStatus": "ASSIGNED",
      "comment": "Assigned to Billing",
      "timestamp": "2026-06-05T10:30:00Z"
    }
  ]
}
```

---

### POST /api/leads

Submit a new lead.

**Auth**: Public
**Body**:
```json
{
  "name": "Acme Corp",
  "email": "contact@acme.com",
  "phone": "+923001234567",
  "company": "Acme Corp",
  "serviceInterest": "AI Agents",
  "message": "We need an automated customer support system"
}
```
**Response** (201):
```json
{
  "id": "clx...",
  "status": "NEW",
  "message": "Lead captured successfully"
}
```

---

### POST /api/proposals

Generate an AI-powered proposal.

**Auth**: Public
**Body**:
```json
{
  "leadId": "clx...",
  "requirements": "We need a multi-agent system for customer support with WhatsApp integration"
}
```
**Response** (200):
```json
{
  "proposal": "# Project Proposal\n\n## Executive Summary\n...",
  "proposalUrl": "/api/proposals/clx.../download"
}
```

---

### POST /api/contact

Submit a contact form message.

**Auth**: Public
**Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Partnership inquiry",
  "message": "I'd like to discuss a partnership opportunity"
}
```
**Response** (201):
```json
{
  "message": "Message sent successfully"
}
```

---

### GET /api/research/download/[id]

Download a research paper PDF.

**Auth**: Public
**Response**: Binary PDF stream with `Content-Type: application/pdf`
**Headers**: `Content-Disposition: attachment; filename="paper-title.pdf"`

---

### POST /api/chatbot

Send a message to the AI chatbot.

**Auth**: Public
**Body**:
```json
{
  "message": "آپ کیا خدمات فراہم کرتے ہیں؟",
  "sessionId": "sess_abc123",
  "attachments": []
}
```
**Response** (200):
```json
{
  "reply": "ہم AI ڈیولپمنٹ، AI ایجنٹس، اور انٹرپرائز آٹومیشن کی خدمات فراہم کرتے ہیں۔",
  "sessionId": "sess_abc123"
}
```

---

### POST /api/chatbot/voice

Process voice input for chatbot.

**Auth**: Public
**Body**: Binary audio blob (`multipart/form-data` or base64)
**Response**:
```json
{
  "transcript": "آپ کیا خدمات فراہم کرتے ہیں؟",
  "reply": "ہم AI ڈیولپمنٹ، AI ایجنٹس، اور انٹرپرائز آٹومیشن کی خدمات فراہم کرتے ہیں۔"
}
```

---

### POST /api/webhooks/clerk

Clerk user webhook handler.

**Auth**: Public (validated via Clerk webhook secret)
**Events**: `user.created`, `user.updated`, `user.deleted`
**Body**: Standard Clerk webhook payload
**Response** (200):
```json
{
  "success": true
}
```

---

## Server Actions

### createTicket(data: CreateTicketInput) → ActionResponse<Ticket>

Creates a new complaint ticket.

**Auth**: Public
**Input**: `CreateTicketInput` (Zod validated)
**Returns**: `{ success: boolean, data?: Ticket, error?: string }`

**Validation Rules**:
- title: required, 3-200 chars
- description: required, 10-5000 chars
- submitterName: required, 2-100 chars
- submitterEmail: required, valid email
- submitterPhone: optional, valid phone format
- departmentId: required, must exist

---

### updateTicketStatus(id: string, status: TicketStatus, comment?: string) → ActionResponse<TicketUpdate>

Updates ticket status with validation of allowed transitions.

**Auth**: ADMIN, SUPER_ADMIN
**Allowed Transitions**:
- OPEN → ASSIGNED, CLOSED, REJECTED
- ASSIGNED → IN_PROGRESS, CLOSED, REJECTED
- IN_PROGRESS → RESOLVED, CLOSED, REJECTED
- RESOLVED → CLOSED
- CLOSED → (terminal)
- REJECTED → (terminal)

---

### assignTicket(ticketId: string, userId: string) → ActionResponse<Ticket>

Assigns a ticket to a user.

**Auth**: ADMIN, SUPER_ADMIN
**Validation**: userId must have ADMIN or AGENT role

---

### createLead(data: CreateLeadInput) → ActionResponse<Lead>

Creates a new lead from service inquiry.

**Auth**: Public
**Validation**: name, email required; email must be valid format

---

### generateProposal(leadId: string) → ActionResponse<{ proposal: string }>

Generates AI proposal for a lead.

**Auth**: Public
**Logic**: Fetches lead → Calls Gemini API → Stores proposal → Returns text

---

### CRUD Posts: createPost, updatePost, deletePost, getPosts

**Auth**: ADMIN, SUPER_ADMIN
**Special**: `getPosts` is public (read-only); delete is soft
**Validation**: title, content required; slug auto-generated from title

---

### CRUD Users: createUser, updateUser, deactivateUser, assignRole

**Auth**: SUPER_ADMIN only
**Validation**: email unique; roleId must reference existing Role

---

### submitContactMessage(data: ContactMessageInput) → ActionResponse

**Auth**: Public
**Validation**: name, email, message required
**Side effect**: Sends email notification to owner

---

### sendPortalMessage(clientId: string, content: string) → ActionResponse

**Auth**: CLIENT, ADMIN
**Validation**: content required, 1-5000 chars
