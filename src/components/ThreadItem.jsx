import React from 'react';
import { Link } from 'react-router';
import Avatar from './Avatar.jsx';
import { getUserById } from '../data/mockData.js';

export default function ThreadItem({ thread, authUserId, onUpVote, onDownVote }) {
  const { id, title, body, category, createdAt, totalComments, userId, upVotesBy, downVotesBy } = thread;
  const user = thread.user || getUserById(userId);

  const isUpVoted = upVotesBy?.includes(authUserId);
  const isDownVoted = downVotesBy?.includes(authUserId);
  const score = (upVotesBy?.length || 0) - (downVotesBy?.length || 0);

  const categoryColors = {
    relatable: 'bg-[var(--accent-bg)] text-[var(--accent-primary)]',
    dank: 'bg-[var(--surface-warm)] text-[var(--text-secondary)]',
    catmeme: 'bg-[var(--surface-warm)] text-[var(--text-secondary)]',
    gaming: 'bg-[var(--surface-warm)] text-[var(--text-secondary)]',
    tech: 'bg-[var(--surface-warm)] text-[var(--text-secondary)]',
  };

  return (
    <article
      className="p-5 rounded-[6px] border border-[var(--border-default)] bg-[var(--surface-primary)] hover:shadow-md transition-shadow duration-200"
      role="article"
      aria-label={`Thread: ${title} by ${user?.name}`}
    >
      <div className="flex items-center gap-3 mb-3">
        <Avatar
          src={user?.avatar}
          alt={user?.name}
          size="sm"
          status={user?.id === 'u1' || user?.id === 'u4' || user?.id === 'u6' ? 'online' : 'offline'}
        />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-[var(--text-primary)]">{user?.name}</p>
          <time className="text-xs text-[var(--text-tertiary)]" dateTime={createdAt}>
            {new Date(createdAt).toLocaleDateString('id-ID', {
              day: 'numeric', month: 'short', year: 'numeric',
            })}
          </time>
        </div>
        {category && (
          <span className={`px-2 py-0.5 rounded text-xs font-medium ${categoryColors[category] || ''}`}>
            #{category}
          </span>
        )}
      </div>

      <Link to={`/threads/${id}`} className="block">
        <h3 className="text-lg font-semibold text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors duration-150 mb-1">
          {title}
        </h3>
        <p className="text-sm text-[var(--text-secondary)] line-clamp-3 leading-relaxed">
          {body}
        </p>
      </Link>

        <div className="flex items-center justify-between mt-4 pt-3 border-t border-[var(--border-subtle)]">
        <div className="flex items-center gap-1 rounded-full bg-[var(--surface-secondary)] p-0.5">
          <button
            onClick={() => onUpVote(id)}
            className={`px-2 py-1 rounded text-sm transition-colors duration-150 ${
              isUpVoted ? 'bg-[var(--accent-bg)] text-[var(--accent-primary)]' : 'text-[var(--text-secondary)]'
            }`}
            aria-label={`Upvote, score ${score}`}
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2l8 10H2l8-10z"/></svg>
          </button>
          <span className="px-2 text-sm font-semibold text-[var(--text-primary)]" aria-label={`Score: ${score}`}>
            {score}
          </span>
          <button
            onClick={() => onDownVote(id)}
            className={`px-2 py-1 rounded text-sm transition-colors duration-150 ${
              isDownVoted ? 'bg-[var(--accent-bg)] text-[var(--accent-primary)]' : 'text-[var(--text-secondary)]'
            }`}
            aria-label="Downvote"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 18l8-10H2l8 10z"/></svg>
          </button>
        </div>

        <Link
          to={`/threads/${id}`}
          className="flex items-center gap-1.5 text-sm text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors duration-150"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"/></svg>
          <span>{totalComments} komentar</span>
        </Link>
      </div>
    </article>
  );
}
