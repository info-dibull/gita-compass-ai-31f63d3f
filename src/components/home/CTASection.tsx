import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { MessageCircle, ArrowRight, Sparkles, BookOpen, CheckCircle2 } from 'lucide-react';
import { useRef, useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

const benefits = [
  'Free forever — no sign-up required',
  '700+ verses with modern interpretations',
  'Available in 10+ Indian languages',
  'Personalized AI guidance',
];

export function CTASection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setIsVisible(true); observer.disconnect(); }
    }, { threshold: 0.2 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-12 sm:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className={cn(
          "relative overflow-hidden rounded-2xl transition-all duration-700",
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        )}>
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary via-amber-500 to-orange-500" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.12),transparent_40%)]" />
          
          <div className="relative px-6 py-12 md:px-12 md:py-14 text-white">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              {/* Left */}
              <div className="text-center lg:text-left">
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/12 text-xs font-bold mb-5 border border-white/15">
                  <Sparkles className="h-3 w-3" />
                  Talk to Krishna
                </div>
                
                <h2 className="text-2xl md:text-4xl font-extrabold mb-4 leading-tight">
                  Your Personal Guide Awaits
                </h2>
                
                <p className="text-sm md:text-base opacity-90 mb-6 leading-relaxed max-w-md mx-auto lg:mx-0">
                  Have a conversation with Krishna AI — get personalized wisdom for your unique struggles.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-0 max-w-md mx-auto lg:mx-0">
                  {benefits.map(b => (
                    <div key={b} className="flex items-center gap-1.5 text-xs font-medium">
                      <CheckCircle2 className="h-3.5 w-3.5 text-white/70 shrink-0" />
                      <span className="opacity-90">{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right */}
              <div className="flex flex-col items-center lg:items-end gap-3">
                <Link to="/chat">
                  <Button size="lg" className="gap-2 text-sm px-8 h-12 bg-white text-primary hover:bg-white/90 font-bold shadow-lg transition-all duration-200 hover:scale-[1.02]">
                    <MessageCircle className="h-4 w-4" />
                    Start Conversation
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link to="/chapters">
                  <Button size="lg" variant="outline" className="gap-2 text-sm px-8 h-12 bg-transparent border border-white/25 text-white hover:bg-white/10 font-bold">
                    <BookOpen className="h-4 w-4" />
                    Browse Chapters
                  </Button>
                </Link>
                <p className="text-white/50 text-[10px] mt-1 font-medium">No account needed • 100% free</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
