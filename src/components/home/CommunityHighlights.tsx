import { Link } from 'react-router-dom';
import { Users, MessageCircle, Trophy, ArrowRight, Flame } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export function CommunityHighlights() {
  const { data: stats } = useQuery({
    queryKey: ['community-stats'],
    queryFn: async () => {
      const [reflections, discussions, groups] = await Promise.all([
        supabase.from('verse_reflections').select('id', { count: 'exact', head: true }),
        supabase.from('verse_discussions').select('id', { count: 'exact', head: true }),
        supabase.from('study_groups').select('id', { count: 'exact', head: true }).eq('is_public', true),
      ]);
      return {
        reflections: reflections.count || 0,
        discussions: discussions.count || 0,
        groups: groups.count || 0,
      };
    },
    staleTime: 5 * 60 * 1000,
  });

  const highlights = [
    { icon: MessageCircle, label: 'Reflections Shared', value: stats?.reflections || 0, href: '/chapters' },
    { icon: Flame, label: 'Active Discussions', value: stats?.discussions || 0, href: '/chapters' },
    { icon: Users, label: 'Study Groups', value: stats?.groups || 0, href: '/study-groups' },
    { icon: Trophy, label: 'Badges to Earn', value: '12+', href: '/badges' },
  ];

  return (
    <section className="py-12 sm:py-16 bg-muted/40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">Join the Community</p>
          <h2 className="text-2xl md:text-4xl font-extrabold mb-2">
            Learn <span className="text-gradient">Together</span>
          </h2>
          <p className="text-sm text-muted-foreground max-w-lg mx-auto">
            Join thousands of seekers sharing wisdom and supporting each other's journey.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4 mb-8">
          {highlights.map((item, i) => (
            <Link
              key={item.label}
              to={item.href}
              className="group animate-fade-in"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="rounded-xl border border-border/60 bg-card p-4 text-center transition-all duration-200 hover:border-primary/30 hover:shadow-md hover:-translate-y-0.5">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-primary/8 text-primary mb-3 group-hover:scale-105 transition-transform duration-200">
                  <item.icon className="h-4 w-4" />
                </div>
                <div className="text-xl font-extrabold text-foreground mb-0.5">
                  {typeof item.value === 'number' ? item.value.toLocaleString() : item.value}
                </div>
                <div className="text-[10px] text-muted-foreground font-medium">{item.label}</div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center">
          <Link to="/study-groups">
            <button className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-primary/8 text-primary font-semibold text-xs hover:bg-primary/15 transition-colors duration-200">
              <Users className="h-3.5 w-3.5" />
              Browse Study Groups
              <ArrowRight className="h-3 w-3" />
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
