# Data Model: ExpertMind OS

**Phase**: 1 — Design & Contracts
**Branch**: `001-expertmind-os-platform`

---

## Entity Overview

21 models organized into 8 modules. All models use `cuid` for primary keys and
`DateTime` with `@default(now())` for creation timestamps.

---

## Model: User

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | String (cuid) | PK | Unique identifier |
| clerkId | String | Unique | Clerk Auth user ID |
| email | String | Unique | User email address |
| firstName | String? | — | First name |
| lastName | String? | — | Last name |
| avatarUrl | String? | — | Profile image URL |
| roleId | String | FK → Role | User role |
| isActive | Boolean | Default true | Account active flag |
| createdAt | DateTime | Auto | Creation timestamp |
| updatedAt | DateTime | Auto | Last update timestamp |

**Relationships**:
- Belongs to one Role
- Has one Profile
- Has many Tickets (assigned)
- Has many TicketUpdates
- Has many AuditLogs
- Has many Notifications
- Has many PortalMessages
- Has many Posts, Projects, Services

**Validation Rules**:
- email: valid email format
- firstName/lastName: max 100 chars
- roleId: must reference existing Role

---

## Model: Role

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | String (cuid) | PK | Unique identifier |
| name | String | Unique | Role name (SUPER_ADMIN, ADMIN, CLIENT) |
| description | String? | — | Role description |

**Relationships**:
- Has many Users
- Has many RolePermissions

**States**: SUPER_ADMIN, ADMIN, CLIENT

---

## Model: Permission

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | String (cuid) | PK | Unique identifier |
| name | String | Unique | Permission name |
| description | String? | — | Permission description |

**Relationships**:
- Has many RolePermissions

---

## Model: RolePermission

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| roleId | String | FK → Role, Composite PK | Role reference |
| permissionId | String | FK → Permission, Composite PK | Permission reference |

**Relationships**:
- Belongs to Role
- Belongs to Permission

---

## Model: Profile

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | String (cuid) | PK | Unique identifier |
| userId | String | Unique, FK → User | User reference |
| bio | String? | — | Biography text |
| phone | String? | — | Phone number |
| location | String? | — | Physical location |
| linkedInUrl | String? | — | LinkedIn profile URL |
| githubUrl | String? | — | GitHub profile URL |
| websiteUrl | String? | — | Personal website URL |
| competencies | String[] | — | Core competencies list |
| languages | Json? | — | Language proficiency object |

**Relationships**:
- Belongs to User
- Has many Education entries
- Has many Experience entries

---

## Model: Education

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | String (cuid) | PK | Unique identifier |
| profileId | String | FK → Profile | Profile reference |
| degree | String | Required | Degree name |
| institution | String | Required | Institution name |
| field | String? | — | Field of study |
| startYear | Int | Required | Start year |
| endYear | Int? | — | End year (null if current) |
| isCurrent | Boolean | Default false | Currently enrolled |

**Relationships**:
- Belongs to Profile

---

## Model: Experience

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | String (cuid) | PK | Unique identifier |
| profileId | String | FK → Profile | Profile reference |
| title | String | Required | Job title |
| company | String | Required | Company/employer |
| location | String? | — | Work location |
| startDate | DateTime | Required | Start date |
| endDate | DateTime? | — | End date (null if current) |
| isCurrent | Boolean | Default false | Currently employed |
| description | String? | — | Role description |
| highlights | String[] | — | Key achievements |

**Relationships**:
- Belongs to Profile

---

## Model: Ticket

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | String (cuid) | PK | Unique identifier |
| ticketId | String | Unique | Human-readable ID (TKT-XXXX) |
| title | String | Required | Ticket title |
| description | String | Required | Issue description |
| status | TicketStatus (enum) | Default OPEN | Current status |
| priority | TicketPriority (enum) | Default MEDIUM | Priority level |
| departmentId | String | FK → Department | Assigned department |
| assignedToId | String? | FK → User | Assigned agent |
| submitterName | String | Required | Complainant name |
| submitterEmail | String | Required | Complainant email |
| submitterPhone | String? | — | Complainant phone |
| createdAt | DateTime | Auto | Creation timestamp |
| updatedAt | DateTime | Auto | Last update timestamp |

**Relationships**:
- Belongs to Department
- Belongs to User (assigned agent, optional)
- Has many TicketUpdates
- Has many Notifications

**Status Transitions**:
```
OPEN → ASSIGNED → IN_PROGRESS → RESOLVED → CLOSED
                                         → REJECTED
```

**Validation Rules**:
- ticketId format: TKT-XXXX (X = alphanumeric)
- submitterEmail: valid email format
- status must follow valid transition path

---

## Model: TicketUpdate

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | String (cuid) | PK | Unique identifier |
| ticketId | String | FK → Ticket | Ticket reference |
| userId | String | FK → User | User who made the update |
| fromStatus | TicketStatus? | — | Previous status |
| toStatus | TicketStatus? | — | New status |
| comment | String? | — | Update comment/note |
| createdAt | DateTime | Auto | Timestamp |

**Relationships**:
- Belongs to Ticket
- Belongs to User

---

## Model: Department

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | String (cuid) | PK | Unique identifier |
| name | String | Unique | Department name |
| description | String? | — | Department description |

**Relationships**:
- Has many Tickets

**Seed Data**: Technical Support, Billing, General Inquiry, Escalation

---

