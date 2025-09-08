'use client';

import { useEffect, useState } from 'react';
import { getTodos, createTodo, updateTodo, deleteTodo, Todo } from '../lib/api';
import TodoForm from '../components/TodoForm';
import TodoList from '../components/TodoList';

export default function Page() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Ambil data saat load
  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getTodos();
        setTodos(data);
      } catch (e: any) {
        setError(e?.message ?? 'Gagal memuat data');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // Tambah todo
  const onAdd = async (title: string) => {
    const created = await createTodo({ title, completed: false });
    setTodos((prev) => [created, ...prev]);
  };

  // Toggle completed / edit title via inline edit
  const onUpdate = async (id: string, patch: Partial<Todo>) => {
    const updated = await updateTodo(id, patch);
    setTodos((prev) => prev.map(t => t.id === id ? updated : t));
  };

  // Hapus
  const onDelete = async (id: string) => {
    await deleteTodo(id);
    setTodos((prev) => prev.filter(t => t.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="card space-y-4">
        <h2 className="text-xl font-semibold">Tambah TODO</h2>
        <TodoForm onAdd={onAdd} />
      </div>

      <div className="card space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Daftar TODO</h2>
          {loading && <span className="text-sm text-slate-400">Memuat...</span>}
        </div>
        {error && <div className="text-red-400 text-sm">{error}</div>}
        <TodoList todos={todos} onUpdate={onUpdate} onDelete={onDelete} />
      </div>
    </div>
  );
}
