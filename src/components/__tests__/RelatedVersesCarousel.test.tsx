import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

/**
 * Verifies the RelatedVersesCarousel renders mock AI-suggestion data and
 * that EVERY generated `/chapters/:c/verse/:v` link points to a real
 * chapter/verse pair in the canonical Bhagavad Gita catalog (no 404s).
 *
 * Strategy:
 *  1. Mock `@/integrations/supabase/client` so the inner Supabase query
 *     returns a controlled fixture (well-formed rows + intentionally
 *     malformed rows + a duplicate + the current verse itself).
 *  2. Render the component inside a QueryClientProvider + MemoryRouter.
 *  3. Read every rendered <a href> and assert:
 *       - href matches `/chapters/:c/verse/:v`
 *       - chapter is in 1..18
 *       - verse is in 1..VERSE_COUNTS[chapter]
 *       - the current verse is excluded
 *       - duplicates are de-duplicated
 *       - malformed rows never produce a link
 */

// Canonical Bhagavad Gita verse counts per chapter (from `chapters` table).
const VERSE_COUNTS: Record<number, number> = {
  1: 47, 2: 72, 3: 43, 4: 42, 5: 29, 6: 47, 7: 30, 8: 28, 9: 34,
  10: 42, 11: 55, 12: 20, 13: 35, 14: 27, 15: 20, 16: 24, 17: 28, 18: 78,
};

// Mock fixture mimics the shape returned by:
//   from('shlok_problems').select('shlok_id, shloks!inner(verse_number, english_meaning, life_application, chapters!inner(chapter_number))')
const MOCK_ROWS = [
  // Valid suggestions
  {
    shlok_id: 's-1',
    shloks: {
      verse_number: 47,
      english_meaning: 'You have a right to perform your prescribed duties.',
      life_application: 'Focus on action, release the result.',
      chapters: { chapter_number: 2 },
    },
  },
  {
    shlok_id: 's-2',
    shloks: {
      verse_number: 66,
      english_meaning: 'Abandon all varieties of dharma and surrender unto Me.',
      life_application: 'Let go of ego-driven control.',
      chapters: { chapter_number: 18 },
    },
  },
  {
    shlok_id: 's-3',
    shloks: {
      verse_number: 5,
      english_meaning: 'One must elevate oneself by one’s own mind.',
      life_application: 'Be your own ally, not your enemy.',
      chapters: { chapter_number: 6 },
    },
  },
  {
    shlok_id: 's-4',
    shloks: {
      verse_number: 7,
      english_meaning: 'Whenever dharma declines, I manifest Myself.',
      life_application: null,
      chapters: { chapter_number: 4 },
    },
  },
  // Duplicate of s-1 — must be de-duplicated.
  {
    shlok_id: 's-1-dup',
    shloks: {
      verse_number: 47,
      english_meaning: 'Duplicate row that should be filtered out.',
      life_application: null,
      chapters: { chapter_number: 2 },
    },
  },
  // Current verse (BG 12.13) — must be excluded.
  {
    shlok_id: 's-current',
    shloks: {
      verse_number: 13,
      english_meaning: 'One who is non-envious and a kind friend...',
      life_application: 'Cultivate equanimity.',
      chapters: { chapter_number: 12 },
    },
  },
  // Malformed: missing chapter_number.
  {
    shlok_id: 's-bad-1',
    shloks: {
      verse_number: 10,
      english_meaning: 'Missing chapter number.',
      life_application: null,
      chapters: null,
    },
  },
  // Malformed: missing verse_number.
  {
    shlok_id: 's-bad-2',
    shloks: {
      verse_number: null,
      english_meaning: 'Missing verse number.',
      life_application: null,
      chapters: { chapter_number: 9 },
    },
  },
  // Malformed: missing english_meaning.
  {
    shlok_id: 's-bad-3',
    shloks: {
      verse_number: 22,
      english_meaning: null,
      life_application: null,
      chapters: { chapter_number: 9 },
    },
  },
];

vi.mock('@/integrations/supabase/client', () => {
  const builder: any = {
    select: vi.fn(() => builder),
    in: vi.fn(() => builder),
    limit: vi.fn(() => Promise.resolve({ data: MOCK_ROWS, error: null })),
  };
  return {
    supabase: {
      from: vi.fn(() => builder),
    },
  };
});

import { RelatedVersesCarousel } from '@/components/shlok/RelatedVersesCarousel';

