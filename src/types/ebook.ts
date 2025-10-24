export interface EbookChapter {
  title: string;
  summary: string;
  content: string[];
  keyTakeaways: string[];
}

export interface EbookAsset {
  type: 'social-post' | 'email' | 'landing' | 'description';
  label: string;
  body: string;
}

export interface EbookMetadata {
  title: string;
  category: string;
  subtitle: string;
  targetAudience: string;
  tone: string;
  estimatedReadTime: string;
  heroHook: string;
  heroPromise: string;
}

export interface Ebook {
  metadata: EbookMetadata;
  outline: string[];
  chapters: EbookChapter[];
  assets: EbookAsset[];
  launchChecklist: string[];
}

export interface GenerationRequest {
  title: string;
  category: string;
  tone: string;
  targetAudience: string;
  chapters: number;
}

export interface GenerationResponse {
  ebook: Ebook;
  pdfBase64: string;
  fileName: string;
}
