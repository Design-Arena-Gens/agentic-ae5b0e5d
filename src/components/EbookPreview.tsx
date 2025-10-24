"use client";

import type { Ebook } from '@/types/ebook';

interface EbookPreviewProps {
  ebook: Ebook | null;
  loading: boolean;
}

export function EbookPreview({ ebook, loading }: EbookPreviewProps) {
  if (loading) {
    return (
      <div className="glass-panel fade-in" style={{ display: 'grid', gap: '16px' }}>
        <div className="tag">Synthesising chapters...</div>
        <div style={{ color: '#e2e8f0', fontSize: '15px' }}>
          The agent is stitching together narrative arcs, implementation prompts, and launch assets.
        </div>
        <div
          style={{
            height: '180px',
            borderRadius: '16px',
            background: 'linear-gradient(120deg, rgba(59,130,246,0.2), rgba(129,140,248,0.12))',
            animation: 'pulse 1.4s ease-in-out infinite'
          }}
        />
      </div>
    );
  }

  if (!ebook) {
    return (
      <div className="glass-panel fade-in" style={{ textAlign: 'center' }}>
        <h3 style={{ color: '#cbd5f5', marginTop: 0 }}>Preview your digital product</h3>
        <p style={{ color: '#94a3b8' }}>
          Configure a category, title, and tone to preview a complete ebook outline, chapter summaries, and launch
          assets ready for release.
        </p>
      </div>
    );
  }

  return (
    <div className="glass-panel fade-in" style={{ display: 'grid', gap: '24px' }}>
      <div>
        <h2 style={{ margin: '0 0 8px', color: '#f1f5f9' }}>{ebook.metadata.title}</h2>
        <p style={{ margin: 0, color: '#cbd5f5' }}>{ebook.metadata.subtitle}</p>
        <p style={{ margin: '12px 0 0', color: '#94a3b8', fontSize: '14px' }}>
          {ebook.metadata.heroHook}
        </p>
      </div>

      <section>
        <h3 style={{ margin: '0 0 12px', color: '#bfdbfe' }}>Chapters</h3>
        <div style={{ display: 'grid', gap: '16px' }}>
          {ebook.chapters.map((chapter, index) => (
            <div
              key={chapter.title}
              style={{
                background: 'rgba(30, 41, 59, 0.65)',
                borderRadius: '16px',
                padding: '16px',
                border: '1px solid rgba(148, 163, 184, 0.2)'
              }}
            >
              <span className="tag" style={{ marginBottom: '8px' }}>
                Chapter {index + 1}
              </span>
              <h4 style={{ margin: '8px 0', color: '#e0f2fe' }}>{chapter.title}</h4>
              <p style={{ margin: '4px 0 12px', color: '#94a3b8', fontSize: '14px' }}>{chapter.summary}</p>
              <ul style={{ margin: 0, paddingLeft: '18px', color: '#cbd5f5', fontSize: '13px' }}>
                {chapter.keyTakeaways.map((takeaway) => (
                  <li key={takeaway}>{takeaway}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h3 style={{ margin: '0 0 12px', color: '#bfdbfe' }}>Launch Assets</h3>
        <div style={{ display: 'grid', gap: '12px' }}>
          {ebook.assets.map((asset) => (
            <div
              key={asset.label}
              style={{
                background: 'rgba(30, 41, 59, 0.65)',
                borderRadius: '14px',
                padding: '16px',
                border: '1px solid rgba(148, 163, 184, 0.2)'
              }}
            >
              <strong style={{ color: '#e0f2fe', fontSize: '14px' }}>{asset.label}</strong>
              <p style={{ color: '#94a3b8', fontSize: '13px', whiteSpace: 'pre-line' }}>{asset.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h3 style={{ margin: '0 0 12px', color: '#bfdbfe' }}>Launch Checklist</h3>
        <ul style={{ margin: 0, paddingLeft: '18px', color: '#cbd5f5', fontSize: '13px' }}>
          {ebook.launchChecklist.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
