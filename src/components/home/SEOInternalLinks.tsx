import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Heart, Users, Brain, GitCompareArrows, Code2 } from 'lucide-react';

const links = [
  { href: '/bhagavad-gita-for-students', label: 'Bhagavad Gita for Students', icon: Users, description: 'Academic stress, exam anxiety & career guidance' },
  { href: '/bhagavad-gita-on-anxiety', label: 'Gita on Anxiety', icon: Brain, description: 'Ancient techniques to overcome modern anxiety' },
  { href: '/krishna-quotes-on-love', label: 'Krishna Quotes on Love', icon: Heart, description: 'Divine teachings on love, relationships & devotion' },
  { href: '/compare', label: 'Compare Verses', icon: GitCompareArrows, description: 'Side-by-side verse comparison tool' },
  { href: '/bhagavad-gita-on-fear', label: 'Gita on Fear', icon: BookOpen, description: 'Conquer fear with timeless Gita wisdom' },
  { href: '/embed/verse', label: 'Embed Widget', icon: Code2, description: 'Add daily verse widget to your website' },
];

export function SEOInternalLinks() {
  return (
    <section className="py-12 sm:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">Explore More</p>
          <h2 className="text-2xl md:text-3xl font-extrabold mb-2">
            Discover <span className="text-gradient">Gita Wisdom</span> for Every Need
          </h2>
          <p className="text-xs text-muted-foreground max-w-md mx-auto">
            Curated collections of verses and guidance for specific life situations.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {links.map(link => (
            <Link
              key={link.href}
              to={link.href}
              className="group flex items-start gap-2.5 p-3.5 rounded-lg border border-border/60 bg-card hover:border-primary/30 hover:shadow-sm transition-all duration-200"
            >
              <div className="p-1.5 rounded-md bg-primary/8 text-primary shrink-0 group-hover:scale-105 transition-transform">
                <link.icon className="h-3.5 w-3.5" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-xs font-semibold group-hover:text-primary transition-colors">{link.label}</h3>
                <p className="text-[10px] text-muted-foreground mt-0.5 leading-relaxed">{link.description}</p>
              </div>
              <ArrowRight className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all shrink-0 mt-0.5" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
