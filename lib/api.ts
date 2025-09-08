export type Todo = {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
};

const BASE = process.env.NEXT_PUBLIC_API_BASE ?? 'http://localhost:3000';

async function handle<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `HTTP ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export async function getTodos(): Promise<Todo[]> {
  const res = await fetch(`${BASE}/todos`, { cache: 'no-store' });
  const json = await handle<{ data: Todo[] }>(res);
  return json.data;
}

export async function createTodo(payload: { title: string; completed: boolean }): Promise<Todo> {
  const res = await fetch(`${BASE}/todos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const json = await handle<{ data: Todo }>(res);
  return json.data;
}

export async function updateTodo(id: string, patch: Partial<Todo>): Promise<Todo> {
  const res = await fetch(`${BASE}/todos/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(patch),
  });
  const json = await handle<{ data: Todo }>(res);
  return json.data;
}

export async function deleteTodo(id: string): Promise<void> {
  const res = await fetch(`${BASE}/todos/${id}`, { method: 'DELETE' });
  await handle<{ message: string }>(res);
}
