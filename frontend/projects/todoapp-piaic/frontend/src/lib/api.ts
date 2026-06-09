import { getToken } from './better-auth';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

// Types
export interface Task {
  id: number;
  user_id: string;
  title: string;
  description: string | null;
  completed: boolean;
  created_at: string;
  updated_at: string;
}

export interface CreateTaskInput {
  title: string;
  description?: string;
}

export interface UpdateTaskInput {
  title?: string;
  description?: string;
  completed?: boolean;
}

export interface TasksResponse {
  tasks: Task[];
}

// Helper to make authenticated API requests
async function fetchWithAuth(
  endpoint: string,
  options: RequestInit = {}
): Promise<Response> {
  const token = await getToken();
  
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) || {}),
  };
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });
  
  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Unknown error' }));
    throw new Error(error.error || error.detail || `HTTP ${response.status}`);
  }
  
  return response;
}

// API Functions

export async function getTasks(): Promise<TasksResponse> {
  const response = await fetchWithAuth('/api/tasks');
  return response.json();
}

export async function getTask(id: number): Promise<Task> {
  const response = await fetchWithAuth(`/api/tasks/${id}`);
  return response.json();
}

export async function createTask(data: CreateTaskInput): Promise<Task> {
  const response = await fetchWithAuth('/api/tasks', {
    method: 'POST',
    body: JSON.stringify(data),
  });
  return response.json();
}

export async function updateTask(id: number, data: UpdateTaskInput): Promise<Task> {
  const response = await fetchWithAuth(`/api/tasks/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
  return response.json();
}

export async function deleteTask(id: number): Promise<void> {
  await fetchWithAuth(`/api/tasks/${id}`, {
    method: 'DELETE',
  });
}

export async function toggleTaskComplete(id: number): Promise<Task> {
  const response = await fetchWithAuth(`/api/tasks/${id}/complete`, {
    method: 'PATCH',
  });
  return response.json();
}
