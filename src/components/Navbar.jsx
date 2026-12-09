import React from 'react';
import { Link } from 'react-router';
import Avatar from './Avatar.jsx';
import Button from './Button.jsx';

export default function Navbar({ user, onLogout }) {
  return (
    <nav
      role="banner"
      className="sticky top-0 z-50 border-b transition-shadow duration-200"
      style={{
        backgroundColor: 'var(--surface-primary)',
        borderColor: 'var(--border-default)',
      }}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 no-underline">
            <span className="text-xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
              Ruang Diskusi
            </span>
          </Link>

          <div className="flex items-center gap-4">
            <nav aria-label="Main navigation">
              <ul className="flex items-center gap-1 list-none m-0 p-0">
                <li>
                  <Link
                    to="/"
                    className="px-3 py-2 rounded-[6px] text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-secondary)] transition-colors duration-150"
                  >
                    Beranda
                  </Link>
                </li>
                <li>
                  <Link
                    to="/leaderboards"
                    className="px-3 py-2 rounded-[6px] text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-secondary)] transition-colors duration-150"
                  >
                    Leaderboard
                  </Link>
                </li>
              </ul>
            </nav>

            {user ? (
              <div className="flex items-center gap-3">
                <Avatar src={user.avatar} alt={user.name} size="sm" status="online" />
                <span className="text-sm font-medium text-[var(--text-primary)] hidden sm:inline">{user.name}</span>
                <Button variant="ghost" size="sm" onClick={onLogout}>
                  Keluar
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" className="inline-flex items-center justify-center px-4 py-2 rounded-[6px] border border-[var(--border-default)] bg-transparent text-[var(--text-primary)] text-base font-medium transition-colors duration-150 hover:bg-[var(--surface-secondary)] cursor-pointer">
                  Masuk
                </Link>
                <Link to="/register" className="inline-flex items-center justify-center px-4 py-2 rounded-[6px] bg-[var(--accent-primary)] text-white text-base font-medium transition-colors duration-150 hover:bg-[var(--accent-hover)] cursor-pointer">
                  Daftar
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
