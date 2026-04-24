import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface RelatedVersesCarouselProps {
  currentChapter: number;
  currentVerse: number;
  problemIds?: string[];
  max?: number;
}

interface RelatedVerse {
  chapter: number;
  verse: number;
  meaning: string;
  application: string | null;
}

/**
 * Inline "Continue Your Journey" carousel of related verses.
 *
 * Source of relations: AI Suggestion logic via shared problem tags
 * (the same dataset that powers `RelatedContentLinks`).
 *
 * Safety guarantees against broken links:
 *  - `inner` joins on `shloks` + `chapters` ensure the row exists before
 *    rendering the link.
 *  - Filters out the current verse and de-duplicates chapter/verse pairs.
 *  - Skips entries with missing chapter/verse numbers.
 *  - Returns null when nothing valid is available — never renders an
 *    empty/broken UI block.
 */
export function RelatedVersesCarousel({
  currentChapter,
  currentVerse,
  problemIds = [],
  max = 6,
}: RelatedVersesCarouselProps) {
  const { data: related } = useQuery<RelatedVerse[]>({
    queryKey: ['related-verses-carousel', currentChapter, currentVerse, problemIds],
    queryFn: async () => {
      if (problemIds.length === 0) return [];
      const { data, error } = await supabase
        .from('shlok_problems')
        .select(
          'shlok_id, shloks!inner(verse_number, english_meaning, life_application, chapters!inner(chapter_number))'
        )
        .in('problem_id', problemIds)
        .limit(30);

      if (error) return [];

      const seen = new Set<string>();
      const cleaned: RelatedVerse[] = [];

      for (const item of (data || []) as any[]) {
        const ch = item?.shloks?.chapters?.chapter_number;
        const v = item?.shloks?.verse_number;
        const meaning = item?.shloks?.english_meaning;

        // Strict validation — never render a link that could 404.
        if (typeof ch !== 'number' || typeof v !== 'number' || !meaning) continue;
        if (ch === currentChapter && v === currentVerse) continue;

        const key = `${ch}-${v}`;
        if (seen.has(key)) continue;
        seen.add(key);

        cleaned.push({
          chapter: ch,
          verse: v,
          meaning: String(meaning).slice(0, 140),
          application: item?.shloks?.life_application
            ? String(item.shloks.life_application).slice(0, 90)
            : null,
        });

        if (cleaned.length >= max) break;
      }

      return cleaned;
    },
    enabled: problemIds.length > 0,
    staleTime: 10 * 60 * 1000,
  });

  if (!related || related.length === 0) return null;

  return (
    <section
      aria-label="Related verses"
      className="my-10"
      data-testid="related-verses-carousel"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-primary to-amber-500 text-white shadow">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <h3 className="font-bold text-lg leading-tight">Continue Your Journey</h3>
            <p className="text-xs text-muted-foreground">
              AI-suggested verses on related themes
            </p>
          </div>
        </div>
        <Badge variant="outline" className="hidden sm:inline-flex">
          {related.length} verses
        </Badge>
      </div>

      <div
        className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory scroll-smooth -mx-4 px-4 sm:mx-0 sm:px-0"
        role="list"
      >
        {related.map((v) => (
          <Link
            key={`${v.chapter}-${v.verse}`}
            to={`/chapters/${v.chapter}/verse/${v.verse}`}
            role="listitem"
            className="snap-start shrink-0 w-[260px] sm:w-[280px] group"
            data-testid={`related-verse-link-${v.chapter}-${v.verse}`}
          >
            <Card className="h-full border border-border/60 hover:border-primary/40 hover:shadow-lg transition-all duration-300 overflow-hidden">
              <div className="h-1 bg-gradient-to-r from-primary/40 via-amber-500/40 to-orange-500/40 group-hover:from-primary group-hover:via-amber-500 group-hover:to-orange-500 transition-colors" />
              <CardContent className="p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded-md">
                    BG {v.chapter}.{v.verse}
                  </span>
                  <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
                </div>
                {v.application && (
                  <p className="text-sm font-semibold text-foreground line-clamp-2 leading-snug">
                    {v.application}
                  </p>
                )}
                <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">
                  {v.meaning}
                </p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}
