import React from 'react';

export default function Avatar({ src, alt, size = 'default', status }) {
  const sizeMap = {
    xs: 'w-6 h-6',
    sm: 'w-8 h-8',
    default: 'w-10 h-10',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
  };

  const statusColors = {
    online: 'bg-[var(--status-success)]',
    offline: 'bg-[var(--text-tertiary)]',
    busy: 'bg-[var(--status-error)]',
  };

  return (
    <div className={`relative inline-flex shrink-0 ${sizeMap[size]}`}>
      <img
        src={src}
        alt={alt}
        className={`${sizeMap[size]} rounded-full border-2 border-[var(--border-subtle)] object-cover`}
        loading="lazy"
      />
      {status && (
        <span
          className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-[2px] border-[var(--surface-primary)] ${statusColors[status] || ''}`}
          aria-label={`Status: ${status}`}
        />
      )}
    </div>
  );
}
