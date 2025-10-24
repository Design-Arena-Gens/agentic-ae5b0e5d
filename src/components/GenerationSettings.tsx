"use client";

import type { ChangeEvent } from 'react';

interface GenerationSettingsProps {
  title: string;
  tone: string;
  targetAudience: string;
  chapters: number;
  onChange: (field: string, value: string | number) => void;
}

const inputStyles: React.CSSProperties = {
  background: 'rgba(15, 23, 42, 0.7)',
  color: '#e2e8f0',
  padding: '12px 14px',
  borderRadius: '12px',
  border: '1px solid rgba(148, 163, 184, 0.35)',
  fontSize: '15px',
  width: '100%'
};

export function GenerationSettings({
  title,
  tone,
  targetAudience,
  chapters,
  onChange
}: GenerationSettingsProps) {
  const handleTextChange = (field: string) => (event: ChangeEvent<HTMLInputElement>) => {
    onChange(field, event.target.value);
  };

  const handleChapterChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange('chapters', Number(event.target.value));
  };

  return (
    <div style={{ display: 'grid', gap: '18px' }}>
      <div style={{ display: 'grid', gap: '8px' }}>
        <label htmlFor="title" style={{ fontWeight: 600, color: '#bfdbfe' }}>
          Working Title
        </label>
        <input
          id="title"
          value={title}
          onChange={handleTextChange('title')}
          placeholder="Designing Calm Momentum Systems"
          style={inputStyles}
        />
      </div>

      <div style={{ display: 'grid', gap: '8px' }}>
        <label htmlFor="tone" style={{ fontWeight: 600, color: '#bfdbfe' }}>
          Voice & Tone
        </label>
        <input
          id="tone"
          value={tone}
          onChange={handleTextChange('tone')}
          placeholder="compassionate strategist"
          style={inputStyles}
        />
      </div>

      <div style={{ display: 'grid', gap: '8px' }}>
        <label htmlFor="audience" style={{ fontWeight: 600, color: '#bfdbfe' }}>
          Target Audience
        </label>
        <input
          id="audience"
          value={targetAudience}
          onChange={handleTextChange('targetAudience')}
          placeholder="remote-first team leads"
          style={inputStyles}
        />
      </div>

      <div style={{ display: 'grid', gap: '8px' }}>
        <label htmlFor="chapters" style={{ fontWeight: 600, color: '#bfdbfe' }}>
          Chapters
        </label>
        <input
          id="chapters"
          type="range"
          min={3}
          max={7}
          value={chapters}
          onChange={handleChapterChange}
        />
        <span style={{ color: '#e2e8f0', fontSize: '13px' }}>{chapters} chapter framework</span>
      </div>
    </div>
  );
}
