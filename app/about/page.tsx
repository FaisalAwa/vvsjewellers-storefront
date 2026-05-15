import Footer from 'components/layout/footer';
import Newsletter from 'components/home/Newsletter';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our Story — Health & Holistics',
  description:
    'Health & Holistics — the UK\'s most trusted wildcrafted sea moss brand. As seen on BBC Dragon\'s Den.',
};

const VALUES = [
  {
    icon: '🌿',
    title: 'Wildcrafted & Pure',
    text: 'Every batch is hand-harvested from certified Atlantic waters. No farming, no artificial pools — just pure, mineral-rich sea moss as nature intended.',
  },
  {
    icon: '🔬',
    title: 'Science-Backed',
    text: 'Our formulations are developed with registered nutritionists and tested for quality. 92 essential minerals, naturally bioavailable.',
  },
  {
    icon: '🌱',
    title: 'Sustainably Sourced',
    text: 'We harvest less than 10% of available sea moss in any area, actively supporting ocean regeneration and marine biodiversity.',
  },
  {
    icon: '🛡️',
    title: '30-Day Guarantee',
    text: 'We\'re so confident in our products that we offer a full 30-day money-back guarantee. No questions asked.',
  },
  {
    icon: '📦',
    title: 'Made Fresh Daily',
    text: 'We batch our sea moss gel fresh every day and dispatch within 48 hours. You receive maximum potency, every order.',
  },
  {
    icon: '⭐',
    title: 'Trusted by Thousands',
    text: 'Over 2,400 five-star verified Trustpilot reviews. As seen on BBC Dragon\'s Den, Vogue, Women\'s Health, and The Guardian.',
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-white py-12 md:py-[80px]">
        <div className="max-w-[800px] mx-auto px-5 md:px-10 text-center">
          <h1 className="font-heading font-extrabold text-[40px] md:text-[64px] leading-[1.05] text-[#0d0d0d] mb-4">
            Pure Source.
          </h1>
          <h1 className="font-accent font-black italic text-[40px] md:text-[64px] leading-[1.05] text-brand-primary mb-8">
            Proven Tradition.
          </h1>
          <p className="font-body text-[16px] md:text-[18px] text-[#555] leading-[1.6] mb-10">
            Health &amp; Holistics was founded on a simple belief: your body deserves the very best nature has to offer. We wildcrafted our sea moss from the pristine shores of St. Lucia — one of the world&apos;s most nutrient-rich marine environments.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/collections/all" className="bg-brand-primary text-white font-body font-semibold text-[16px] px-8 py-4 rounded-lg hover:opacity-90 transition-opacity text-center">
              Shop Now
            </Link>
            <Link href="/collections/all" className="border-[1.5px] border-[#0d0d0d] text-[#0d0d0d] font-body font-semibold text-[16px] px-8 py-4 rounded-lg hover:bg-[#0d0d0d] hover:text-white transition-colors text-center">
              View Products
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-brand-primary py-10 md:py-12">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { num: '92', label: 'Essential Minerals' },
              { num: '2,400+', label: 'Verified Reviews' },
              { num: '30 Day', label: 'Money Back Guarantee' },
              { num: 'BBC', label: "Dragon's Den Featured" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-heading font-extrabold text-[28px] md:text-[40px] text-white leading-none">{stat.num}</p>
                <p className="font-body text-[14px] text-white/70 mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="bg-[#f5f2ec] py-12 md:py-[80px]">
        <div className="max-w-[800px] mx-auto px-5 md:px-10">
          <h2 className="font-heading font-bold text-[32px] md:text-[48px] text-center mb-8 md:mb-10">Our Story</h2>
          <div className="font-body text-[16px] text-[#555] leading-[1.8] space-y-5">
            <p>
              Health &amp; Holistics was born out of a personal journey with health. Our founders experienced firsthand the transformative power of wildcrafted sea moss — and knew they had to share it with the world.
            </p>
            <p>
              We spent years perfecting our formulation: sourcing only the finest wildcrafted sea moss from the Atlantic coast, blending fresh in small batches with zero additives, and delivering to customers within 48 hours of preparation.
            </p>
            <p>
              Our appearance on BBC One&apos;s Dragon&apos;s Den in Series 22 was a watershed moment — national validation of what our 2,400+ customers had already discovered. Today, we&apos;re proud to be the UK&apos;s most trusted sea moss brand.
            </p>
            <p>
              Our mission remains the same: deliver nature&apos;s most complete superfood in its purest, most potent form — straight from the Atlantic, directly to your door.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-12 md:py-[80px]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <h2 className="font-heading font-bold text-[32px] md:text-[48px] text-center mb-10 md:mb-12">What We Stand For</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {VALUES.map((v) => (
              <div key={v.title} className="bg-[#f8f7f5] rounded-2xl p-8">
                <div className="text-[36px] mb-4">{v.icon}</div>
                <h3 className="font-heading font-bold text-[20px] mb-3">{v.title}</h3>
                <p className="font-body text-[15px] text-[#555] leading-[1.6]">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Newsletter />
      <Footer />
    </>
  );
}
