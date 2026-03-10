import { lazy, Suspense } from "react";
import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/home/HeroSection";
import { FeaturesSection } from "@/components/home/FeaturesSection";
import { StatsSection } from "@/components/home/StatsSection";
import { CTASection } from "@/components/home/CTASection";
import { FAQSection } from "@/components/home/FAQSection";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { FeaturedResearch } from "@/components/home/FeaturedResearch";
import { SEOContentSections } from "@/components/home/SEOContentSections";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { LatestGuidesSection } from "@/components/home/LatestGuidesSection";
import { LazySection } from "@/components/home/LazySection";
import { useLanguage } from "@/contexts/LanguageContext";
import { Helmet } from "react-helmet-async";

// Lazy load DailyHadithCard so it doesn't block LCP
const DailyHadithCard = lazy(() => import("@/components/dashboard/DailyHadithCard").then(m => ({ default: m.DailyHadithCard })));

const Index = () => {
  const { t } = useLanguage();
  
  return (
    <Layout>
      <Helmet>
        <link rel="canonical" href="https://nisab.ai/" />
        <meta property="og:url" content="https://nisab.ai/" />
      </Helmet>
      <HeroSection />
      
      {/* Daily Wisdom Section */}
      <section className="py-16 md:py-20 relative overflow-hidden">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-b from-background via-amber-50/30 to-background dark:via-amber-900/5" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-amber-100/30 dark:bg-amber-800/10 rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-4">
          <h2 className="sr-only">Daily Wisdom</h2>
          <div className="max-w-4xl mx-auto">
            <Suspense fallback={<div className="h-48 animate-pulse rounded-xl bg-muted" />}>
              <DailyHadithCard />
            </Suspense>
          </div>
        </div>
      </section>
      
      <LatestGuidesSection />
      <FeaturesSection />
      <WhyChooseSection />

      <LazySection>
        <SEOContentSections />
      </LazySection>

      <StatsSection />

      <LazySection>
        <FeaturedResearch />
      </LazySection>
      <LazySection>
        <HowItWorksSection />
      </LazySection>
      <LazySection>
        <FAQSection />
      </LazySection>
      <LazySection>
        <CTASection />
      </LazySection>
    </Layout>
  );
};

export default Index;
