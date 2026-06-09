# Feature: Task CRUD Operations

## User Stories

### Create Task
**As a** logged-in user  
**I want to** create a new task  
**So that** I can track things I need to do

**Acceptance Criteria:**
- Task must have a title (1-200 characters)
- Task can have an optional description (max 1000 characters)
- Task is created with completed=false
- Task is associated with the authenticated user
- Created timestamp is set automatically

### Read Tasks
**As a** logged-in user  
**I want to** view all my tasks  
**So that** I can see what I need to do

**Acceptance Criteria:**
- List all tasks belonging to the authenticated user only
- Tasks are sorted by creation date (newest first)
- Each task shows title, completion status

### Get Task Details
**As a** logged-in user  
**I want to** view details of a specific task  
**So that** I can see the full description

**Acceptance Criteria:**
- Return full task information
- Verify user owns the task
- Return 404 if task doesn't exist or doesn't belong to user

### Update Task
**As a** logged-in user  
**I want to** edit a task's title and description  
**So that** I can correct or improve the task information

**Acceptance Criteria:**
- Can update title (1-200 characters)
- Can update description (optional, max 1000 characters)
- Updated timestamp is set automatically
- Only task owner can update
- Return 404 if task doesn't exist or doesn't belong to user

### Delete Task
**As a** logged-in user  
**I want to** delete a task  
**So that** I can remove completed or irrelevant tasks

**Acceptance Criteria:**
- Task is permanently deleted
- Only task owner can delete
- Return 404 if task doesn't exist or doesn't belong to user

### Toggle Completion
**As a** logged-in user  
**I want to** mark a task as complete/incomplete  
**So that** I can track my progress

**Acceptance Criteria:**
- Toggle the completed boolean field
- Updated timestamp is updated
- Only task owner can toggle
- Return 404 if task doesn't exist or doesn't belong to user

## Validation Rules

| Field | Required | Min Length | Max Length | Type |
|-------|----------|------------|------------|------|
| title | Yes | 1 | 200 | string |
| description | No | 0 | 1000 | string |
| completed | No | N/A | N/A | boolean |

## Error Handling

- **400 Bad Request:** Validation errors (missing title, length exceeded)
- **401 Unauthorized:** Missing or invalid JWT token
- **403 Forbidden:** User doesn't own the task
- **404 Not Found:** Task doesn't exist
- **500 Internal Error:** Database or server errors
