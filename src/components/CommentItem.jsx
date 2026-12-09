import React from 'react';
import Avatar from './Avatar.jsx';
import Button from './Button.jsx';
import { getUserById } from '../data/mockData.js';

export default function CommentItem({ comment, authUserId = 'u1', onUpVote, onDownVote }) {
  const author = getUserById(comment.authorId);
  const authorName = author?.name || comment.authorId;
  const authorAvatar = author?.avatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${comment.authorId}`;
  const isUpVoted = comment.upVotesBy?.includes(authUserId);
  const isDownVoted = comment.downVotesBy?.includes(authUserId);

  return (
    <article
      className="p-4 rounded-[6px] border border-[var(--border-subtle)] hover:bg-[var(--surface-warm)] transition-colors duration-150"
      role="comment"
      aria-label={`Comment by ${authorName}`}
    >
      <div className="flex items-start gap-3">
        <Avatar
          src={authorAvatar}
          alt={authorName}
          size="sm"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-semibold text-[var(--text-primary)]">{authorName}</span>
            <time className="text-xs text-[var(--text-tertiary)]" dateTime={comment.createdAt}>
              {new Date(comment.createdAt).toLocaleDateString('id-ID', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
              })}
            </time>
          </div>
          <p className="mt-2 text-sm text-[var(--text-primary)] leading-relaxed">{comment.body}</p>
          <div className="mt-3 flex items-center gap-3">
            <button
              onClick={() => onUpVote(comment.id)}
              className={`px-2 py-1 rounded text-xs font-medium transition-colors duration-150 ${
                isUpVoted
                  ? 'bg-[var(--accent-bg)] text-[var(--accent-primary)]'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--surface-secondary)]'
              }`}
              aria-label={`Upvote, ${comment.upVotesBy?.length || 0} votes`}
            >
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2l8 10H2l8-10z"/></svg>
              <span className="ml-1">{comment.upVotesBy?.length || 0}</span>
            </button>
            <button
              onClick={() => onDownVote(comment.id)}
              className={`px-2 py-1 rounded text-xs font-medium transition-colors duration-150 ${
                isDownVoted
                  ? 'bg-[var(--accent-bg)] text-[var(--accent-primary)]'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--surface-secondary)]'
              }`}
              aria-label={`Downvote, ${comment.downVotesBy?.length || 0} votes`}
            >
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 18l8-10H2l8 10z"/></svg>
              <span className="ml-1">{comment.downVotesBy?.length || 0}</span>
            </button>
            <Button variant="ghost" size="sm" aria-label={`Reply to comment by ${authorName}`}>
              Balas
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
