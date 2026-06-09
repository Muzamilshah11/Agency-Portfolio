# UI Component Specifications

## Component Library

All components use Tailwind CSS for styling with a consistent design system.

## Design Tokens

### Colors
```css
--primary: #3B82F6;        /* Blue 500 */
--primary-hover: #2563EB;  /* Blue 600 */
--success: #10B981;        /* Emerald 500 */
--danger: #EF4444;         /* Red 500 */
--warning: #F59E0B;        /* Amber 500 */
--background: #F9FAFB;     /* Gray 50 */
--surface: #FFFFFF;
--text-primary: #111827;     /* Gray 900 */
--text-secondary: #6B7280; /* Gray 500 */
```

### Typography
```css
--font-sans: 'Inter', system-ui, sans-serif;
--text-xs: 0.75rem;
--text-sm: 0.875rem;
--text-base: 1rem;
--text-lg: 1.125rem;
--text-xl: 1.25rem;
--text-2xl: 1.5rem;
```

### Spacing
```css
--space-1: 0.25rem;
--space-2: 0.5rem;
--space-3: 0.75rem;
--space-4: 1rem;
--space-6: 1.5rem;
--space-8: 2rem;
```

---

## TaskCard Component

### Purpose
Display a single task with actions.

### Props Interface
```typescript
interface TaskCardProps {
  task: Task;
  onToggle: (id: number, completed: boolean) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: number) => void;
}
```

### Structure
```
┌─────────────────────────────────────┐
│ [Checkbox]  Task Title           ✕ ✎ │
│            Description preview...     │
│            Created: 2 hours ago       │
└─────────────────────────────────────┘
```

### Styling
- Container: `bg-white rounded-lg shadow-sm border p-4`
- Completed title: `line-through text-gray-400`
- Active title: `font-medium text-gray-900`
- Description: `text-sm text-gray-600 truncate`

---

## TaskForm Component

### Purpose
Create or edit tasks.

### Props Interface
```typescript
interface TaskFormProps {
  task?: Task | null;  // null for create mode
  onSubmit: (data: TaskFormData) => void;
  onCancel?: () => void;
}

interface TaskFormData {
  title: string;
  description: string;
}
```

### Structure
```
┌─────────────────────────────────────┐
│ Title                                 │
│ ┌──────────────────────────────────┐│
│ │                                  ││
│ └──────────────────────────────────┘│
│                                       │
│ Description                           │
│ ┌──────────────────────────────────┐│
│ │                                  ││
│ │                                  ││
│ └──────────────────────────────────┘│
│                                       │
│          [Cancel]  [Save Task]        │
└─────────────────────────────────────┘
```

### Validation
- Title: Required, 1-200 characters
- Description: Optional, max 1000 characters
- Error message: `text-red-500 text-sm mt-1`

---

## TaskList Component

### Purpose
Display a list of tasks with loading and empty states.

### Props Interface
```typescript
interface TaskListProps {
  tasks: Task[];
  isLoading: boolean;
  onToggle: (id: number, completed: boolean) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: number) => void;
}
```

### States

#### Loading State
- Display 3 skeleton cards
- Pulse animation

#### Empty State
```
┌─────────────────────────────────────┐
│                                     │
│              📝                     │
│         No tasks yet                 │
│   Create your first task above       │
│                                     │
└─────────────────────────────────────┘
```

#### With Tasks
- Vertical stack of TaskCard components
- Gap between cards: `gap-3`

---

## Auth Forms

### LoginForm Component

```
┌─────────────────────────────────────┐
│         Welcome Back                  │
│   Sign in to manage your tasks       │
│                                     │
│   Email                               │
│   ┌─────────────────────────────┐  │
│   │ user@example.com            │  │
│   └─────────────────────────────┘  │
│                                     │
│   Password                            │
│   ┌─────────────────────────────┐  │
│   │ ••••••••••••                │  │
│   └─────────────────────────────┘  │
│                                     │
│   [Sign In]                          │
│                                     │
│   Don't have an account? Register   │
└─────────────────────────────────────┘
```

### RegisterForm Component

Similar structure to LoginForm with:
- Email field
- Password field
- Confirm password field
- Password requirements hint
- Link to login page

---

## Layout Components

### Header Component
```
┌─────────────────────────────────────────────────────┐
│ 📝  TodoApp              [User Menu]              │
└─────────────────────────────────────────────────────┘
```

### MainLayout Component
```
┌─────────────────────────────────────────────────────┐
│                     Header                          │
├─────────────────────────────────────────────────────┤
│                                                     │
│                     Content                         │
│                                                     │
└─────────────────────────────────────────────────────┘
```

## Responsive Breakpoints

| Breakpoint | Width | Container |
|------------|-------|-----------|
| Mobile | < 640px | Full width, px-4 |
| Tablet | 640px - 1024px | max-w-2xl mx-auto |
| Desktop | > 1024px | max-w-4xl mx-auto |
