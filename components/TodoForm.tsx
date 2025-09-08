'use client';

import { useState } from 'react';

export default function TodoForm({ onAdd }: { onAdd: (title: string) => Promise<void> | void }) {
  const [title, setTitle] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setSubmitting(true);
    try {
      await onAdd(title.trim());
      setTitle('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={submit} className="flex gap-3">
      <input
        className="input"
        placeholder="Tulis judul TODO..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        disabled={submitting}
      />
      <button className="btn btn-primary" disabled={submitting}>
        {submitting ? 'Menyimpan...' : 'Tambah'}
      </button>
    </form>
  );
}
