import FeaturedProducts from 'components/home/FeaturedProducts';
import VVSCategoryCards from 'components/home/VVSCategoryCards';
import VVSCustomSection from 'components/home/VVSCustomSection';
import VVSDesignedMoments from 'components/home/VVSDesignedMoments';
import VVSHero from 'components/home/VVSHero';
import VVSMetalTrading from 'components/home/VVSMetalTrading';
import VVSTestimonials from 'components/home/VVSTestimonials';
import VVSTrustBar from 'components/home/VVSTrustBar';
import VVSUpgradeCTA from 'components/home/VVSUpgradeCTA';
import Newsletter from 'components/home/Newsletter';
import Footer from 'components/layout/footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'VVS Jewelers — Premium Jewelry Miami',
  description: 'Family-owned jewelry store in Dolphin Mall, Miami. Premium moissanite, lab-grown diamonds, Cuban link chains, tennis bracelets, and custom designs.',
  openGraph: { type: 'website' },
};

export default function HomePage() {
  return (
    <>
      <VVSHero />
      <VVSTrustBar />
      <VVSCategoryCards />
      <FeaturedProducts />
      <VVSCustomSection />
      <VVSDesignedMoments />
      <VVSMetalTrading />
      <VVSTestimonials />
      <VVSUpgradeCTA />
      <Newsletter />
      <Footer />
    </>
  );
}