## Model: Post

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | String (cuid) | PK | Unique identifier |
| title | String | Required | Post title |
| slug | String | Unique | URL-friendly slug |
| excerpt | String? | — | Short description |
| content | String | Required | MDX content body |
| status | PostStatus (enum) | Default DRAFT | Publication status |
| featuredImage | String? | — | Image URL |
| readingTime | Int? | — | Estimated reading minutes |
| authorId | String | FK → User | Author reference |
| publishedAt | DateTime? | — | Publication date |
| createdAt | DateTime | Auto | Creation timestamp |
| updatedAt | DateTime | Auto | Last update timestamp |

**Relationships**:
- Belongs to User (author)
- Has many PostCategories
- Has many PostTags

**States**: DRAFT, PUBLISHED, ARCHIVED

---

## Model: Category

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | String (cuid) | PK | Unique identifier |
| name | String | Unique | Category name |
| slug | String | Unique | URL-friendly slug |
| description | String? | — | Category description |

**Relationships**:
- Has many PostCategories

---

## Model: Tag

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | String (cuid) | PK | Unique identifier |
| name | String | Unique | Tag name |
| slug | String | Unique | URL-friendly slug |

**Relationships**:
- Has many PostTags

---

## Model: ResearchPaper

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | String (cuid) | PK | Unique identifier |
| title | String | Required | Paper title |
| abstract | String? | — | Paper abstract |
| authors | String[] | Required | Author list |
| journal | String? | — | Publication journal |
| year | Int | Required | Publication year |
| doi | String? | — | Digital Object Identifier |
| url | String? | — | External URL |
| fileUrl | String? | — | Uploaded PDF URL |
| isFeatured | Boolean | Default false | Featured flag |
| downloadCount | Int | Default 0 | Download counter |

---

## Model: Project

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | String (cuid) | PK | Unique identifier |
| title | String | Required | Project title |
| slug | String | Unique | URL-friendly slug |
| description | String? | — | Short description |
| content | String? | — | Detailed content |
| technologies | String[] | — | Tech stack used |
| liveUrl | String? | — | Live demo URL |
| githubUrl | String? | — | GitHub repository URL |
| imageUrl | String? | — | Project image |
| featured | Boolean | Default false | Featured flag |
| order | Int | Default 0 | Display order |
| authorId | String | FK → User | Author reference |

**Relationships**:
- Belongs to User

---

## Model: Service

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | String (cuid) | PK | Unique identifier |
| title | String | Required | Service title |
| slug | String | Unique | URL-friendly slug |
| description | String? | — | Service description |
| icon | String? | — | Icon identifier |
| order | Int | Default 0 | Display order |
| authorId | String | FK → User | Author reference |

---

## Model: Lead

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | String (cuid) | PK | Unique identifier |
| name | String | Required | Lead name |
| email | String | Required | Lead email |
| phone | String? | — | Phone number |
| company | String? | — | Company name |
| serviceInterest | String? | — | Interested service |
| message | String? | — | Additional message |
| proposal | String? | — | AI-generated proposal |
| proposalPdfUrl | String? | — | Proposal PDF URL |
| status | String | Default "NEW" | Lead status |
| createdAt | DateTime | Auto | Creation timestamp |

**States**: NEW, CONTACTED, QUALIFIED, CONVERTED, LOST

---

## Model: ContactMessage

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | String (cuid) | PK | Unique identifier |
| name | String | Required | Sender name |
| email | String | Required | Sender email |
| subject | String? | — | Message subject |
| message | String | Required | Message body |
| read | Boolean | Default false | Read flag |

---

## Model: Client

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | String (cuid) | PK | Unique identifier |
| userId | String | Unique, FK → User | User reference |
| company | String? | — | Client company |
| phone | String? | — | Client phone |

**Relationships**:
- Belongs to User
- Has many Invoices
- Has many ClientProjects
- Has many PortalMessages

---

## Model: ClientProject

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | String (cuid) | PK | Unique identifier |
| clientId | String | FK → Client | Client reference |
| name | String | Required | Project name |
| status | String | Required | Project status |
| deadline | DateTime? | — | Due date |

**States**: PLANNING, IN_PROGRESS, REVIEW, COMPLETED

---

## Model: Invoice

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | String (cuid) | PK | Unique identifier |
| clientId | String | FK → Client | Client reference |
| invoiceNumber | String | Unique | Invoice number |
| amount | Decimal(10,2) | Required | Invoice amount |
| status | String | Required | Payment status |
| dueDate | DateTime? | — | Payment due date |
| paidAt | DateTime? | — | Payment date |
| fileUrl | String? | — | Invoice PDF URL |

**States**: PENDING, PAID, OVERDUE, CANCELLED

---

## Model: Notification

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | String (cuid) | PK | Unique identifier |
| userId | String | FK → User | Recipient user |
| type | String | Required | Notification type |
| title | String | Required | Notification title |
| message | String? | — | Notification body |
| data | Json? | — | Additional payload |
| read | Boolean | Default false | Read flag |

**Types**: TICKET_UPDATE, LEAD_NEW, MESSAGE, SYSTEM

---

## Model: AuditLog

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | String (cuid) | PK | Unique identifier |
| userId | String | FK → User | Actor user |
| action | String | Required | Action performed |
| resource | String | Required | Resource type |
| resourceId | String? | — | Resource ID |
| details | Json? | — | Before/after snapshot |
| ipAddress | String? | — | Request IP |

---

## Audit Trail Requirements

All mutations via Server Actions that modify core entities (User, Ticket, Post,
Project, Service, Lead) MUST create an AuditLog entry with:
- actor userId (from session)
- action verb (CREATE, UPDATE, DELETE, ASSIGN)
- resource name (User, Ticket, Post, etc.)
- resourceId (optional)
- details JSON with `{ before: ..., after: ... }` for updates
- ipAddress from request headers
