import { useState, memo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ArrowRight, MessageCircle, Zap, BookOpen } from 'lucide-react';
import { TrustBadges } from './TrustBadges';
import { getStats } from '@/lib/api';
import { Link } from 'react-router-dom';

export function HeroSection() {
  const [problem, setProblem] = useState('');
  const navigate = useNavigate();

  const { data: stats } = useQuery({
    queryKey: ['stats'],
    queryFn: getStats,
  });

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (problem.trim()) {
      navigate(`/chat?q=${encodeURIComponent(problem.trim())}`);
    }
  }, [problem, navigate]);

  const quickPrompts = [
    { emoji: '😰', text: 'I feel anxious about my future' },
    { emoji: '🤔', text: "I can't make a difficult decision" },
    { emoji: '😤', text: "I'm struggling with anger" },
    { emoji: '😶‍🌫️', text: 'I feel lost and confused' },
  ];

  return (
    <section className="relative overflow-hidden">
      {/* Minimal gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-muted/60 via-background to-background" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_0%,hsl(var(--primary)/0.08),transparent_60%)]" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 md:pt-16 md:pb-20 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left Column */}
          <div className="text-center lg:text-left max-w-xl mx-auto lg:mx-0">
            {/* Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/8 text-primary text-xs font-semibold uppercase tracking-widest mb-6 border border-primary/15">
              <Zap className="h-3 w-3" />
              AI-Powered Wisdom
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold leading-[1.08] tracking-tight mb-5">
              <span className="text-foreground">Ancient wisdom for</span>
              <br />
              <span className="bg-gradient-to-r from-primary to-amber-500 bg-clip-text text-transparent">modern struggles.</span>
            </h1>

            {/* Sub */}
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              The Bhagavad Gita has answers to anxiety, confusion, fear, and every challenge you face. Let AI guide you to the right verse.
            </p>

            {/* Stats row */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-8 mb-8">
              {[
                { value: `${stats?.chapters || 18}`, label: 'Chapters' },
                { value: `${stats?.shloks || 700}+`, label: 'Verses' },
                { value: '10K+', label: 'Seekers' },
              ].map((stat) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <div className="text-2xl font-extrabold text-foreground">{stat.value}</div>
                  <div className="text-[11px] text-muted-foreground font-medium uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* CTA buttons on mobile */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start mb-8 lg:hidden">
              <Link to="/chat">
                <Button size="lg" className="w-full sm:w-auto gap-2 h-12 text-sm font-bold bg-gradient-to-r from-primary to-amber-500 hover:opacity-90 border-0 shadow-md shadow-primary/15">
                  <MessageCircle className="h-4 w-4" />
                  Talk to Krishna
                </Button>
              </Link>
              <Link to="/chapters">
                <Button size="lg" variant="outline" className="w-full sm:w-auto gap-2 h-12 text-sm font-bold">
                  <BookOpen className="h-4 w-4" />
                  Browse Chapters
                </Button>
              </Link>
            </div>

            {/* Trust */}
            <div className="flex justify-center lg:justify-start">
              <TrustBadges />
            </div>
          </div>

          {/* Right Column - CTA Card */}
          <div className="max-w-md mx-auto lg:mx-0 w-full">
            <div className="relative rounded-2xl border border-border bg-card shadow-xl shadow-black/[0.03] dark:shadow-black/20 overflow-hidden">
              {/* Top accent */}
              <div className="h-1 bg-gradient-to-r from-primary via-amber-500 to-orange-500" />
              
              <div className="p-6">
                {/* Header */}
                <div className="flex items-center gap-3 mb-5">
                  <div className="p-2 rounded-xl bg-gradient-to-br from-primary to-amber-500 text-white">
                    <MessageCircle className="h-4 w-4" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold">What's troubling you?</h2>
                    <p className="text-xs text-muted-foreground">Share your struggle, receive wisdom</p>
                  </div>
                </div>
                
                <form onSubmit={handleSubmit}>
                  <Textarea
                    value={problem}
                    onChange={(e) => setProblem(e.target.value)}
                    placeholder="I'm feeling anxious about my future..."
                    className="min-h-[100px] text-[15px] resize-none mb-3 bg-muted/50 border border-border focus:border-primary/50 transition-colors rounded-xl"
                  />
                  <Button 
                    type="submit" 
                    size="lg"
                    className="w-full gap-2 h-11 text-sm font-bold bg-gradient-to-r from-primary to-amber-500 hover:opacity-90 border-0 rounded-xl shadow-md shadow-primary/15"
                    disabled={!problem.trim()}
                  >
                    Get Wisdom
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </form>

                {/* Quick prompts */}
                <div className="mt-4 pt-4 border-t border-border/60">
                  <p className="text-[10px] text-muted-foreground mb-2.5 font-semibold uppercase tracking-wider">Try these:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {quickPrompts.map((prompt) => (
                      <button
                        key={prompt.text}
                        onClick={() => setProblem(prompt.text)}
                        className="text-[11px] px-2.5 py-1.5 rounded-full bg-muted/80 hover:bg-primary/10 hover:text-primary text-muted-foreground transition-colors font-medium"
                      >
                        {prompt.emoji} {prompt.text}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
