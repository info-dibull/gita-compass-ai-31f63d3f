import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getProblems } from '@/lib/api';
import { 
  Brain, Shield, HelpCircle, Crown, Heart, User, Flame, GitBranch,
  LucideIcon, ArrowRight
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

const iconMap: Record<string, LucideIcon> = { Brain, Shield, HelpCircle, Crown, Heart, User, Flame, GitBranch };

export function ProblemCategories() {
  const { data: problems, isLoading } = useQuery({
    queryKey: ['problems'],
    queryFn: getProblems,
  });

  if (isLoading) {
    return (
      <section className="py-12 sm:py-16 bg-muted/40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">Life Challenges</p>
            <h2 className="text-2xl md:text-4xl font-extrabold mb-2">Browse by Life Problem</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="h-44 animate-pulse rounded-xl bg-muted" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 sm:py-16 bg-muted/40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">Life Challenges</p>
          <h2 className="text-2xl md:text-4xl font-extrabold mb-2">
            Browse by <span className="text-gradient">Life Problem</span>
          </h2>
          <p className="text-sm text-muted-foreground max-w-lg mx-auto">
            Find wisdom that directly addresses what you're going through.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {problems?.map((problem, index) => {
            const Icon = iconMap[problem.icon || 'HelpCircle'] || HelpCircle;

            return (
              <Link 
                key={problem.id} 
                to={`/problems/${problem.slug}`}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 40}ms` }}
              >
                <div className="group relative rounded-xl border border-border/60 bg-card p-5 h-full transition-all duration-200 hover:border-primary/30 hover:shadow-md hover:-translate-y-0.5 overflow-hidden">
                  {index === 0 && (
                    <Badge className="absolute top-3 right-3 bg-primary text-primary-foreground border-0 text-[9px] font-bold uppercase tracking-wide">
                      Popular
                    </Badge>
                  )}
                  
                  <div className="w-11 h-11 rounded-lg flex items-center justify-center mb-4 bg-primary/8 text-primary group-hover:scale-105 transition-transform duration-200">
                    <Icon className="h-5 w-5" />
                  </div>
                  
                  <h3 className="font-bold text-base mb-1.5 group-hover:text-primary transition-colors">
                    {problem.name}
                  </h3>
                  <p className="text-muted-foreground text-xs line-clamp-2 mb-4 leading-relaxed">
                    {problem.description_english}
                  </p>
                  
                  <div className="flex items-center text-xs font-semibold text-primary">
                    <span>Find solutions</span>
                    <ArrowRight className="h-3.5 w-3.5 ml-1 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
