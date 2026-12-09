import React from 'react';
import Avatar from './Avatar.jsx';

export default function LeaderboardItem({ user, score, rank }) {
  const rankStyles = {
    1: 'bg-[var(--accent-bg)] text-[var(--accent-primary)]',
    2: 'bg-[var(--surface-secondary)] text-[var(--text-secondary)]',
    3: 'bg-[var(--surface-warm)] text-[var(--text-secondary)]',
  };

  const rankLabels = {
    1: '#1',
    2: '#2',
    3: '#3',
  };

  return (
    <div
      className={`flex items-center gap-3 p-3.5 rounded-[6px] border transition-colors duration-150 ${
        rank <= 3
          ? 'border-[var(--border-subtle)] bg-[var(--surface-warm)]'
          : 'border-[var(--border-subtle)] bg-[var(--surface-primary)] hover:bg-[var(--surface-warm)]'
      }`}
      role="listitem"
      aria-label={`Rank ${rank}: ${user?.name}, ${score} karma`}
    >
      <span
        className={`w-8 text-center text-sm font-bold rounded ${rankStyles[rank] || 'text-[var(--text-tertiary)]'}`}
        aria-hidden="true"
      >
        {rankLabels[rank] || `#${rank}`}
      </span>
      <Avatar src={user?.avatar} alt={user?.name} size="sm" />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-[var(--text-primary)] truncate">{user?.name}</p>
        <p className="text-xs text-[var(--text-tertiary)]">{user?.role || 'Member'}</p>
      </div>
      <span className="text-sm font-bold text-[var(--accent-primary)]">{score} karma</span>
    </div>
  );
}
