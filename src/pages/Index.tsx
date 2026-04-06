import { lazy, Suspense } from 'react';
import { Layout } from '@/components/layout/Layout';
import { HeroSection } from '@/components/home/HeroSection';
import { SEOHead, generateWebsiteSchema, generateOrganizationSchema, generateFAQSchema, generateHowToSchema } from '@/components/SEOHead';
import { generateSiteNavigationSchema, generateBookSchema, generateKnowledgeGraph } from '@/lib/seoSchemas';

// Lazy load below-the-fold components for faster initial paint
const StatsSection = lazy(() => import('@/components/home/StatsSection').then(m => ({ default: m.StatsSection })));
const MoodSelector = lazy(() => import('@/components/home/MoodSelector').then(m => ({ default: m.MoodSelector })));
const HowItWorks = lazy(() => import('@/components/home/HowItWorks').then(m => ({ default: m.HowItWorks })));
const FeaturesGrid = lazy(() => import('@/components/home/FeaturesGrid').then(m => ({ default: m.FeaturesGrid })));
const ProblemCategories = lazy(() => import('@/components/home/ProblemCategories').then(m => ({ default: m.ProblemCategories })));
const DailyWisdom = lazy(() => import('@/components/home/DailyWisdom').then(m => ({ default: m.DailyWisdom })));
const CTASection = lazy(() => import('@/components/home/CTASection').then(m => ({ default: m.CTASection })));
const Testimonials = lazy(() => import('@/components/home/Testimonials').then(m => ({ default: m.Testimonials })));
const FeaturedVersesCarousel = lazy(() => import('@/components/home/FeaturedVersesCarousel').then(m => ({ default: m.FeaturedVersesCarousel })));
const FloatingActionButton = lazy(() => import('@/components/home/FloatingActionButton').then(m => ({ default: m.FloatingActionButton })));
const CommunityHighlights = lazy(() => import('@/components/home/CommunityHighlights').then(m => ({ default: m.CommunityHighlights })));
const SEOInternalLinks = lazy(() => import('@/components/home/SEOInternalLinks').then(m => ({ default: m.SEOInternalLinks })));

// Minimal skeleton for below-fold content
const SectionSkeleton = () => (
  <div className="py-12">
    <div className="container mx-auto px-4">
      <div className="h-6 w-40 animate-shimmer rounded mx-auto mb-6" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[1, 2, 3].map(i => (
          <div key={i} className="h-32 animate-shimmer rounded-xl" />
        ))}
      </div>
    </div>
  </div>
);

