import { useRef, useState, useEffect } from 'react';
import { Search, BookOpen, Lightbulb, ArrowRight, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const steps = [
  {
    icon: Search,
    title: 'Describe Your Struggle',
    description: 'Share what\'s troubling you — career stress, relationships, or life decisions.',
    details: ['Type in your own words', 'Use any language', 'Be as specific as you like'],
  },
  {
    icon: BookOpen,
    title: 'Get Matched Wisdom',
    description: 'Our AI matches your challenge to relevant verses with practical interpretations.',
    details: ['700+ verses analyzed', 'Context-aware matching', 'Multiple perspectives'],
  },
  {
    icon: Lightbulb,
    title: 'Apply to Your Life',
    description: 'Receive actionable guidance with modern stories that make wisdom relatable.',
    details: ['Practical action steps', 'Modern life stories', 'Save for later'],
  },
];

export function HowItWorks() {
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
    <section ref={sectionRef} className="py-12 sm:py-16 bg-muted/40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-10 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">Simple Process</p>
          <h2 className="text-2xl md:text-4xl font-extrabold mb-2">
            How It <span className="text-gradient">Works</span>
          </h2>
          <p className="text-sm text-muted-foreground max-w-lg mx-auto">
            Transform ancient wisdom into practical guidance in three steps
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Connection line */}
          <div className="hidden md:block relative mb-0">
            <div className="absolute top-[52px] left-[16%] right-[16%] h-px bg-border" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className={cn(
                  "relative transition-all duration-700",
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                )}
                style={{ transitionDelay: `${index * 120}ms` }}
              >
                <div className="rounded-xl border border-border/60 bg-card p-5 text-center group hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
                  {/* Step number */}
                  <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center mx-auto mb-4 shadow-sm">
                    {index + 1}
                  </div>
                  
                  <div className="w-11 h-11 rounded-lg bg-primary/8 text-primary flex items-center justify-center mx-auto mb-4">
                    <step.icon className="h-5 w-5" />
                  </div>
                  
                  <h3 className="text-sm font-bold mb-1.5">{step.title}</h3>
                  <p className="text-muted-foreground text-xs leading-relaxed mb-4">{step.description}</p>

                  <div className="space-y-1.5">
                    {step.details.map(detail => (
                      <div key={detail} className="flex items-center gap-1.5 text-[11px] text-muted-foreground justify-center">
                        <CheckCircle2 className="h-3 w-3 text-primary shrink-0" />
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>

                  {index < steps.length - 1 && (
                    <div className="md:hidden flex justify-center mt-4">
                      <ArrowRight className="h-4 w-4 text-muted-foreground/40" />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className={cn(
            "text-center mt-8 transition-all duration-700 delay-300",
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          )}>
            <Link to="/chat">
              <Button size="default" className="gap-2 bg-gradient-to-r from-primary to-amber-500 hover:opacity-90 border-0 shadow-sm font-bold text-sm">
                Try It Now — It's Free
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
