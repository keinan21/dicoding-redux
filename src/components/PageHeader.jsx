import React from 'react';

export default function PageHeader({ title, subtitle, actions }) {
  return (
    <header className="mb-6">
      <h1 className="text-2xl font-bold text-[var(--text-primary)]">{title}</h1>
      {subtitle && (
        <p className="mt-1 text-base text-[var(--text-secondary)]">{subtitle}</p>
      )}
      {actions && (
        <div className="mt-4 flex items-center gap-2">
          {actions}
        </div>
      )}
    </header>
  );
}
