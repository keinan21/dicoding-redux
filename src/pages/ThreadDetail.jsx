import React from 'react';
import { useParams, Link } from 'react-router';
import PageHeader from '../components/PageHeader.jsx';
import CommentItem from '../components/CommentItem.jsx';
import StatusPanel from '../components/StatusPanel.jsx';
import { getThreadById, getCommentsForThread, getUserById } from '../data/mockData.js';

export default function ThreadDetail() {
  const { id } = useParams();

  const thread = getThreadById(id);
  const comments = getCommentsForThread(id);
  const author = thread ? getUserById(thread.userId) : null;

  if (!thread) {
    return (
<div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <Link to="/" className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors duration-150">
            ← Kembali ke Beranda
          </Link>
        </div>
        <StatusPanel
          type="empty"
          title="Thread tidak ditemukan"
          description="Thread yang kamu cari tidak ada."
        />
      </div>
    );
  }

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <PageHeader title={thread.title} subtitle={`Oleh ${author?.name}`} />

      <article className="p-6 rounded-[6px] border border-[var(--border-default)] bg-[var(--surface-primary)] mb-6">
        <div className="flex items-center gap-3 mb-4">
          <img
            src={author?.avatar}
            alt={author?.name}
            className="w-10 h-10 rounded-full border-2 border-[var(--border-subtle)] object-cover"
          />
          <div>
            <p className="text-sm font-semibold text-[var(--text-primary)]">{author?.name}</p>
            <time className="text-xs text-[var(--text-tertiary)]" dateTime={thread.createdAt}>
              {new Date(thread.createdAt).toLocaleDateString('id-ID', {
                day: 'numeric', month: 'short', year: 'numeric',
              })}
            </time>
          </div>
          {thread.category && (
            <span className="px-2 py-0.5 rounded text-xs font-medium bg-[var(--accent-bg)] text-[var(--accent-primary)] ml-auto">
              #{thread.category}
            </span>
          )}
        </div>

        <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-3">{thread.title}</h1>
        <p className="text-base text-[var(--text-secondary)] leading-relaxed whitespace-pre-wrap">{thread.body}</p>
      </article>

      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-[var(--text-primary)]">
          Komentar ({comments.length})
        </h2>
      </div>

      {comments.length === 0 ? (
        <StatusPanel type="empty" title="Belum ada komentar" description="Jadilah yang pertama berkomentar." />
      ) : (
        <div className="flex flex-col gap-3">
          {comments.map((comment) => (
            <CommentItem
              key={comment.id}
              comment={comment}
              onUpVote={() => {}}
              onDownVote={() => {}}
            />
          ))}
        </div>
      )}
    </div>
  );
}
