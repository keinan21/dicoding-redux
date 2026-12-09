import React from 'react';
import Button from './Button.jsx';

function IconEmpty() {
  return (
    <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5m8.25 3v6.75m0 0l-3-3m3 3l3-3M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
    </svg>
  );
}

function IconError() {
  return (
    <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
    </svg>
  );
}

function IconSuccess() {
  return (
    <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
    </svg>
  );
}

export default function StatusPanel({ type = 'loading', title, description, onAction }) {
  const configs = {
    loading: {
      icon: (
        <span className="inline-block w-8 h-8 border-3 border-[var(--border-default)] border-t-[var(--accent-primary)] rounded-full animate-spin" aria-hidden="true" />
      ),
      title: title || 'Loading...',
      description: description || 'Mohon tunggu sebentar.',
    },
    empty: {
      icon: <IconEmpty />,
      title: title || 'Belum ada data',
      description: description || 'Belum ada konten untuk ditampilkan.',
    },
    error: {
      icon: <IconError />,
      title: title || 'Terjadi kesalahan',
      description: description || 'Gagal memuat data. Coba lagi.',
    },
    success: {
      icon: <IconSuccess />,
      title: title || 'Berhasil!',
      description: description || 'Operasi selesai.',
    },
  };

  const config = configs[type];

  return (
    <div
      className="flex flex-col items-center justify-center p-6 gap-4 text-center"
      role={type === 'error' ? 'alert' : 'status'}
      aria-live={type === 'loading' ? 'polite' : undefined}
    >
      {config.icon}
      <h3 className="text-lg font-semibold text-[var(--text-primary)]">{config.title}</h3>
      <p className="text-sm text-[var(--text-secondary)]">{config.description}</p>
      {onAction && type === 'error' && (
        <Button variant="outline" size="sm" onClick={onAction}>
          Coba Lagi
        </Button>
      )}
    </div>
  );
}
