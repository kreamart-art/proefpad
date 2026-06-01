'use client';
import { useState } from 'react';

export function CopyButton({ text, label = 'Kopieer', className = 'btn btn-ghost' }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button" className={className}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setDone(true);
          setTimeout(() => setDone(false), 1600);
        } catch {}
      }}
    >
      {done ? 'Gekopieerd ✓' : label}
    </button>
  );
}
