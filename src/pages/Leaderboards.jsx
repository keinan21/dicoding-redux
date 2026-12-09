import React, { useState } from 'react';
import PageHeader from '../components/PageHeader.jsx';
import LeaderboardItem from '../components/LeaderboardItem.jsx';
import StatusPanel from '../components/StatusPanel.jsx';
import { getLeaderboard } from '../data/mockData.js';

export default function Leaderboards() {
  const [loading, setLoading] = useState(false);
  const [empty, setEmpty] = useState(false);
  const [error, setError] = useState(false);

  const leaderboard = getLeaderboard();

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
        title="Leaderboard"
        subtitle="Top kontributor dengan karma tertinggi"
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

      {loading && <StatusPanel type="loading" />}

      {error && (
        <StatusPanel
          type="error"
          title="Gagal memuat leaderboard"
          description="Terjadi kesalahan saat mengambil data."
          onAction={() => handleToggleDemo('')}
        />
      )}

      {empty && !loading && !error && (
        <StatusPanel type="empty" title="Belum ada data" description="Leaderboard akan muncul setelah ada aktivitas." />
      )}

      {!loading && !error && !empty && (
        <div className="mt-4 space-y-3" role="list" aria-label="Leaderboard">
          {leaderboard.map((entry) => (
            <LeaderboardItem
              key={entry.userId}
              user={entry.user}
              score={entry.score}
              rank={entry.rank}
            />
          ))}
        </div>
      )}
    </div>
  );
}
