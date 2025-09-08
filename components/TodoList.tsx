'use client';

import { useState } from 'react';
import { Todo } from '../lib/api';

export default function TodoList({
  todos,
  onUpdate,
  onDelete,
}: {
  todos: Todo[];
  onUpdate: (id: string, patch: Partial<Todo>) => Promise<void> | void;
  onDelete: (id: string) => Promise<void> | void;
}) {
  if (!todos.length) {
    return <p className="text-slate-400">Belum ada data.</p>;
  }

  return (
    <ul className="space-y-2">
      {todos.map((t) => (
        <TodoItem key={t.id} todo={t} onUpdate={onUpdate} onDelete={onDelete} />
      ))}
    </ul>
  );
}

function TodoItem({
  todo,
  onUpdate,
  onDelete,
}: {
  todo: Todo;
  onUpdate: (id: string, patch: Partial<Todo>) => Promise<void> | void;
  onDelete: (id: string) => Promise<void> | void;
}) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(todo.title);
  const [busy, setBusy] = useState(false);

  const toggleCompleted = async () => {
    setBusy(true);
    try {
      await onUpdate(todo.id, { completed: !todo.completed });
    } finally {
      setBusy(false);
    }
  };

  const saveTitle = async () => {
    if (title.trim() === todo.title) {
      setEditing(false);
      return;
    }
    setBusy(true);
    try {
      await onUpdate(todo.id, { title: title.trim() });
      setEditing(false);
    } finally {
      setBusy(false);
    }
  };

  const remove = async () => {
    if (!confirm('Hapus TODO ini?')) return;
    setBusy(true);
    try {
      await onDelete(todo.id);
    } finally {
      setBusy(false);
    }
  };

  return (
    <li className="flex items-center gap-3 bg-slate-800 rounded-xl p-3 border border-slate-700">
      <button
        onClick={toggleCompleted}
        className={`w-5 h-5 rounded border ${todo.completed ? 'bg-green-500 border-green-500' : 'border-slate-500'}`}
        aria-label="Toggle selesai"
        disabled={busy}
        title="Tandai selesai"
      />
      <div className="flex-1">
        {editing ? (
          <input
            className="input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && saveTitle()}
            disabled={busy}
            autoFocus
          />
        ) : (
          <div className="space-y-1">
            <p className={`font-medium ${todo.completed ? 'line-through text-slate-400' : ''}`}>{todo.title}</p>
            <p className="text-xs text-slate-400">
              <span>Dibuat: {new Date(todo.createdAt).toLocaleString()}</span>
              <span className="mx-2">•</span>
              <span>Update: {new Date(todo.updatedAt).toLocaleString()}</span>
            </p>
          </div>
        )}
      </div>
      {editing ? (
        <div className="flex gap-2">
          <button className="btn btn-primary" onClick={saveTitle} disabled={busy}>Simpan</button>
          <button className="btn btn-secondary" onClick={() => setEditing(false)} disabled={busy}>Batal</button>
        </div>
      ) : (
        <div className="flex gap-2">
          <button className="btn btn-secondary" onClick={() => setEditing(true)} disabled={busy}>Edit</button>
          <button className="btn btn-danger" onClick={remove} disabled={busy}>Hapus</button>
        </div>
      )}
    </li>
  );
}
