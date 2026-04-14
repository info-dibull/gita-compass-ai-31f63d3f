import { Link } from 'react-router-dom';
import { useState, useEffect, forwardRef } from 'react';
import {
  Heart, Mail, Send, BookOpen, MessageCircle, ArrowRight, ArrowUp,
  Compass, Sparkles, Users, Trophy, BookMarked, Flame,
  ExternalLink, Globe, Shield, Star, Phone, Headphones,
  Download, ChevronRight, Quote,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

const footerLinks = {
  explore: [
    { to: '/chapters', label: 'All 18 Chapters', icon: BookOpen },
    { to: '/problems', label: 'Life Problems', icon: Compass },
    { to: '/chat', label: 'Talk to Krishna', icon: MessageCircle, badge: 'AI' },
    { to: '/mood', label: 'Mood Finder', icon: Sparkles },
    { to: '/reading-plans', label: 'Reading Plans', icon: BookMarked, badge: 'NEW' },
    { to: '/compare', label: 'Compare Verses', icon: Flame },
  ],
  community: [
    { to: '/blog', label: 'Blog & Articles', icon: BookOpen },
    { to: '/study-groups', label: 'Study Groups', icon: Users },
    { to: '/badges', label: 'Achievement Badges', icon: Trophy },
    { to: '/donate', label: 'Support Us', icon: Heart },
    { to: '/contact', label: 'Contact Us', icon: Mail },
  ],
  resources: [
    { to: '/hi', label: 'हिंदी में पढ़ें', icon: Globe },
    { to: '/install', label: 'Install App', icon: Download },
    { to: '/about-us', label: 'About Us', icon: Star },
    { to: '/how-it-works', label: 'How It Works', icon: Headphones },
    { to: '/faqs', label: 'FAQs', icon: MessageCircle },
  ],
};

const popularChapters = [
  { num: 2, name: 'Sankhya Yoga', verses: 72 },
  { num: 4, name: 'Jnana Karma Sanyasa', verses: 42 },
  { num: 11, name: 'Vishwaroop Darshan', verses: 55 },
  { num: 12, name: 'Bhakti Yoga', verses: 20 },
  { num: 15, name: 'Purushottama Yoga', verses: 20 },
  { num: 18, name: 'Moksha Sanyasa', verses: 78 },
];

const featuredVerses = [
  { ref: '2.47', text: 'You have the right to action, but never to its fruits.' },
  { ref: '4.7', text: 'Whenever dharma declines, I manifest Myself.' },
  { ref: '6.5', text: 'Elevate yourself through the power of your mind.' },
];

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handler = () => setVisible(window.scrollY > 600);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-24 right-4 md:bottom-8 md:right-8 z-40 group p-3 rounded-2xl bg-gradient-to-br from-primary to-amber-500 text-white shadow-xl shadow-primary/25 hover:shadow-2xl hover:shadow-primary/40 hover:scale-110 active:scale-95 transition-all duration-300 animate-in fade-in slide-in-from-bottom-4"
      aria-label="Back to top"
    >
      <ArrowUp className="h-5 w-5 group-hover:-translate-y-0.5 transition-transform" />
    </button>
  );
}

