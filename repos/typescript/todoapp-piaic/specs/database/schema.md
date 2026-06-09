# Database Schema

## Overview

Database: PostgreSQL (Neon Serverless)
ORM: SQLModel

## Tables

### tasks

Stores all task data with row-level security based on user_id.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | Integer | Primary Key, Auto Increment | Unique task identifier |
| user_id | String(255) | Foreign Key, Indexed, Not Null | ID of task owner |
| title | String(200) | Not Null | Task title |
| description | Text | Nullable | Task details |
| completed | Boolean | Default: false | Completion status |
| created_at | DateTime | Default: now() | Creation timestamp |
| updated_at | DateTime | Default: now(), On Update | Last modification timestamp |

### SQL DDL

```sql
CREATE TABLE tasks (
    id SERIAL PRIMARY KEY,
    user_id VARCHAR(255) NOT NULL,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    completed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Index on user_id for efficient row-level filtering
CREATE INDEX idx_tasks_user_id ON tasks(user_id);

-- Index on created_at for sorting
CREATE INDEX idx_tasks_created_at ON tasks(created_at DESC);

-- Index on completed for filtering by status
CREATE INDEX idx_tasks_completed ON tasks(completed);

-- Compound index for common query patterns
CREATE INDEX idx_tasks_user_created ON tasks(user_id, created_at DESC);
```

## Entity Relationships

```
┌─────────────────┐
│  Better Auth    │
│  (External)     │
│                 │
│  - user_id      │
│  - email        │
│  - password     │
└────────┬────────┘
         │
         │ One to Many
         │
         ▼
┌─────────────────┐
│     tasks       │
│                 │
│  - id (PK)      │
│  - user_id (FK) │
│  - title        │
│  - description  │
│  - completed    │
│  - created_at   │
│  - updated_at   │
└─────────────────┘
```

## SQLModel Classes

### Python Model

```python
class TaskBase(SQLModel):
    title: str = Field(min_length=1, max_length=200)
    description: Optional[str] = Field(default=None, max_length=1000)

class Task(TaskBase, table=True):
    __tablename__ = "tasks"
    
    id: Optional[int] = Field(default=None, primary_key=True)
    user_id: str = Field(index=True, nullable=False)
    completed: bool = Field(default=False)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(
        default_factory=datetime.utcnow,
        sa_column_kwargs={"onupdate": datetime.utcnow}
    )

class TaskCreate(TaskBase):
    pass

class TaskUpdate(SQLModel):
    title: Optional[str] = Field(default=None, min_length=1, max_length=200)
    description: Optional[str] = Field(default=None, max_length=1000)
    completed: Optional[bool] = None

class TaskResponse(TaskBase):
    id: int
    user_id: str
    completed: bool
    created_at: datetime
    updated_at: datetime
```

## Indexes

### idx_tasks_user_id
- **Purpose:** Efficiently filter tasks by user
- **Type:** B-tree

### idx_tasks_created_at
- **Purpose:** Sort tasks by creation time
- **Type:** B-tree, Descending

### idx_tasks_completed
- **Purpose:** Filter by completion status
- **Type:** B-tree

### idx_tasks_user_created
- **Purpose:** Most common query: get user's tasks sorted by date
- **Type:** B-tree, Composite

## Row-Level Security

All database queries must filter by `user_id = current_auth_user_id`:

```python
# Example query with user filtering
statement = select(Task).where(
    Task.user_id == current_user_id
).order_by(Task.created_at.desc())
```

This ensures users can only access their own tasks, even if ID enumeration is attempted.
