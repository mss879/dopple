'use client';

import BlogSection from '@/components/blog-section';
import CTASection from '@/components/cta-section';
import CustomersSection from '@/components/customers-section';
import Footer from '@/components/footer';
import HeroSection from '@/components/hero-section';
import HowItWorksSection from '@/components/how-it-works-section';
import JourneysSection from '@/components/journeys-section';
import OrchestrateSection from '@/components/orchestrate-section';

export default function Home() {
  return (
    <>
      <HeroSection />
      <CustomersSection />
      <JourneysSection />
      <OrchestrateSection />
      <HowItWorksSection />
      <CTASection />
      <BlogSection />
      <Footer />
    </>
  );
}
