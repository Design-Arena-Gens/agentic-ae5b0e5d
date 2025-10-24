"use client";

import type { ChangeEvent } from 'react';
import { CATEGORIES } from '@lib/categories';

interface CategorySelectorProps {
  value: string;
  onChange: (value: string) => void;
}

export function CategorySelector({ value, onChange }: CategorySelectorProps) {
  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    onChange(event.target.value);
  };

  return (
    <div style={{ display: 'grid', gap: '12px' }}>
      <label htmlFor="category" style={{ fontWeight: 600, color: '#bfdbfe' }}>
        Category
      </label>
      <select
        id="category"
        value={value}
        onChange={handleChange}
        style={{
          background: 'rgba(15, 23, 42, 0.7)',
          color: '#e2e8f0',
          padding: '12px 14px',
          borderRadius: '12px',
          border: '1px solid rgba(148, 163, 184, 0.35)',
          fontSize: '15px'
        }}
      >
        {CATEGORIES.map((category) => (
          <option key={category.id} value={category.id}>
            {category.label}
          </option>
        ))}
      </select>
      <div
        style={{
          background: 'rgba(30, 41, 59, 0.65)',
          borderRadius: '14px',
          padding: '16px',
          border: '1px dashed rgba(125, 211, 252, 0.25)'
        }}
      >
        {CATEGORIES.filter((category) => category.id === value).map((category) => (
          <div key={category.id} style={{ display: 'grid', gap: '8px' }}>
            <p style={{ margin: 0, color: '#e0f2fe' }}>{category.description}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {category.toneSuggestions.map((tone) => (
                <span key={tone} className="tag">
                  {tone}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
