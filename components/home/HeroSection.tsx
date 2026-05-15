import Image from 'next/image';
import Link from 'next/link';

const BADGES = ['Clearer Skin', 'Sustained Energy', 'Stronger Immunity', 'Gut Health', 'Thyroid'];
const TRUST = ['Certified Organic', 'Free Delivery Over £75', 'Made Fresh Daily', '30-Day Guarantee'];

export default function HeroSection() {
  return (
    <section className="bg-white py-12 md:py-[80px]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2 md:gap-3 mb-6">
            <span className="text-[#f4a81d] text-[16px]">★★★★★</span>
            <span className="font-body text-[13px] md:text-[14px] font-medium text-[#555]">Excellent · 2,400+ verified reviews</span>
            <span className="font-body text-[12px] font-bold text-brand-primary border border-brand-primary rounded px-2 py-[2px] tracking-[0.08em]">TRUSTPILOT</span>
          </div>
          <h1 className="font-heading font-extrabold text-[44px] md:text-[72px] leading-[1.05] text-[#0d0d0d]">
            92 minerals.
          </h1>
          <h1 className="font-accent font-black italic text-[44px] md:text-[72px] leading-[1.05] text-brand-primary">
            One jar.
          </h1>
          <h1 className="font-heading font-extrabold text-[44px] md:text-[72px] leading-[1.05] text-[#0d0d0d] mb-6">
            Endless results.
          </h1>
          <p className="font-body text-[16px] md:text-[18px] text-[#555] leading-[1.6] mb-8 max-w-[480px]">
            Wildcrafted from the pristine shores of St. Lucia, our sea moss delivers complete nutrition in its most natural form.
          </p>
          <div className="flex flex-wrap gap-2 mb-8">
            {BADGES.map((badge) => (
              <span key={badge} className="bg-badge-bg text-badge-text font-body font-semibold text-[13px] rounded-[100px] px-3 py-1">
                {badge}
              </span>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-4 flex-wrap mb-10">
            <Link
              href="/collections/all"
              className="bg-brand-primary text-white font-body font-semibold text-[16px] px-8 py-4 rounded-lg tracking-[0.02em] hover:opacity-90 transition-opacity text-center"
            >
              Shop Full Spectrum
            </Link>
            <Link
              href="/collections/all"
              className="border-[1.5px] border-[#0d0d0d] text-[#0d0d0d] font-body font-semibold text-[16px] px-8 py-4 rounded-lg tracking-[0.02em] hover:bg-[#0d0d0d] hover:text-white transition-colors text-center"
            >
              View All Products
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {TRUST.map((item) => (
              <div key={item} className="flex items-center gap-2">
                <span className="text-brand-primary font-bold text-[16px]">✓</span>
                <span className="font-body text-[13px] md:text-[14px] font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex justify-center items-center order-first md:order-last">
          <Image
            src="/product-full-spectrum.png"
            alt="Full Spectrum Sea Moss Gel"
            width={500}
            height={600}
            className="object-contain max-h-[360px] md:max-h-[600px]"
          />
        </div>
      </div>
    </section>
  );
}
