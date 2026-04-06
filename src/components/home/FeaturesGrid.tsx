import { Link } from 'react-router-dom';
import { useRef, useState, useEffect } from 'react';
import { 
  MessageCircle, 
  BookOpen, 
  Heart, 
  Sparkles, 
  Search,
  Volume2,
  GitCompareArrows,
  ArrowRight,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

const features = [
  {
    icon: MessageCircle,
    title: 'Talk to Krishna',
    description: 'Have a conversation with an AI that understands your struggles and guides you with relevant Gita wisdom.',
    badge: 'HOT',
    badgeColor: 'bg-red-500',
    href: '/chat',
    featured: true,
  },
  {
    icon: Search,
    title: 'Problem-Based Search',
    description: 'Find verses that directly address your life situation.',
    href: '/problems',
  },
  {
    icon: BookOpen,
    title: '18 Chapters Explored',
    description: 'Navigate all chapters with modern interpretations.',
    href: '/chapters',
  },
  {
    icon: Volume2,
    title: 'Listen to Wisdom',
    description: 'Hear verses in Sanskrit for meditation and reflection.',
    badge: 'NEW',
    badgeColor: 'bg-emerald-500',
    href: '/chapters',
  },
  {
    icon: Sparkles,
    title: 'Modern Stories',
    description: 'Every verse comes with a contemporary story showing how wisdom applies today.',
    href: '/chapters/2',
  },
  {
    icon: GitCompareArrows,
    title: 'Compare Verses',
    description: 'Compare 2-3 verses side-by-side to discover shared themes.',
    badge: 'NEW',
    badgeColor: 'bg-blue-500',
    href: '/compare',
  },
  {
    icon: Heart,
    title: 'Save Favorites',
    description: 'Build a personal collection of verses that resonate with you.',
    href: '/auth',
  },
];

export function FeaturesGrid() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setIsVisible(true); observer.disconnect(); }
    }, { threshold: 0.15 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const featured = features[0];
  const rest = features.slice(1);

  return (
    <section ref={sectionRef} className="py-12 sm:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-10 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">Platform Features</p>
          <h2 className="text-2xl md:text-4xl font-extrabold mb-2">
            Everything for your{' '}
            <span className="text-gradient">spiritual journey</span>
          </h2>
          <p className="text-sm text-muted-foreground max-w-lg mx-auto">
            Modern tools to access ancient wisdom. Search, learn, reflect, and grow.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-3 lg:gap-4">
          {/* Featured Card */}
          <Link
            to={featured.href}
            className={cn(
              "md:col-span-2 md:row-span-2 transition-all duration-700",
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            )}
          >
            <div className="group relative h-full rounded-xl border border-border/60 bg-card overflow-hidden transition-all duration-200 hover:border-primary/30 hover:shadow-lg">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/3 via-transparent to-amber-500/3 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative p-6 md:p-8 flex flex-col h-full min-h-[280px]">
                <div className="flex items-start justify-between mb-5">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-primary to-amber-500 text-white shadow-md group-hover:scale-105 transition-transform duration-200">
                    <featured.icon className="h-6 w-6" />
                  </div>
                  <Badge className="bg-red-500 text-white border-0 text-[10px] font-bold uppercase tracking-wide">
                    {featured.badge}
                  </Badge>
                </div>

                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl font-extrabold mb-2 group-hover:text-primary transition-colors">
                    {featured.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-5 max-w-sm">
                    {featured.description}
                  </p>
                </div>

                <div className="flex items-center gap-3 mb-4">
                  <div className="flex -space-x-2">
                    {['R', 'P', 'A', 'S'].map((letter, i) => (
                      <div key={i} className="w-7 h-7 rounded-full bg-gradient-to-br from-primary to-amber-500 text-white text-[10px] font-bold flex items-center justify-center border-2 border-card">
                        {letter}
                      </div>
                    ))}
                  </div>
                  <span className="text-xs text-muted-foreground">10K+ seekers guided</span>
                </div>

                <div className="flex items-center text-primary font-bold text-sm">
                  <span>Start Conversation</span>
                  <ArrowRight className="h-4 w-4 ml-1.5 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </div>
          </Link>

          {/* Rest */}
          {rest.map((feature, index) => (
            <Link
              key={feature.title}
              to={feature.href}
              className={cn(
                "transition-all duration-700",
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              )}
              style={{ transitionDelay: `${(index + 1) * 60}ms` }}
            >
              <div className="group h-full rounded-xl border border-border/60 bg-card p-4 sm:p-5 transition-all duration-200 hover:border-primary/30 hover:shadow-md hover:-translate-y-0.5">
                <div className="flex items-start justify-between mb-3">
                  <div className="p-2 rounded-lg bg-primary/8 text-primary group-hover:scale-105 transition-transform duration-200">
                    <feature.icon className="h-4 w-4" />
                  </div>
                  {feature.badge && (
                    <Badge className={`${feature.badgeColor} text-white border-0 text-[9px] font-bold uppercase tracking-wide`}>
                      {feature.badge}
                    </Badge>
                  )}
                </div>
                
                <h3 className="text-sm font-bold mb-1 group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                  {feature.description}
                </p>
                
                <div className="flex items-center text-primary font-semibold text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Explore</span>
                  <ArrowRight className="h-3 w-3 ml-1 transition-transform group-hover:translate-x-0.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