function renderCarousel(props?: Partial<React.ComponentProps<typeof RelatedVersesCarousel>>) {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: 0 } },
  });
  return render(
    <QueryClientProvider client={client}>
      <MemoryRouter>
        <RelatedVersesCarousel
          currentChapter={12}
          currentVerse={13}
          problemIds={['p-1', 'p-2']}
          max={6}
          {...props}
        />
      </MemoryRouter>
    </QueryClientProvider>
  );
}

function isValidVerseRoute(href: string): boolean {
  const m = href.match(/^\/chapters\/(\d+)\/verse\/(\d+)$/);
  if (!m) return false;
  const ch = Number(m[1]);
  const v = Number(m[2]);
  if (!VERSE_COUNTS[ch]) return false;
  return v >= 1 && v <= VERSE_COUNTS[ch];
}

describe('RelatedVersesCarousel — link integrity against the Gita catalog', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders the carousel section for valid mock suggestions', async () => {
    renderCarousel();
    const section = await screen.findByTestId('related-verses-carousel');
    expect(section).toBeInTheDocument();
  });

  it('every rendered link points to an existing chapter/verse pair', async () => {
    const { container } = renderCarousel();
    await screen.findByTestId('related-verses-carousel');

    const anchors = Array.from(container.querySelectorAll('a[href^="/chapters/"]'));
    expect(anchors.length).toBeGreaterThan(0);

    for (const a of anchors) {
      const href = a.getAttribute('href') ?? '';
      expect(
        isValidVerseRoute(href),
        `Generated link "${href}" does not map to a real Gita verse (would 404).`
      ).toBe(true);
    }
  });

  it('excludes the current verse from suggestions', async () => {
    const { container } = renderCarousel({ currentChapter: 12, currentVerse: 13 });
    await screen.findByTestId('related-verses-carousel');

    const hrefs = Array.from(container.querySelectorAll('a[href^="/chapters/"]')).map(
      (a) => a.getAttribute('href')
    );
    expect(hrefs).not.toContain('/chapters/12/verse/13');
  });

  it('de-duplicates repeated chapter/verse pairs', async () => {
    const { container } = renderCarousel();
    await screen.findByTestId('related-verses-carousel');

    const hrefs = Array.from(container.querySelectorAll('a[href^="/chapters/"]')).map(
      (a) => a.getAttribute('href') ?? ''
    );
    const unique = new Set(hrefs);
    expect(unique.size).toBe(hrefs.length);
  });

  it('never produces a link for malformed rows', async () => {
    const { container } = renderCarousel();
    await screen.findByTestId('related-verses-carousel');

    const hrefs = Array.from(container.querySelectorAll('a[href^="/chapters/"]')).map(
      (a) => a.getAttribute('href') ?? ''
    );

    // Malformed fixtures attempted: chapter null, verse null, meaning null.
    // None should leak into rendered hrefs.
    expect(hrefs.some((h) => h.includes('/verse/null'))).toBe(false);
    expect(hrefs.some((h) => h === '/chapters/9/verse/22')).toBe(false); // missing meaning
    expect(hrefs.some((h) => h === '/chapters/9/verse/null')).toBe(false);
  });

  it('honors the `max` cap on number of rendered links', async () => {
    const { container } = renderCarousel({ max: 2 });
    await screen.findByTestId('related-verses-carousel');

    const anchors = container.querySelectorAll('a[href^="/chapters/"]');
    expect(anchors.length).toBeLessThanOrEqual(2);
  });

  it('renders nothing when no problemIds are provided (no broken empty UI)', async () => {
    const { container } = renderCarousel({ problemIds: [] });
    // Give react-query a tick; with enabled:false the section should not appear.
    await waitFor(() => {
      expect(container.querySelector('[data-testid="related-verses-carousel"]')).toBeNull();
    });
  });

  it('exposes a stable testid per generated link matching its route', async () => {
    const { container } = renderCarousel();
    await screen.findByTestId('related-verses-carousel');

    const anchors = Array.from(container.querySelectorAll('a[href^="/chapters/"]'));
    for (const a of anchors) {
      const href = a.getAttribute('href') ?? '';
      const m = href.match(/^\/chapters\/(\d+)\/verse\/(\d+)$/)!;
      const testid = a.getAttribute('data-testid');
      expect(testid).toBe(`related-verse-link-${m[1]}-${m[2]}`);
    }
  });
});
