"use client";

interface DownloadPanelProps {
  disabled: boolean;
  onDownload: () => void;
  fileName?: string;
}

export function DownloadPanel({ disabled, onDownload, fileName }: DownloadPanelProps) {
  return (
    <div className="glass-panel fade-in" style={{ display: 'grid', gap: '16px' }}>
      <div>
        <h3 style={{ margin: '0 0 6px', color: '#f1f5f9' }}>Digital Product Package</h3>
        <p style={{ margin: 0, color: '#94a3b8', fontSize: '14px' }}>
          Export the fully formatted PDF to deliver immediately or package into your storefront.
        </p>
      </div>
      <div
        style={{
          background: 'rgba(30, 41, 59, 0.65)',
          borderRadius: '14px',
          padding: '16px',
          border: '1px dashed rgba(59, 130, 246, 0.35)'
        }}
      >
        <p style={{ margin: 0, color: '#cbd5f5', fontSize: '13px' }}>
          {fileName ? `Ready: ${fileName}` : 'Generate an ebook to unlock download.'}
        </p>
      </div>
      <div>
        <button className="btn-primary" onClick={onDownload} disabled={disabled}>
          Download PDF
        </button>
      </div>
    </div>
  );
}
