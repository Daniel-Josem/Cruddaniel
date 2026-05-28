import type { Task } from './types';

const BASE = 'http://localhost:3001/api';

export const getTasks = (): Promise<Task[]> =>
  fetch(`${BASE}/tasks`).then((r) => r.json());

export const createTask = (title: string, description: string): Promise<Task> =>
  fetch(`${BASE}/tasks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, description }),
  }).then((r) => r.json());

export const updateTask = (id: number, title: string, description: string): Promise<Task> =>
  fetch(`${BASE}/tasks/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, description }),
  }).then((r) => r.json());

export const toggleTask = (id: number): Promise<Task> =>
  fetch(`${BASE}/tasks/${id}/toggle`, { method: 'PATCH' }).then((r) => r.json());

export const deleteTask = (id: number): Promise<void> =>
  fetch(`${BASE}/tasks/${id}`, { method: 'DELETE' }).then(() => undefined);
