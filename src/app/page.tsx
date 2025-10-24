"use client";

import { useEffect, useMemo, useState } from 'react';
import { CategorySelector } from '@components/CategorySelector';
import { GenerationSettings } from '@components/GenerationSettings';
import { AgentTimeline, type AgentStep } from '@components/AgentTimeline';
import { EbookPreview } from '@components/EbookPreview';
import { DownloadPanel } from '@components/DownloadPanel';
import { CATEGORIES } from '@lib/categories';
import type { Ebook, GenerationResponse } from '@/types/ebook';

type Stage = 'idle' | 'outlining' | 'writing' | 'packaging' | 'complete' | 'error';

const initialSteps: AgentStep[] = [
  {
    label: 'Research & Opportunity Scan',
    description: 'Capturing audience pains, aspiration arcs, and proof points from the knowledge base.',
    status: 'pending'
  },
  {
    label: 'Narrative & Chapter Sprints',
    description: 'Drafting immersive chapters with prompts, experiments, and reflective checkpoints.',
    status: 'pending'
  },
  {
    label: 'Launch Readiness',
    description: 'Producing marketing assets, checklists, and packaging the final digital product.',
    status: 'pending'
  }
];

function updateSteps(stage: Stage): AgentStep[] {
  const clone = initialSteps.map((step) => ({ ...step }));
  if (stage === 'idle') return clone;
  if (stage === 'error') {
    return clone.map((step, index) => ({
      ...step,
      status: index === 0 ? 'active' : 'pending'
    }));
  }

  const stageIndexMap: Record<Stage, number> = {
    idle: -1,
    outlining: 0,
    writing: 1,
    packaging: 2,
    complete: 2,
    error: 0
  };

  const activeIndex = stageIndexMap[stage];
  return clone.map((step, index) => {
    if (index < activeIndex) return { ...step, status: 'complete' as const };
    if (index === activeIndex) {
      return { ...step, status: stage === 'complete' ? ('complete' as const) : ('active' as const) };
    }
    return { ...step, status: 'pending' as const };
  });
}

export default function HomePage() {
  const [category, setCategory] = useState(CATEGORIES[0]?.id ?? 'wellness');
  const [title, setTitle] = useState('Momentum Rituals for Remote Leaders');
  const [tone, setTone] = useState('compassionate strategist');
  const [targetAudience, setTargetAudience] = useState('remote-first team leads');
  const [chapters, setChapters] = useState(5);

  const [stage, setStage] = useState<Stage>('idle');
  const [ebook, setEbook] = useState<Ebook | null>(null);
  const [pdfData, setPdfData] = useState<{ base64: string; name: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setError(null);
  }, [category, title, tone, targetAudience, chapters]);

  const steps = useMemo(() => updateSteps(stage), [stage]);

  const handleGenerate = async () => {
    try {
      setError(null);
      setStage('outlining');
      setPdfData(null);
      setEbook(null);

      await new Promise((resolve) => setTimeout(resolve, 300));
      setStage('writing');

      const response = await fetch('/api/ebooks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          title,
          category,
          tone,
          targetAudience,
          chapters
        })
      });

      if (!response.ok) {
        const payload = await response.json();
        throw new Error(payload.error ?? 'Generation failed');
      }

      const data = (await response.json()) as GenerationResponse;
      setEbook(data.ebook);
      setPdfData({ base64: data.pdfBase64, name: data.fileName });
      setStage('packaging');
      await new Promise((resolve) => setTimeout(resolve, 240));
      setStage('complete');
    } catch (err) {
      console.error(err);
      setStage('error');
      setError(err instanceof Error ? err.message : 'Unknown error');
    }
  };

  const handleChange = (field: string, value: string | number) => {
    switch (field) {
      case 'title':
        setTitle(value as string);
        break;
      case 'tone':
        setTone(value as string);
        break;
      case 'targetAudience':
        setTargetAudience(value as string);
        break;
      case 'chapters':
        setChapters(value as number);
        break;
      default:
        break;
    }
  };

  const handleDownload = () => {
    if (!pdfData) return;
    const byteCharacters = atob(pdfData.base64);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i += 1) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    const blob = new Blob([byteArray], { type: 'application/pdf' });
    const blobUrl = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = pdfData.name ?? 'ebook.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(blobUrl);
  };

  const loading = stage === 'outlining' || stage === 'writing' || stage === 'packaging';

  return (
    <main className="app-container" style={{ display: 'grid', gap: '32px' }}>
      <header className="fade-in" style={{ display: 'grid', gap: '16px' }}>
        <span className="tag">Autonomous Digital Product Studio</span>
        <h1 style={{ margin: 0, fontSize: '40px', lineHeight: 1.1 }}>
          <span className="gradient-text">Agentic Ebook Studio</span> crafts premium digital products in minutes.
        </h1>
        <p style={{ margin: 0, color: '#cbd5f5', fontSize: '16px', maxWidth: '640px' }}>
          Deploy a multi-step creative agent that researches your audience, drafts immersive chapters, and packages
          ready-to-sell assets. Perfect for creators, educators, and founders building intellectual property libraries.
        </p>
      </header>

      <section className="grid-two">
        <div style={{ display: 'grid', gap: '24px' }}>
          <div className="glass-panel" style={{ display: 'grid', gap: '20px' }}>
            <h2 style={{ margin: 0, color: '#f1f5f9' }}>Configuration</h2>
            <CategorySelector value={category} onChange={setCategory} />
            <GenerationSettings
              title={title}
              tone={tone}
              targetAudience={targetAudience}
              chapters={chapters}
              onChange={handleChange}
            />
            <button className="btn-primary" onClick={handleGenerate} disabled={loading}>
              {loading ? 'Generating...' : 'Generate Ebook'}
            </button>
            {error ? (
              <div
                style={{
                  background: 'rgba(239, 68, 68, 0.12)',
                  border: '1px solid rgba(239, 68, 68, 0.35)',
                  borderRadius: '12px',
                  color: '#fecaca',
                  padding: '12px 16px'
                }}
              >
                {error}
              </div>
            ) : null}
          </div>

          <AgentTimeline steps={steps} />
          <DownloadPanel disabled={!pdfData} onDownload={handleDownload} fileName={pdfData?.name} />
        </div>
        <EbookPreview ebook={ebook} loading={loading} />
      </section>
    </main>
  );
}
