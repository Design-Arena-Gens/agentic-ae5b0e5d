"use client";

export interface AgentStep {
  label: string;
  description: string;
  status: 'pending' | 'active' | 'complete';
}

interface AgentTimelineProps {
  steps: AgentStep[];
}

export function AgentTimeline({ steps }: AgentTimelineProps) {
  return (
    <div className="glass-panel fade-in" style={{ padding: '24px' }}>
      <h2 style={{ margin: '0 0 16px', fontSize: '18px', color: '#e0f2fe' }}>Agent Workflow</h2>
      <div style={{ display: 'grid', gap: '12px' }}>
        {steps.map((step, index) => (
          <div
            key={step.label}
            style={{
              display: 'flex',
              gap: '12px',
              alignItems: 'center',
              padding: '12px 16px',
              borderRadius: '16px',
              border: '1px solid rgba(148, 163, 184, 0.25)',
              background:
                step.status === 'complete'
                  ? 'rgba(34, 197, 94, 0.12)'
                  : step.status === 'active'
                    ? 'rgba(59, 130, 246, 0.18)'
                    : 'rgba(15, 23, 42, 0.6)'
            }}
          >
            <span
              style={{
                display: 'inline-flex',
                width: 28,
                height: 28,
                borderRadius: '50%',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
                background:
                  step.status === 'complete'
                    ? 'linear-gradient(120deg, #4ade80, #22c55e)'
                    : step.status === 'active'
                      ? 'linear-gradient(120deg, #60a5fa, #818cf8)'
                      : 'rgba(30, 41, 59, 0.8)'
              }}
            >
              {index + 1}
            </span>
            <div>
              <div style={{ fontWeight: 600, color: '#e2e8f0', fontSize: '15px' }}>{step.label}</div>
              <div style={{ color: '#cbd5f5', fontSize: '13px', lineHeight: 1.4 }}>{step.description}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
