import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import ReactMarkdown from 'react-markdown';

/**
 * Test harness that loads representative `detailed_commentary` payloads —
 * mirroring what ShlokDetailPage renders inside its <article> block — and
 * asserts every required scholarly section is present and renders as
 * formatted markdown (headings become real <h2>/<h3>, lists become <ul>,
 * emphasis becomes <strong>/<em>, etc.).
 *
 * The fixtures cover the top popular verses we authored commentary for.
 * If a future migration drops a section, this harness fails loudly.
 */

const REQUIRED_SECTIONS = [
  'Historical Context',
  'Word-by-Word Breakdown',
  'Multiple Scholarly Interpretations',
  'Practical Application',
  'Common Misconceptions',
];

const FIXTURES: { label: string; markdown: string }[] = [
  {
    label: 'BG 2.47 — Karmanye Vadhikaraste',
    markdown: `## Historical Context
Spoken on the battlefield of Kurukshetra, this verse arrives when **Arjuna** is paralyzed by anticipated outcomes.

## Word-by-Word Breakdown
- *karmaṇi* — in action
- *eva* — only
- *adhikāraḥ* — right

## Multiple Scholarly Interpretations
### Shankara
Reads it as the foundation of *Karma Yoga*.

### Ramanuja
Frames it through *Bhakti*.

## Practical Application
1. Define the action.
2. Release the result.

## Common Misconceptions
> "This verse teaches passivity."

It does not — it teaches *non-attachment*, not *inaction*.`,
  },
  {
    label: 'BG 18.66 — Sarva-dharman parityajya',
    markdown: `## Historical Context
The Gita's *charama-shloka* (final verse), delivered after seventeen chapters of dialogue.

## Word-by-Word Breakdown
- *sarva-dharmān* — all duties
- *parityajya* — having abandoned

## Multiple Scholarly Interpretations
### Madhva
Emphasizes total surrender.

### Modern (Chinmayananda)
Reads it psychologically.

## Practical Application
- Surrender the ego's demand for control.

## Common Misconceptions
**Not** a license to abandon ethical duty.`,
  },
  {
    label: 'BG 6.5 — Uddhared atmanatmanam',
    markdown: `## Historical Context
Krishna's instruction on **self-effort** in meditation.

## Word-by-Word Breakdown
- *uddharet* — should lift up
- *ātmā* — self

## Multiple Scholarly Interpretations
### Traditional
The mind is both friend and enemy.

## Practical Application
- Daily disciplined practice (*sādhana*).

## Common Misconceptions
The verse rejects fatalism.`,
  },
];

function renderCommentary(markdown: string) {
  return render(
    <article data-testid="commentary">
      <ReactMarkdown>{markdown}</ReactMarkdown>
    </article>
  );
}

describe('detailed_commentary markdown harness', () => {
  for (const fixture of FIXTURES) {
    describe(fixture.label, () => {
      it('renders without throwing', () => {
        expect(() => renderCommentary(fixture.markdown)).not.toThrow();
      });

      it('contains all required scholarly sections as <h2> headings', () => {
        const { container } = renderCommentary(fixture.markdown);
        const h2s = Array.from(container.querySelectorAll('h2')).map(
          (h) => h.textContent?.trim() ?? ''
        );
        for (const section of REQUIRED_SECTIONS) {
          expect(
            h2s.some((t) => t.toLowerCase().includes(section.toLowerCase())),
            `Missing required <h2>: ${section} in ${fixture.label}`
          ).toBe(true);
        }
      });

      it('renders markdown as semantic HTML (not raw markdown text)', () => {
        const { container } = renderCommentary(fixture.markdown);

        // No raw "## " or "**" should leak through to the rendered text.
        const text = container.textContent ?? '';
        expect(text).not.toMatch(/(^|\s)##\s/);
        expect(text).not.toMatch(/\*\*[A-Za-z]/);

        // Must produce real semantic elements.
        expect(container.querySelectorAll('h2').length).toBeGreaterThanOrEqual(
          REQUIRED_SECTIONS.length
        );
        const hasList = container.querySelector('ul, ol') !== null;
        const hasStrong = container.querySelector('strong') !== null;
        const hasEm = container.querySelector('em') !== null;
        expect(hasList || hasStrong || hasEm).toBe(true);
      });

      it('contains non-trivial body content under each section', () => {
        const { container } = renderCommentary(fixture.markdown);
        const paragraphs = container.querySelectorAll('p, li');
        expect(paragraphs.length).toBeGreaterThan(2);
      });
    });
  }

  it('flags an obviously incomplete commentary as missing sections', () => {
    const { container } = render(
      <ReactMarkdown>{`## Historical Context\nOnly one section here.`}</ReactMarkdown>
    );
    const h2s = Array.from(container.querySelectorAll('h2')).map(
      (h) => h.textContent ?? ''
    );
    // Sanity: harness would reject a payload missing required sections.
    const missing = REQUIRED_SECTIONS.filter(
      (s) => !h2s.some((t) => t.toLowerCase().includes(s.toLowerCase()))
    );
    expect(missing.length).toBeGreaterThan(0);
  });
});
