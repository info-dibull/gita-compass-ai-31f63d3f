import { useState, useEffect, useRef } from 'react';
import { Quote, Star, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';

const testimonials = [
  {
    quote: "When I was paralyzed by a career decision, the Gita's teaching on 'action without attachment to results' gave me clarity. I focused on doing my best work instead of obsessing over outcomes.",
    author: "Rahul M.",
    context: "Software Engineer, Bangalore",
    problem: "Decision Making",
    rating: 5,
  },
  {
    quote: "Dealing with anxiety was exhausting until I discovered 'equanimity in success and failure'. Now I approach challenges with a calmer mind.",
    author: "Priya S.",
    context: "Marketing Manager, Mumbai",
    problem: "Anxiety",
    rating: 5,
  },
  {
    quote: "As a first-time founder, imposter syndrome was real. The Gita reminded me that self-doubt is universal — even Arjuna faced it.",
    author: "Amit K.",
    context: "Startup Founder, Delhi",
    problem: "Self-Doubt",
    rating: 5,
  },
  {
    quote: "After years of anger management issues, understanding 'desire leads to attachment, attachment leads to anger' was revelatory.",
    author: "Sneha R.",
    context: "Healthcare Professional, Chennai",
    problem: "Anger",
    rating: 5,
  },
  {
    quote: "This platform brought the Gita into my daily routine. The AI coach feels like talking to a wise friend who understands modern struggles.",
    author: "Vikram P.",
    context: "Product Designer, Hyderabad",
    problem: "Life Purpose",
    rating: 5,
  },
  {
    quote: "I recommend this to every student. The chapter on meditation helped me handle exam stress and stay focused during my board exams.",
    author: "Meera J.",
    context: "Student, Pune",
    problem: "Focus & Stress",
    rating: 5,
  },
];

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setIsVisible(true);
    }, { threshold: 0.15 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setActiveIndex(prev => (prev + 1) % testimonials.length), 5000);
    return () => clearInterval(timer);
  }, []);

  const getVisibleCards = () => {
    return [0, 1, 2].map(offset => testimonials[(activeIndex + offset) % testimonials.length]);
  };

  const visibleCards = getVisibleCards();

  return (
    <section ref={sectionRef} className="py-12 sm:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-10 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">Real Stories</p>
          <h2 className="text-2xl md:text-4xl font-extrabold mb-2">
            Wisdom in <span className="text-gradient">Action</span>
          </h2>
          <p className="text-sm text-muted-foreground max-w-lg mx-auto">
            Real stories from people who found clarity through ancient teachings
          </p>
        </div>

        {/* Desktop: 3 cards */}
        <div className="hidden lg:grid lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {visibleCards.map((testimonial, i) => (
            <div
              key={`${testimonial.author}-${activeIndex}-${i}`}
              className={cn(
                "rounded-xl border bg-card p-5 transition-all duration-300 animate-fade-in",
                i === 0
                  ? 'border-primary/25 shadow-md'
                  : 'border-border/60 hover:border-primary/20 hover:shadow-sm'
              )}
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-1.5 rounded-md bg-primary/8">
                  <Quote className="h-3.5 w-3.5 text-primary" />
                </div>
                <div className="flex gap-0.5">
                  {Array.from({ length: testimonial.rating }).map((_, j) => (
                    <Star key={j} className="h-3 w-3 fill-amber-400 text-amber-400" />
                  ))}
                </div>
              </div>

              <p className="text-foreground/90 text-sm leading-relaxed mb-5 line-clamp-4 italic">
                "{testimonial.quote}"
              </p>

              <div className="flex items-center gap-2.5 pt-3 border-t border-border/50">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-amber-500 flex items-center justify-center text-white font-bold text-xs">
                  {testimonial.author[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-xs">{testimonial.author}</div>
                  <div className="text-[10px] text-muted-foreground truncate">{testimonial.context}</div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-primary/8 text-primary text-[9px] font-bold uppercase tracking-wide shrink-0">
                  {testimonial.problem}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile: single card */}
        <div className="lg:hidden max-w-md mx-auto">
          <div
            key={activeIndex}
            className="rounded-xl border border-primary/20 bg-card p-5 shadow-sm animate-fade-in"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="p-1.5 rounded-md bg-primary/8">
                <Quote className="h-3.5 w-3.5 text-primary" />
              </div>
              <div className="flex gap-0.5">
                {Array.from({ length: testimonials[activeIndex].rating }).map((_, j) => (
                  <Star key={j} className="h-3 w-3 fill-amber-400 text-amber-400" />
                ))}
              </div>
            </div>

            <p className="text-foreground/90 text-sm leading-relaxed mb-5 italic">
              "{testimonials[activeIndex].quote}"
            </p>

            <div className="flex items-center gap-2.5 pt-3 border-t border-border/50">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-amber-500 flex items-center justify-center text-white font-bold text-xs">
                {testimonials[activeIndex].author[0]}
              </div>
              <div>
                <div className="font-semibold text-xs">{testimonials[activeIndex].author}</div>
                <div className="text-[10px] text-muted-foreground">{testimonials[activeIndex].context}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-1.5 mt-6">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                index === activeIndex ? 'bg-primary w-6' : 'bg-muted-foreground/20 w-1.5 hover:bg-muted-foreground/40'
              )}
            />
          ))}
        </div>

        {/* CTA */}
        <div className={`text-center mt-8 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <Link to="/chat" className="inline-flex items-center gap-1.5 text-primary font-semibold text-sm hover:gap-2.5 transition-all">
            Share your story with Krishna AI
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
