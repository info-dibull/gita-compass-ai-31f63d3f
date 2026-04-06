import { useQuery } from '@tanstack/react-query';
import { getDailyVerse } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Sparkles, Calendar, ArrowRight, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ShareButtons } from '@/components/ui/share-buttons';

export function DailyWisdom() {
  const { data: shlok, isLoading } = useQuery({
    queryKey: ['daily-verse', new Date().toISOString().slice(0, 10)],
    queryFn: getDailyVerse,
    staleTime: 60 * 60 * 1000,
  });

  if (isLoading) {
    return (
      <section className="py-12 sm:py-16 bg-muted/40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="h-64 animate-pulse rounded-xl bg-muted" />
          </div>
        </div>
      </section>
    );
  }

  if (!shlok) return null;

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  return (
    <section className="py-12 sm:py-16 bg-muted/40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/8 text-primary text-xs font-semibold mb-3">
            <Sparkles className="h-3 w-3" />
            Verse of the Day
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold mb-1">Today's Wisdom</h2>
          <p className="text-xs text-muted-foreground flex items-center justify-center gap-1.5">
            <Calendar className="h-3 w-3" />{today}
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="rounded-xl border border-border/60 bg-card p-6 md:p-8 shadow-sm">
            {/* Chapter badge */}
            <div className="flex items-center justify-center gap-2 mb-5">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/8 text-primary text-xs font-semibold">
                <BookOpen className="h-3 w-3" />
                Chapter {shlok.chapter?.chapter_number}, Verse {shlok.verse_number}
              </span>
            </div>

            {/* Sanskrit text */}
            <blockquote className="text-lg md:text-xl font-medium text-center mb-6 sanskrit leading-relaxed text-foreground/90">
              "{shlok.sanskrit_text}"
            </blockquote>

            {/* Divider */}
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="h-px w-12 bg-border" />
              <Sparkles className="h-3 w-3 text-muted-foreground/40" />
              <div className="h-px w-12 bg-border" />
            </div>

            {/* English meaning */}
            <p className="text-sm md:text-base text-center text-muted-foreground mb-6 max-w-xl mx-auto leading-relaxed">
              {shlok.english_meaning}
            </p>

            {/* Life application */}
            {shlok.life_application && (
              <div className="bg-muted/60 rounded-lg p-4 mb-6 border border-border/40">
                <div className="flex items-start gap-2.5">
                  <div className="p-1.5 rounded-md bg-primary/8 flex-shrink-0 mt-0.5">
                    <Sparkles className="h-3 w-3 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[10px] text-primary uppercase tracking-wider mb-1">Life Application</h4>
                    <p className="text-foreground text-sm leading-relaxed">{shlok.life_application}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5">
              <Link to={`/chapters/${shlok.chapter?.chapter_number}/verse/${shlok.verse_number}`}>
                <Button size="sm" className="gap-1.5 bg-gradient-to-r from-primary to-amber-500 hover:opacity-90 border-0 shadow-sm text-xs font-bold">
                  Explore This Verse
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
              <ShareButtons
                title={`Bhagavad Gita - Chapter ${shlok.chapter?.chapter_number}, Verse ${shlok.verse_number}`}
                text={shlok.life_application || shlok.english_meaning}
                url={`https://www.bhagavadgitagyan.com/chapters/${shlok.chapter?.chapter_number}/verse/${shlok.verse_number}`}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