const Index = () => {
  return (
    <Layout>
      <SEOHead
        title="Bhagavad Gita Gyan - Ancient Wisdom for Modern Problems"
        description="Transform your struggles into strength with AI-powered guidance from the Bhagavad Gita. Find timeless solutions for anxiety, fear, confusion, and life decisions."
        canonicalUrl="https://www.bhagavadgitagyan.com/"
        keywords={['Bhagavad Gita', 'Bhagavad Gita online', 'Gita wisdom', 'anxiety help', 'fear', 'confusion', 'life advice', 'AI spiritual guidance', 'ancient wisdom', 'Bhagavad Gita in English', 'Bhagavad Gita meaning']}
        hreflang={[
          { lang: 'en', url: 'https://www.bhagavadgitagyan.com/' },
          { lang: 'hi', url: 'https://www.bhagavadgitagyan.com/hi' },
          { lang: 'x-default', url: 'https://www.bhagavadgitagyan.com/' },
        ]}
        structuredData={[
          generateKnowledgeGraph(),
          generateSiteNavigationSchema(),
          generateFAQSchema([
            { question: 'What is Bhagavad Gita Gyan?', answer: 'Bhagavad Gita Gyan is an AI-powered platform that applies ancient wisdom from the Bhagavad Gita to solve modern life problems like anxiety, fear, confusion, and career challenges. It offers all 18 chapters and 700+ verses for free.' },
            { question: 'How can the Bhagavad Gita help with anxiety?', answer: 'The Bhagavad Gita teaches detachment from outcomes (Nishkama Karma), equanimity of mind (Sthitaprajna), and meditation techniques (Dhyana Yoga in Chapter 6) that directly address anxiety and stress.' },
            { question: 'Can I talk to an AI about my problems using the Bhagavad Gita?', answer: 'Yes! Our Talk to Krishna AI counselor uses deep knowledge of all 700+ verses to provide personalized guidance based on your specific life situation, available in 10+ Indian languages.' },
            { question: 'Is Bhagavad Gita Gyan free to use?', answer: 'Yes, all core features including reading all 700+ verses, AI counseling (Talk to Krishna), reading plans, and community features are completely free.' },
            { question: 'How many chapters are in the Bhagavad Gita?', answer: 'The Bhagavad Gita has 18 chapters and 700+ verses (shlokas). Each chapter covers different yogas: Karma Yoga (action), Bhakti Yoga (devotion), Jnana Yoga (knowledge), and Dhyana Yoga (meditation).' },
            { question: 'What is Karma Yoga in Bhagavad Gita?', answer: 'Karma Yoga is the yoga of selfless action taught in Chapter 3 of the Bhagavad Gita. Lord Krishna teaches Arjuna to perform duties without attachment to results (Nishkama Karma), transforming work into worship.' },
            { question: 'How to read Bhagavad Gita online for free?', answer: 'You can read all 18 chapters and 700+ verses of the Bhagavad Gita for free on Bhagavad Gita Gyan (bhagavadgitagyan.com) with Sanskrit text, transliteration, English meaning, Hindi translation, modern stories, and life applications.' },
            { question: 'What does Bhagavad Gita say about meditation?', answer: 'Chapter 6 (Dhyana Yoga) of the Bhagavad Gita provides detailed meditation instructions. Krishna teaches Arjuna about proper posture, breath control, mind concentration, and achieving equanimity through regular practice.' },
            { question: 'Who wrote the Bhagavad Gita?', answer: 'The Bhagavad Gita was composed by Sage Vyasa (Ved Vyasa) as part of the epic Mahabharata. It records the conversation between Lord Krishna and prince Arjuna on the battlefield of Kurukshetra.' },
            { question: 'What is the most important verse of Bhagavad Gita?', answer: 'Chapter 2, Verse 47 is often considered the most important: "Karmanye vadhikaraste ma phaleshu kadachana" — You have the right to perform your duty, but never to the fruits of your actions. This is the foundation of Karma Yoga.' },
          ]),
          generateHowToSchema(
            'How to Find Guidance from the Bhagavad Gita',
            'Use AI-powered Bhagavad Gita wisdom to find solutions to your life problems in 4 simple steps.',
            [
              { name: 'Identify Your Problem', text: 'Browse life problem categories like anxiety, fear, confusion, relationships, or career challenges on the problems page.' },
              { name: 'Explore Relevant Verses', text: 'Read curated Bhagavad Gita verses with Sanskrit text, English meaning, Hindi translation, life applications, and modern stories related to your situation.' },
              { name: 'Talk to Krishna AI', text: 'Use the free AI counselor for personalized, in-depth guidance based on your specific situation and the Gita teachings. Available in 10+ languages.' },
              { name: 'Follow an Action Plan', text: 'Start a structured 7-30 day reading plan with daily verses, reflection prompts, and practical steps to apply Gita wisdom in your life.' },
            ]
          ),
        ]}
      />
      
      {/* Hero - no background wrapper needed */}
      <HeroSection />
      
      {/* Stats - subtle muted bg */}
      <Suspense fallback={<SectionSkeleton />}>
        <StatsSection />
      </Suspense>

      {/* Mood - clean white/bg */}
      <Suspense fallback={<SectionSkeleton />}>
        <MoodSelector />
      </Suspense>

      {/* How It Works - muted bg */}
      <Suspense fallback={<SectionSkeleton />}>
        <HowItWorks />
      </Suspense>

      {/* Features - clean bg */}
      <Suspense fallback={<SectionSkeleton />}>
        <FeaturesGrid />
      </Suspense>

      {/* Problems - muted bg */}
      <Suspense fallback={<SectionSkeleton />}>
        <ProblemCategories />
      </Suspense>

      {/* Featured Verses - clean bg */}
      <Suspense fallback={<SectionSkeleton />}>
        <FeaturedVersesCarousel />
      </Suspense>

      {/* Community - muted bg */}
      <Suspense fallback={<SectionSkeleton />}>
        <CommunityHighlights />
      </Suspense>

      {/* Testimonials - clean bg */}
      <Suspense fallback={<SectionSkeleton />}>
        <Testimonials />
      </Suspense>

      {/* Daily Wisdom - muted bg */}
      <Suspense fallback={<SectionSkeleton />}>
        <DailyWisdom />
      </Suspense>

      {/* SEO Links - clean bg */}
      <Suspense fallback={<SectionSkeleton />}>
        <SEOInternalLinks />
      </Suspense>

      {/* CTA - gradient */}
      <Suspense fallback={<SectionSkeleton />}>
        <CTASection />
      </Suspense>

      <Suspense fallback={null}>
        <FloatingActionButton />
      </Suspense>
    </Layout>
  );
};

export default Index;
