import React from 'react';
import { categories } from '../data/mockData.js';

export default function CategoryFilter({ selectedCategory, onSelectCategory }) {
  return (
    <div
      role="tablist"
      aria-label="Filter kategori"
      className="flex flex-wrap gap-2 my-4 items-center"
    >
      <span className="text-xs font-semibold text-[var(--text-tertiary)] uppercase tracking-wider mr-1">
        Lore:
      </span>
      {categories.map((cat) => {
        const isSelected = (cat.slug === '' && selectedCategory === '') || cat.slug === selectedCategory;
        return (
          <button
            key={cat.id}
            role="tab"
            aria-selected={isSelected}
            aria-label={`Filter: ${cat.name}`}
            onClick={() => onSelectCategory(cat.slug)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ease-out border cursor-pointer ${
              isSelected
                ? 'bg-[var(--accent-bg)] text-[var(--accent-primary)] border-[var(--accent-primary)]'
                : 'border-[var(--border-default)] text-[var(--text-secondary)] hover:border-[var(--text-tertiary)] hover:text-[var(--text-primary)]'
            }`}
          >
            #{cat.name}
          </button>
        );
      })}
    </div>
  );
}
