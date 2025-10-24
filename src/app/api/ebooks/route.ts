import { NextResponse } from 'next/server';
import { generateEbook } from '@lib/ebook-generator';
import { CATEGORIES, getCategory } from '@lib/categories';
import { createPdfBuffer } from '@lib/pdf';
import type { GenerationRequest, GenerationResponse } from '@/types/ebook';

const MIN_CHAPTERS = 3;
const MAX_CHAPTERS = 7;

function validateRequest(payload: Partial<GenerationRequest>): payload is GenerationRequest {
  if (!payload) return false;
  if (!payload.title || !payload.category || !payload.tone || !payload.targetAudience) {
    return false;
  }

  if (typeof payload.chapters !== 'number') return false;
  if (payload.chapters < MIN_CHAPTERS || payload.chapters > MAX_CHAPTERS) return false;
  if (!getCategory(payload.category)) return false;
  return true;
}

export async function GET() {
  return NextResponse.json({ categories: CATEGORIES });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<GenerationRequest>;

    if (!validateRequest(body)) {
      return NextResponse.json(
        {
          error: 'Invalid payload. Ensure title, category, tone, targetAudience, and chapters are provided.'
        },
        { status: 400 }
      );
    }

    const ebook = generateEbook(body);
    const buffer = await createPdfBuffer(ebook);
    const base64 = buffer.toString('base64');
    const fileName = `${ebook.metadata.title.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}-ebook.pdf`;

    const response: GenerationResponse = {
      ebook,
      pdfBase64: base64,
      fileName
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('ebook generation failed', error);
    return NextResponse.json({ error: 'Failed to generate ebook.' }, { status: 500 });
  }
}
