import { describe, it, expect, beforeAll } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

/**
 * Automated check that the static Person JSON-LD shipped in `index.html`
 * (the one bots / Google Rich Results Test see in raw HTML before any JS
 * runs) is present and structurally valid.
 *
 * Required fields are based on Google's "Article / Author" guidance and
 * Schema.org Person spec. If any are missing, Rich Results Test would
 * either drop the entity or flag an "Invalid" warning.
 */

const REQUIRED_FIELDS = [
  '@context',
  '@type',
  '@id',
  'name',
  'url',
  'jobTitle',
  'description',
  'worksFor',
  'knowsAbout',
];

let parsed: Record<string, any>;
let scriptCount = 0;

beforeAll(() => {
  const htmlPath = resolve(__dirname, '../../index.html');
  const html = readFileSync(htmlPath, 'utf8');

  // Capture every JSON-LD <script> in the static HTML.
  const matches = [
    ...html.matchAll(
      /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi
    ),
  ];
  scriptCount = matches.length;

  const personScript = matches.find((m) => m[1].includes('"@type": "Person"'));
  expect(
    personScript,
    'Expected a static <script type="application/ld+json"> Person entity in index.html'
  ).toBeDefined();
  parsed = JSON.parse(personScript![1]);
});

describe('about-author Person JSON-LD (server-rendered)', () => {
  it('exists in the raw index.html for crawlers', () => {
    expect(scriptCount).toBeGreaterThan(0);
  });

  it('declares the schema.org Person type', () => {
    expect(parsed['@context']).toBe('https://schema.org');
    expect(parsed['@type']).toBe('Person');
  });

  it('uses a stable @id matching the runtime SEOHead schema', () => {
    expect(parsed['@id']).toBe(
      'https://www.bhagavadgitagyan.com/about-author#person'
    );
  });

  it('contains every Google-required Person field', () => {
    for (const field of REQUIRED_FIELDS) {
      expect(parsed[field], `Missing Person.${field}`).toBeDefined();
    }
  });

  it('points url at the canonical /about-author page', () => {
    expect(parsed.url).toBe('https://www.bhagavadgitagyan.com/about-author');
  });

  it('declares an Organization in worksFor', () => {
    expect(parsed.worksFor?.['@type']).toBe('Organization');
    expect(parsed.worksFor?.name).toBeTruthy();
    expect(parsed.worksFor?.url).toMatch(/^https:\/\//);
  });

  it('lists topical expertise via knowsAbout (E-E-A-T)', () => {
    expect(Array.isArray(parsed.knowsAbout)).toBe(true);
    expect(parsed.knowsAbout.length).toBeGreaterThanOrEqual(3);
    expect(parsed.knowsAbout).toContain('Bhagavad Gita');
  });

  it('provides a non-trivial description for Rich Results', () => {
    expect(typeof parsed.description).toBe('string');
    expect(parsed.description.length).toBeGreaterThan(40);
  });

  it('uses absolute https URLs (Rich Results rejects relative URLs)', () => {
    const urls: string[] = [
      parsed.url,
      parsed.image,
      parsed.worksFor?.url,
      ...(parsed.sameAs ?? []),
    ].filter(Boolean);
    for (const u of urls) {
      expect(u, `Non-absolute URL in JSON-LD: ${u}`).toMatch(/^https:\/\//);
    }
  });

  it('serializes back to valid JSON', () => {
    expect(() => JSON.parse(JSON.stringify(parsed))).not.toThrow();
  });
});