function FooterLinkColumn({ title, icon: Icon, links }: {
  title: string;
  icon: React.ElementType;
  links: typeof footerLinks.explore;
}) {
  return (
    <div>
      <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground mb-6 flex items-center gap-2">
        <div className="p-1 rounded-md bg-primary/10">
          <Icon className="h-3 w-3 text-primary" />
        </div>
        {title}
      </h4>
      <ul className="space-y-2.5">
        {links.map(({ to, label, badge }) => (
          <li key={to}>
            <Link to={to} className="group flex items-center gap-2 text-sm text-foreground/70 hover:text-primary transition-all duration-200">
              <ChevronRight className="h-3 w-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 text-primary" />
              <span className="group-hover:translate-x-0.5 transition-transform duration-200">{label}</span>
              {badge && (
                <span className="px-1.5 py-0.5 text-[8px] font-bold rounded-md bg-gradient-to-r from-primary to-amber-500 text-white leading-none uppercase tracking-wider">
                  {badge}
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export const Footer = forwardRef<HTMLElement, object>(function Footer(_props, ref) {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [quoteIdx, setQuoteIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setQuoteIdx(prev => (prev + 1) % featuredVerses.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    toast.success('Thank you for subscribing! 🙏');
    setEmail('');
    setIsSubmitting(false);
  };

  const currentVerse = featuredVerses[quoteIdx];

  return (
    <>
      <BackToTop />
      <footer ref={ref} className="relative overflow-hidden border-t border-primary/10 bg-gradient-to-b from-background via-muted/10 to-muted/30">

        {/* Decorative Elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden select-none" aria-hidden="true">
          <span className="absolute -right-16 top-4 text-[220px] md:text-[340px] font-serif text-primary/[0.02] leading-none tracking-tighter rotate-12">
            ॐ
          </span>
          <span className="absolute -left-10 bottom-20 text-[140px] md:text-[240px] font-serif text-primary/[0.02] leading-none -rotate-6">
            गीता
          </span>
          <span className="absolute left-1/2 top-1/3 text-[100px] text-primary/[0.015] leading-none">
            धर्म
          </span>
          {/* Gradient lines */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
          <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
          <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

          {/* Rotating Verse Quote */}
          <div className="py-10 md:py-14">
            <div className="max-w-3xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 border border-primary/10 text-primary text-xs font-medium mb-5">
                <Quote className="h-3 w-3" />
                Verse {currentVerse.ref}
              </div>
              <blockquote className="text-xl md:text-2xl lg:text-3xl font-serif italic text-foreground/80 leading-relaxed transition-all duration-700">
                "{currentVerse.text}"
              </blockquote>
              <div className="flex justify-center gap-1.5 mt-5">
                {featuredVerses.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setQuoteIdx(i)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${i === quoteIdx ? 'w-8 bg-primary' : 'w-1.5 bg-primary/20 hover:bg-primary/40'}`}
                    aria-label={`Show verse ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="h-px bg-gradient-to-r from-transparent via-border/50 to-transparent" />

          {/* Newsletter CTA */}
          <div className="py-10 md:py-14">
            <div className="max-w-5xl mx-auto">
              <div className="relative rounded-2xl overflow-hidden border border-primary/10">
                {/* BG Pattern */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-amber-500/4 to-orange-600/8" />
                <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-radial from-primary/10 to-transparent rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
                <div className="absolute bottom-0 left-0 w-60 h-60 bg-gradient-radial from-amber-500/10 to-transparent rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />
                
                <div className="relative z-10 p-6 md:p-10 lg:p-12 grid md:grid-cols-[1.2fr_1fr] gap-8 items-center">
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/15 border border-primary/20 text-primary text-xs font-semibold mb-4 backdrop-blur-sm">
                      <Mail className="h-3.5 w-3.5" />
                      Daily Wisdom Newsletter
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-3 leading-tight">
                      Start every morning with{' '}
                      <span className="bg-gradient-to-r from-primary via-amber-500 to-orange-500 bg-clip-text text-transparent">
                        divine clarity
                      </span>
                    </h3>
                    <p className="text-sm text-muted-foreground max-w-md leading-relaxed">
                      One curated verse with meaning, story & life application delivered to your inbox. Join 10,000+ seekers on this journey.
                    </p>
                    <div className="flex items-center gap-4 mt-4 text-[10px] text-muted-foreground/60">
                      {['Free forever', 'No spam', 'Unsubscribe anytime'].map(text => (
                        <span key={text} className="flex items-center gap-1">
                          <Shield className="h-2.5 w-2.5 text-primary/50" />
                          {text}
                        </span>
                      ))}
                    </div>
                  </div>
                  <form onSubmit={handleNewsletterSubmit} className="flex flex-col gap-3">
                    <Input
                      type="email"
                      placeholder="your@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="h-12 bg-card/80 backdrop-blur-sm border-border/40 focus:border-primary/50 text-base rounded-xl"
                      required
                    />
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      size="lg"
                      className="h-12 w-full bg-gradient-to-r from-primary via-amber-500 to-orange-500 hover:opacity-90 shadow-lg shadow-primary/20 text-base font-bold rounded-xl transition-all duration-200 hover:shadow-xl hover:shadow-primary/30"
                    >
                      {isSubmitting ? (
                        <span className="animate-spin mr-2">⏳</span>
                      ) : (
                        <Send className="h-4 w-4 mr-2" />
                      )}
                      Subscribe — It's Free
                    </Button>
                  </form>
                </div>
              </div>
            </div>
          </div>

          <div className="h-px bg-gradient-to-r from-transparent via-border/50 to-transparent" />

          {/* Main Links Grid */}
          <div className="py-12 md:py-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10 md:gap-6">

            {/* Brand Column - spans 2 on lg */}
            <div className="col-span-2 md:col-span-3 lg:col-span-2 lg:pr-6">
              <Link to="/" className="flex items-center gap-2.5 mb-5 group">
                <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/10 to-amber-500/10 border border-primary/15 p-1.5 group-hover:border-primary/30 transition-colors">
                  <img src="/logo.png" alt="Bhagavad Gita Gyan" className="h-full w-full object-contain" />
                </div>
                <div>
                  <span className="text-xl font-bold tracking-tight block">
                    Gita<span className="bg-gradient-to-r from-primary to-amber-500 bg-clip-text text-transparent">Gyan</span>
                  </span>
                  <span className="text-[10px] tracking-[0.15em] uppercase text-muted-foreground/50 font-medium">
                    Ancient Wisdom • Modern Life
                  </span>
                </div>
              </Link>
              <p className="text-sm text-muted-foreground/80 leading-relaxed mb-6 max-w-xs">
                Experience the transformative power of Bhagavad Gita with AI-powered insights, personalized guidance, and a community of seekers.
              </p>

              {/* Trust Badges */}
              <div className="flex flex-wrap items-center gap-2 mb-6">
                {[
                  { icon: Sparkles, label: 'AI Powered', color: 'from-violet-500/10 to-purple-500/10 border-violet-500/15' },
                  { icon: Shield, label: '100% Free', color: 'from-emerald-500/10 to-green-500/10 border-emerald-500/15' },
                  { icon: Globe, label: '10+ Languages', color: 'from-sky-500/10 to-blue-500/10 border-sky-500/15' },
                ].map(({ icon: Icon, label, color }) => (
                  <div key={label} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r ${color} border text-[10px] font-bold text-foreground/60 uppercase tracking-wider`}>
                    <Icon className="h-3 w-3 text-primary" />
                    {label}
                  </div>
                ))}
              </div>

              {/* Social Links */}
              <div className="flex items-center gap-2">
                {[
                  { icon: Globe, href: 'https://www.bhagavadgitagyan.com', label: 'Website' },
                  { icon: Mail, href: 'mailto:info@dibull.com', label: 'Email' },
                  { icon: Phone, href: '/contact', label: 'Contact' },
                ].map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="w-10 h-10 rounded-xl bg-card/50 border border-border/30 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 hover:bg-primary/5 transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-primary/10"
                    aria-label={label}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Link Columns */}
            <FooterLinkColumn title="Explore" icon={Compass} links={footerLinks.explore} />
            <FooterLinkColumn title="Community" icon={Users} links={footerLinks.community} />
            <FooterLinkColumn title="Resources" icon={BookOpen} links={footerLinks.resources} />

            {/* Popular Chapters */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground mb-6 flex items-center gap-2">
                <div className="p-1 rounded-md bg-primary/10">
                  <Flame className="h-3 w-3 text-primary" />
                </div>
                Popular
              </h4>
              <ul className="space-y-2">
                {popularChapters.map(({ num, name, verses }) => (
                  <li key={num}>
                    <Link to={`/chapters/${num}`} className="group flex items-center gap-2.5 py-1 text-sm text-foreground/70 hover:text-primary transition-all duration-200">
                      <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary/10 to-amber-500/10 text-primary text-[10px] font-bold flex items-center justify-center shrink-0 group-hover:from-primary group-hover:to-amber-500 group-hover:text-white transition-all duration-200 border border-primary/10 group-hover:border-transparent group-hover:shadow-md group-hover:shadow-primary/20">
                        {num}
                      </span>
                      <div className="min-w-0">
                        <span className="font-medium block text-xs truncate group-hover:translate-x-0.5 transition-transform">{name}</span>
                        <span className="text-[9px] text-muted-foreground/40">{verses} verses</span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="h-px bg-gradient-to-r from-transparent via-border/50 to-transparent" />

          {/* Stats Strip */}
          <div className="py-8 md:py-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-4xl mx-auto">
              {[
                { value: '18', label: 'Chapters', icon: BookOpen },
                { value: '700+', label: 'Sacred Verses', icon: BookMarked },
                { value: '9', label: 'Life Solutions', icon: Compass },
                { value: '10K+', label: 'Active Seekers', icon: Users },
              ].map(({ value, label, icon: Icon }) => (
                <div key={label} className="flex items-center gap-3 p-3 rounded-xl bg-card/30 border border-border/20 hover:border-primary/20 transition-colors group">
                  <div className="p-2 rounded-lg bg-gradient-to-br from-primary/10 to-amber-500/10 border border-primary/10 group-hover:from-primary/15 group-hover:to-amber-500/15 transition-colors">
                    <Icon className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <div className="text-lg md:text-xl font-bold bg-gradient-to-r from-primary to-amber-500 bg-clip-text text-transparent tabular-nums">
                      {value}
                    </div>
                    <div className="text-[10px] text-muted-foreground/60 tracking-wide font-medium">{label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="h-px bg-gradient-to-r from-transparent via-border/50 to-transparent" />

          {/* Bottom Bar */}
          <div className="py-6 pb-24 md:pb-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              {/* Left: Copyright */}
              <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3">
                <p className="text-xs text-muted-foreground/60">
                  © {new Date().getFullYear()} Bhagavad Gita Gyan. All rights reserved.
                </p>
              </div>

              {/* Center: Legal Links */}
              <nav className="flex flex-wrap items-center justify-center gap-x-1 gap-y-1 text-[11px] text-muted-foreground/50">
                {[
                  { to: '/about-us', label: 'About' },
                  { to: '/privacy-policy', label: 'Privacy' },
                  { to: '/terms-of-service', label: 'Terms' },
                  { to: '/gdpr-policy', label: 'GDPR' },
                  { to: '/faqs', label: 'FAQs' },
                  { to: '/contact', label: 'Contact' },
                ].map(({ to, label }, i) => (
                  <span key={to} className="flex items-center">
                    {i > 0 && <span className="mx-1.5 text-border/60">·</span>}
                    <Link to={to} className="hover:text-primary transition-colors duration-200">{label}</Link>
                  </span>
                ))}
              </nav>

              {/* Right: Made with love */}
              <div className="flex items-center gap-2 text-xs text-muted-foreground/50">
                <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-card/40 border border-border/15 backdrop-blur-sm">
                  Made with <Heart className="h-3 w-3 text-red-500 fill-red-500 animate-pulse" /> by{' '}
                  <a href="https://www.dibull.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold inline-flex items-center gap-0.5">
                    dibull <ExternalLink className="h-2.5 w-2.5" />
                  </a>
                </span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
});

Footer.displayName = 'Footer';
