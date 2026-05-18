import { NextRequest, NextResponse } from 'next/server';
import { generateSOP } from '@/lib/gemini/generate';

/**
 * Exponential backoff retry — only for transient errors (429/503).
 * 3 attempts with 3s → 6s → 12s delays.
 * Total max wait: ~21 seconds before giving up and returning 429 to the client.
 */
async function withRetry<T>(
  fn: () => Promise<T>,
  maxAttempts = 3,
  baseDelayMs = 3000
): Promise<T> {
  let lastError: unknown;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (err: unknown) {
      lastError = err;

      const msg = err instanceof Error ? err.message : String(err);
      const isRateLimit = msg.includes('429') || msg.includes('Too Many Requests') || msg.includes('RESOURCE_EXHAUSTED');
      const isOverloaded = msg.includes('503') || msg.includes('overloaded');

      if ((!isRateLimit && !isOverloaded) || attempt === maxAttempts) break;

      const delay = baseDelayMs * Math.pow(2, attempt - 1); // 3s, 6s, 12s
      console.log(`[Gemini] Attempt ${attempt}/${maxAttempts} failed (${isRateLimit ? '429' : '503'}). Retrying in ${delay}ms...`);
      await new Promise(res => setTimeout(res, delay));
    }
  }

  throw lastError;
}

function isRateLimitError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err);
  return msg.includes('429') || msg.includes('Too Many Requests') || msg.includes('RESOURCE_EXHAUSTED');
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { description, industry } = body;

    // Input validation
    if (!description || typeof description !== 'string' || description.trim().length < 10) {
      return NextResponse.json(
        { error: 'Please provide a detailed process description (at least 10 characters).' },
        { status: 400 }
      );
    }

    if (description.length > 2000) {
      return NextResponse.json(
        { error: 'Description is too long. Please keep it under 2000 characters.' },
        { status: 400 }
      );
    }

    const sopContent = await withRetry(() => generateSOP(description.trim(), industry || undefined));

    return NextResponse.json({ sop: sopContent }, { status: 200 });

  } catch (error) {
    console.error('[SOP Generation Error]', error);

    const msg = error instanceof Error ? error.message : String(error);

    // Rate limit — tell client to wait 60s and retry
    if (isRateLimitError(error)) {
      return NextResponse.json(
        {
          error: 'The AI is currently rate-limited. Please wait 60 seconds and try again.',
          retryAfter: 60,
        },
        { status: 429 }
      );
    }

    // JSON parse failure
    if (msg.includes('valid JSON') || msg.includes('parse')) {
      return NextResponse.json(
        { error: 'The AI returned an unexpected response. Please try again.' },
        { status: 500 }
      );
    }

    // Model not found / misconfigured
    if (msg.includes('404') || msg.includes('not found') || msg.includes('model')) {
      return NextResponse.json(
        { error: 'AI model configuration error. Please contact support.' },
        { status: 500 }
      );
    }

    // Generic fallback
    return NextResponse.json(
      { error: 'Failed to generate SOP. Please try again in a moment.' },
      { status: 500 }
    );
  }
}
