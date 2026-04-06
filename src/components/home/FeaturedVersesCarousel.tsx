import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { BookOpen, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { supabase } from '@/integrations/supabase/client';
import type { Shlok } from '@/types';

async function getFeaturedVerses(): Promise<Shlok[]> {
  const { data, error } = await supabase
    .from('shloks')
    .select('*, chapters(*)')
    .not('modern_story', 'is', null)
    .not('life_application', 'is', null)
    .limit(5);
  if (error) throw error;
  return (data as any[]).map(item => ({
    ...item,
    chapter: item.chapters,
  })) as Shlok[];
}

export function FeaturedVersesCarousel() {
  const { data: verses, isLoading } = useQuery({
    queryKey: ['featured-verses'],
    queryFn: getFeaturedVerses,
  });

  if (isLoading || !verses?.length) return null;

  return (
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">Curated Wisdom</p>
            <h2 className="text-2xl md:text-3xl font-extrabold mb-1">Featured Verses</h2>
            <p className="text-xs text-muted-foreground">
              Profound teachings with life-changing applications
            </p>
          </div>
          <Link to="/chapters" className="hidden sm:block">
            <Button variant="outline" size="sm" className="gap-1.5 font-bold text-xs">
              View All
              <ArrowRight className="h-3 w-3" />
            </Button>
          </Link>
        </div>

        <Carousel opts={{ align: 'start', loop: true }} className="w-full">
          <CarouselContent className="-ml-3">
            {verses.map((verse) => (
              <CarouselItem key={verse.id} className="pl-3 md:basis-1/2 lg:basis-1/3">
                <Link to={`/chapters/${verse.chapter?.chapter_number}/verse/${verse.verse_number}`}>
                  <div className="group h-full rounded-xl border border-border/60 bg-card p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md cursor-pointer">
                    {/* Chapter badge */}
                    <div className="flex items-center gap-1.5 mb-3">
                      <div className="p-1 rounded bg-primary/8">
                        <BookOpen className="h-3 w-3 text-primary" />
                      </div>
                      <span className="text-xs font-semibold text-primary">
                        Ch. {verse.chapter?.chapter_number}, V. {verse.verse_number}
                      </span>
                    </div>

                    {/* Sanskrit */}
                    <p className="text-xs text-muted-foreground sanskrit mb-3 line-clamp-2 leading-relaxed">
                      {verse.sanskrit_text}
                    </p>

                    {/* English */}
                    <p className="text-foreground text-sm leading-relaxed mb-3 line-clamp-3 font-medium">
                      {verse.english_meaning}
                    </p>

                    {/* Life application */}
                    {verse.life_application && (
                      <div className="pt-3 border-t border-border/40 mb-3">
                        <div className="flex items-start gap-1.5">
                          <Sparkles className="h-3 w-3 text-primary mt-0.5 shrink-0" />
                          <p className="text-[11px] text-muted-foreground line-clamp-2 leading-relaxed">
                            {verse.life_application}
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="flex items-center text-primary text-xs font-semibold group-hover:gap-1.5 transition-all">
                      <span>Read Full Verse</span>
                      <ArrowRight className="h-3.5 w-3.5 ml-1 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </div>
                </Link>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex -left-3" />
          <CarouselNext className="hidden md:flex -right-3" />
        </Carousel>

        <Link to="/chapters" className="sm:hidden mt-5 block">
          <Button variant="outline" size="sm" className="w-full gap-1.5 font-bold text-xs">
            View All Verses
            <ArrowRight className="h-3 w-3" />
          </Button>
        </Link>
      </div>
    </section>
  );
}
