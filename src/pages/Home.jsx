import React, { useState } from 'react';
import PageHeader from '../components/PageHeader.jsx';
import ThreadItem from '../components/ThreadItem.jsx';
import CategoryFilter from '../components/CategoryFilter.jsx';
import ThreadInput from '../components/ThreadInput.jsx';
import StatusPanel from '../components/StatusPanel.jsx';
import { threads, getUserById } from '../data/mockData.js';

export default function Home({ authUserId }) {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [loading, setLoading] = useState(false);
  const [empty, setEmpty] = useState(false);
  const [error, setError] = useState(false);

  const filteredThreads = selectedCategory
    ? threads.filter((t) => t.category === selectedCategory)
    : threads;

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    setLoading(true);
    setEmpty(false);
    setError(false);
    setTimeout(() => setLoading(false), 600);
  };

  const handleToggleDemo = (type) => {
    setLoading(false);
    setEmpty(false);
    setError(false);
    if (type === 'loading') setLoading(true);
    if (type === 'empty') setEmpty(true);
    if (type === 'error') setError(true);
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <PageHeader
        title="Ruang Diskusi"
        subtitle="Bergabunglah dengan percakapan dan bagikan pemikiranmu"
        actions={
          <div className="flex gap-2">
            <button
              onClick={() => handleToggleDemo('loading')}
              className="px-3 py-1.5 rounded text-xs font-medium border border-[var(--border-default)] text-[var(--text-secondary)] hover:bg-[var(--surface-secondary)] transition-colors duration-150 cursor-pointer"
            >
              Demo Loading
            </button>
            <button
              onClick={() => handleToggleDemo('empty')}
              className="px-3 py-1.5 rounded text-xs font-medium border border-[var(--border-default)] text-[var(--text-secondary)] hover:bg-[var(--surface-secondary)] transition-colors duration-150 cursor-pointer"
            >
              Demo Empty
            </button>
            <button
              onClick={() => handleToggleDemo('error')}
              className="px-3 py-1.5 rounded text-xs font-medium border border-[var(--border-default)] text-[var(--text-secondary)] hover:bg-[var(--surface-secondary)] transition-colors duration-150 cursor-pointer"
            >
              Demo Error
            </button>
          </div>
        }
      />

      <ThreadInput onCreateThread={() => {}} />

      <CategoryFilter
        selectedCategory={selectedCategory}
        onSelectCategory={handleCategoryChange}
      />

      {loading && <StatusPanel type="loading" />}

      {error && (
        <StatusPanel
          type="error"
          title="Gagal memuat thread"
          description="Terjadi kesalahan saat mengambil data thread."
          onAction={() => handleToggleDemo('')}
        />
      )}

      {empty && !loading && !error && (
        <StatusPanel
          type="empty"
          title="Belum ada thread"
          description="Jadilah yang pertama memulai percakapan!"
        />
      )}

      {!loading && !error && !empty && (
        <div className="grid gap-4 mt-4" style={{ maxWidth: '1280px' }}>
          {filteredThreads.map((rawThread) => {
            const user = getUserById(rawThread.userId);
            const enrichedThread = { ...rawThread, user };
            return (
              <ThreadItem
                key={enrichedThread.id}
                thread={enrichedThread}
                authUserId={authUserId || 'u1'}
                onUpVote={() => {}}
                onDownVote={() => {}}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
