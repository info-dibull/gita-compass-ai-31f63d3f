import { Layout } from '@/components/layout/Layout';
import { SEOHead } from '@/components/SEOHead';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BookOpen, GraduationCap, ShieldCheck, Mail, Globe, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const SITE_URL = 'https://www.bhagavadgitagyan.com';

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${SITE_URL}/about-author#person`,
  name: 'Bhagavad Gita Gyan Editorial Team',
  alternateName: 'BG Gyan Editors',
  url: `${SITE_URL}/about-author`,
  image: `${SITE_URL}/og-image.jpg`,
  jobTitle: 'Spiritual Researchers & Sanskrit Scholars',
  worksFor: {
    '@type': 'Organization',
    name: 'Bhagavad Gita Gyan',
    url: SITE_URL,
  },
  description:
    'A team of Sanskrit scholars, Vedanta researchers, and spiritual educators dedicated to making the timeless wisdom of the Bhagavad Gita accessible to modern readers worldwide.',
  knowsAbout: [
    'Bhagavad Gita',
    'Sanskrit Literature',
    'Vedanta Philosophy',
    'Hindu Scriptures',
    'Krishna Consciousness',
    'Karma Yoga',
    'Bhakti Yoga',
    'Jnana Yoga',
  ],
  sameAs: [`${SITE_URL}`],
};

export default function AboutAuthorPage() {
  return (
    <Layout>
      <SEOHead
        title="About the Author — Bhagavad Gita Gyan Editorial Team"
        description="Meet the editorial team behind Bhagavad Gita Gyan: Sanskrit scholars, Vedanta researchers, and spiritual educators bringing authentic Gita wisdom to a global audience."
        canonicalUrl={`${SITE_URL}/about-author`}
        keywords={['Bhagavad Gita author', 'Sanskrit scholars', 'Vedanta teachers', 'Gita editorial team']}
        structuredData={[personSchema]}
      />

      <div className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Hero */}
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4 px-4 py-1.5 uppercase tracking-wider text-xs">
            About the Author
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-amber-600 to-orange-600 bg-clip-text text-transparent leading-tight">
            The Bhagavad Gita Gyan Editorial Team
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Sanskrit scholars, Vedanta researchers, and spiritual educators committed to presenting the
            timeless wisdom of the Bhagavad Gita with accuracy, depth, and modern relevance.
          </p>
        </div>

        {/* Founder card */}
        <Card className="mb-8 border-primary/20 shadow-lg">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row gap-6 items-start">
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-primary via-amber-500 to-orange-500 flex items-center justify-center text-white text-3xl font-bold shrink-0 shadow-lg">
                ॐ
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h2 className="text-2xl font-bold">Editorial Leadership</h2>
                  <ShieldCheck className="h-5 w-5 text-primary" />
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Founded in 2023 with a mission to make the Bhagavad Gita accessible, accurate, and applicable.
                </p>
                <p className="text-foreground leading-relaxed">
                  Our editorial team brings together decades of combined experience in Sanskrit translation,
                  Vedantic philosophy, and digital education. Every verse on this platform — its commentary,
                  modern context, and life application — is reviewed by scholars trained in classical Sanskrit
                  grammar and the four primary commentaries on the Gita (Shankara, Ramanuja, Madhva, and modern
                  interpreters like Swami Chinmayananda and Eknath Easwaran).
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Credentials grid */}
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <Card>
            <CardContent className="p-6">
              <GraduationCap className="h-8 w-8 text-primary mb-3" />
              <h3 className="font-bold mb-2">Academic Background</h3>
              <p className="text-sm text-muted-foreground">
                Team members hold degrees in Sanskrit, Indian Philosophy, Religious Studies, and Comparative
                Literature from accredited Indian and international universities.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <BookOpen className="h-8 w-8 text-primary mb-3" />
              <h3 className="font-bold mb-2">Source Material</h3>
              <p className="text-sm text-muted-foreground">
                We reference the Critical Edition (BORI), Gita Press editions, and authoritative commentaries
                — never AI-generated translations of the original Sanskrit.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <ShieldCheck className="h-8 w-8 text-primary mb-3" />
              <h3 className="font-bold mb-2">Editorial Standards</h3>
              <p className="text-sm text-muted-foreground">
                Every page is fact-checked against canonical sources. Modern stories and life applications are
                clearly distinguished from traditional commentary.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <Sparkles className="h-8 w-8 text-primary mb-3" />
              <h3 className="font-bold mb-2">AI Disclosure</h3>
              <p className="text-sm text-muted-foreground">
                AI tools assist with translations into regional languages and conversational features. All
                Sanskrit verses, English meanings, and commentaries are human-written and editor-reviewed.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Mission */}
        <Card className="mb-8 bg-gradient-to-br from-primary/5 to-amber-500/5 border-primary/20">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
            <p className="text-foreground leading-relaxed mb-3">
              To preserve the integrity of Krishna's teachings while making them genuinely useful to a 21st-century
              reader navigating anxiety, career pressure, relationships, and meaning.
            </p>
            <p className="text-foreground leading-relaxed">
              We believe ancient wisdom should never be diluted — but it must be translated, both linguistically
              and culturally, to reach the seeker where they are.
            </p>
          </CardContent>
        </Card>

        {/* Contact */}
        <Card>
          <CardContent className="p-6">
            <h2 className="text-xl font-bold mb-4">Get in Touch</h2>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground">
                  Editorial inquiries:{' '}
                  <Link to="/contact" className="text-primary hover:underline">
                    Contact form
                  </Link>
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Globe className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground">
                  Website:{' '}
                  <a href={SITE_URL} className="text-primary hover:underline">
                    bhagavadgitagyan.com
                  </a>
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
