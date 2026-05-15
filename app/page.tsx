import AnnounceBar from 'components/home/AnnounceBar';
import DragonsDen from 'components/home/DragonsDen';
import ExpertSection from 'components/home/ExpertSection';
import FAQAccordion from 'components/home/FAQAccordion';
import FeaturedProducts from 'components/home/FeaturedProducts';
import HeroSection from 'components/home/HeroSection';
import Newsletter from 'components/home/Newsletter';
import PureSource from 'components/home/PureSource';
import Sustainability from 'components/home/Sustainability';
import Testimonials from 'components/home/Testimonials';
import WhyItWorks from 'components/home/WhyItWorks';
import Footer from 'components/layout/footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Health & Holistics — Sea Moss Superfood',
  description:
    "Wildcrafted sea moss from St. Lucia. 92 minerals. One jar. Endless results. As seen on BBC Dragon's Den.",
  openGraph: { type: 'website' },
};

export default function HomePage() {
  return (
    <>
      <AnnounceBar />
      <HeroSection />
      <WhyItWorks />
      <FeaturedProducts />
      <DragonsDen />
      <Testimonials />
      <PureSource />
      <ExpertSection />
      <FAQAccordion />
      <Newsletter />
      <Sustainability />
      <Footer />
    </>
  );
}
