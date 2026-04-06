import { Link } from 'react-router-dom';

const moods = [
  { emoji: '😰', label: 'Anxious', slug: 'anxiety' },
  { emoji: '😢', label: 'Sad', slug: 'self-doubt' },
  { emoji: '😠', label: 'Angry', slug: 'anger' },
  { emoji: '😕', label: 'Confused', slug: 'confusion' },
  { emoji: '😨', label: 'Fearful', slug: 'fear' },
  { emoji: '🤔', label: 'Undecided', slug: 'decision-making' },
];

export function MoodSelector() {
  return (
    <section className="py-12 sm:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">How are you feeling?</p>
          <h2 className="text-2xl md:text-3xl font-extrabold mb-2">
            Explore by <span className="bg-gradient-to-r from-primary to-amber-500 bg-clip-text text-transparent">Mood</span>
          </h2>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            Tap your current mood and discover verses that speak directly to you.
          </p>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3 max-w-2xl mx-auto">
          {moods.map((mood) => (
            <Link
              key={mood.slug}
              to={`/problems/${mood.slug}`}
              className="group flex flex-col items-center gap-1.5 p-4 sm:p-5 rounded-xl border border-border/60 bg-card hover:border-primary/30 hover:shadow-md transition-all duration-200"
            >
              <span className="text-3xl sm:text-4xl group-hover:scale-110 transition-transform duration-200">
                {mood.emoji}
              </span>
              <span className="text-xs font-semibold text-foreground">
                {mood.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
