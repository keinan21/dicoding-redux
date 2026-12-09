import React, { useState } from 'react';
import FormField from './FormField.jsx';
import Button from './Button.jsx';

export default function ThreadInput({ onCreateThread }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [body, setBody] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    onCreateThread({ title, category, body });
    setTitle('');
    setCategory('');
    setBody('');
  };

  return (
    <form onSubmit={handleSubmit} className="p-5 rounded-[6px] border border-[var(--border-default)] bg-[var(--surface-primary)] flex flex-col gap-4">
      <h2 className="text-xl font-bold text-[var(--text-primary)]">
        Lempar Diskusi Baru
      </h2>

      <FormField
        label="Judul"
        id="thread-title"
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Judul diskusimu..."
        required
      />

      <FormField
        label="Kategori"
        id="thread-category"
        type="text"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        placeholder="contoh: relatable, dank, catmeme"
      />

      <FormField
        label="Konten"
        id="thread-body"
        as="textarea"
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="Jelaskan konteks diskusimu di sini..."
        required
      />

      <Button type="submit" variant="primary" size="default" className="self-end">
        Publish
      </Button>
    </form>
  );
}
