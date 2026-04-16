import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

const chapters = [
  { num: 1, name: 'Arjuna Vishada Yoga', verses: 47, theme: 'Distress' },
  { num: 2, name: 'Sankhya Yoga', verses: 72, theme: 'Knowledge' },
  { num: 3, name: 'Karma Yoga', verses: 43, theme: 'Action' },
  { num: 4, name: 'Jnana Karma Sanyasa Yoga', verses: 42, theme: 'Wisdom' },
  { num: 5, name: 'Karma Sanyasa Yoga', verses: 29, theme: 'Renunciation' },
  { num: 6, name: 'Dhyana Yoga', verses: 47, theme: 'Meditation' },
  { num: 7, name: 'Jnana Vijnana Yoga', verses: 30, theme: 'Realization' },
  { num: 8, name: 'Aksara Brahma Yoga', verses: 28, theme: 'Imperishable' },
  { num: 9, name: 'Raja Vidya Raja Guhya Yoga', verses: 34, theme: 'Royal Knowledge' },
  { num: 10, name: 'Vibhuti Yoga', verses: 42, theme: 'Divine Glories' },
  { num: 11, name: 'Vishwarupa Darshana Yoga', verses: 55, theme: 'Universal Form' },
  { num: 12, name: 'Bhakti Yoga', verses: 20, theme: 'Devotion' },
  { num: 13, name: 'Kshetra Kshetrajna Vibhaga Yoga', verses: 35, theme: 'Field & Knower' },
  { num: 14, name: 'Gunatraya Vibhaga Yoga', verses: 27, theme: 'Three Gunas' },
  { num: 15, name: 'Purushottama Yoga', verses: 20, theme: 'Supreme Being' },
  { num: 16, name: 'Daivasura Sampad Vibhaga Yoga', verses: 24, theme: 'Divine & Demonic' },
  { num: 17, name: 'Shraddhatraya Vibhaga Yoga', verses: 28, theme: 'Three Faiths' },
  { num: 18, name: 'Moksha Sanyasa Yoga', verses: 78, theme: 'Liberation' },
];

export function ChaptersGrid() {
  return (
    <section className="py-12 sm:py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
            Explore 18 Chapters
          </h2>
          <p className="text-sm text-muted-foreground mt-2">
            Each chapter reveals a unique path of wisdom
          </p>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 sm:gap-3">
          {chapters.map((ch) => (
            <Tooltip key={ch.num}>
              <TooltipTrigger asChild>
                <Link
                  to={`/chapters/${ch.num}`}
                  className="group relative rounded-lg border border-border/50 bg-card/60 hover:bg-card hover:border-primary/30 transition-all duration-200 p-2.5 sm:p-3 text-center hover:shadow-md hover:shadow-primary/5"
                >
                  <div className="text-lg sm:text-xl font-bold text-primary/80 group-hover:text-primary transition-colors">
                    {ch.num}
                  </div>
                  <div className="text-[10px] sm:text-xs text-muted-foreground mt-0.5 leading-tight truncate">
                    {ch.theme}
                  </div>
                  <div className="text-[9px] sm:text-[10px] text-muted-foreground/60 mt-0.5">
                    {ch.verses} verses
                  </div>
                </Link>
              </TooltipTrigger>
              <TooltipContent side="top" className="max-w-[200px] text-center">
                <p className="font-medium text-xs">Ch {ch.num}: {ch.name}</p>
              </TooltipContent>
            </Tooltip>
          ))}
        </div>

        <div className="text-center mt-6">
          <Link
            to="/chapters"
            className="inline-flex items-center gap-1.5 text-sm text-primary hover:text-primary/80 transition-colors font-medium"
          >
            <BookOpen className="h-4 w-4" />
            View All Chapters
          </Link>
        </div>
      </div>
    </section>
  );
}

export default ChaptersGrid;
