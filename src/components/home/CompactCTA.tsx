import { Link } from 'react-router-dom';
import { MessageCircle, BookOpen, Compass } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function CompactCTA() {
  return (
    <section className="py-10 sm:py-14">
      <div className="container mx-auto px-4">
        <div className="relative rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/5 via-card/80 to-primary/5 p-6 sm:p-10 text-center overflow-hidden">
          {/* Subtle glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-40 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
          
          <h2 className="text-xl sm:text-2xl font-bold text-foreground relative">
            Need Guidance? Ask Krishna
          </h2>
          <p className="text-sm text-muted-foreground mt-2 max-w-md mx-auto relative">
            Get personalized wisdom from the Bhagavad Gita for your life challenges
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-6 relative">
            <Button asChild size="lg" className="gap-2 rounded-xl bg-gradient-to-r from-primary to-amber-500 hover:from-primary/90 hover:to-amber-500/90 shadow-lg shadow-primary/20 w-full sm:w-auto">
              <Link to="/chat">
                <MessageCircle className="h-4 w-4" />
                Talk to Krishna
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="gap-2 rounded-xl border-border/60 w-full sm:w-auto">
              <Link to="/chapters">
                <BookOpen className="h-4 w-4" />
                Read Chapters
              </Link>
            </Button>
            <Button asChild variant="ghost" size="lg" className="gap-2 rounded-xl w-full sm:w-auto">
              <Link to="/problems">
                <Compass className="h-4 w-4" />
                Find Solutions
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CompactCTA;
