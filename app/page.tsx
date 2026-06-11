import BestSellers from 'components/home/BestSellers';
import CustomSection from 'components/home/CustomSection';
import EngagementSection from 'components/home/EngagementSection';
import FeaturedCategories from 'components/home/FeaturedCategories';
import FinalCTA from 'components/home/FinalCTA';
import HeroSection from 'components/home/HeroSection';
import MetalTrading from 'components/home/MetalTrading';
import TestimonialsSection from 'components/home/TestimonialsSection';
import TrustBar from 'components/home/TrustBar';
import Footer from 'components/layout/footer';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  description: 'VVS Jewelers — Premium custom jewelry, natural & lab diamonds, chains, pendants, engagement rings. Miami-based, worldwide shipping.',
  openGraph: { type: 'website' },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustBar />
      <FeaturedCategories />
      <BestSellers />
      <CustomSection />
      <EngagementSection />
      <MetalTrading />
      <TestimonialsSection />
      <FinalCTA />
      <Footer />
    </>
  );
}
