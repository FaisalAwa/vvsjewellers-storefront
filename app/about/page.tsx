import Footer from 'components/layout/footer';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'VVS Jewelers — Family owned, Miami based. Three generations of craftsmanship. Custom jewelry, natural & lab diamonds, gold buying.',
};

const APART_CARDS = [
  {
    heading: 'PHYSICAL STORE IN MIAMI',
    body: 'Visit us in person at Dolphin Mall. Try on pieces, work with a designer face-to-face, and walk out knowing exactly what you\'re getting.',
    iconPath: 'M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2zM9 22V12h6v10',
  },
  {
    heading: 'NATURAL & LAB DIAMONDS',
    body: 'We carry both natural and lab-grown diamonds — VVS clarity, GIA-certified options available. Your budget, your choice, your quality.',
    iconPath: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z',
  },
  {
    heading: 'FULLY CUSTOM DESIGNS',
    body: 'From concept to 3D preview to finished piece. We\'ll build exactly what you have in mind — no catalog, no compromises.',
    iconPath: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z',
  },
  {
    heading: 'GOLD BUYING & TRADING',
    body: 'We pay top dollar for your old gold, platinum, and diamonds. Walk in with old jewelry, walk out with cash or store credit. Same-day quotes.',
    iconPath: 'M12 22V12m0 0c0-4.4-3.6-8-8-8m8 8c0-4.4 3.6-8 8-8',
  },
  {
    heading: 'WORLDWIDE SHIPPING',
    body: 'Fully insured shipping to all 50 states and internationally. Every order ships in our signature VVS jewelry box with tracking.',
    iconPath: 'M1 3h15v13H1zM16 8l4 0m0 0l-2-3m2 3l-2 3M5.5 16a2.5 2.5 0 100 5 2.5 2.5 0 000-5zm11 0a2.5 2.5 0 100 5 2.5 2.5 0 000-5z',
  },
  {
    heading: 'LIFETIME CERTIFICATE',
    body: 'Every piece ships with a certificate of authenticity. We stand behind our work — free polishing for life on all VVS pieces.',
    iconPath: 'M22 11.08V12a10 10 0 11-5.93-9.14M22 4L12 14.01l-3-3',
  },
];

const HOURS = [
  { days: 'Monday – Thursday', hours: '11:00 AM – 9:00 PM' },
  { days: 'Friday – Saturday', hours: '10:00 AM – 10:00 PM' },
  { days: 'Sunday', hours: '11:00 AM – 7:00 PM' },
];

const REVIEWS = [
  {
    text: '"The custom pendant they made for me is absolutely fire. Everyone asks where I got it. Worth every penny."',
    name: 'Marcus T.',
    label: 'Verified Customer',
    initial: 'M',
  },
  {
    text: '"Bought my fiancée\'s engagement ring here. She absolutely loves it. Best decision I made."',
    name: 'David R.',
    label: 'Verified Customer',
    initial: 'D',
  },
  {
    text: '"Quality is unmatched. The Cuban link chain is heavy and clean. Nothing comes close."',
    name: 'Jasmine L.',
    label: 'Verified Customer',
    initial: 'J',
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="px-5 md:px-[64px] py-16 md:py-[120px] bg-gradient-to-b from-[#0d0800] to-black border-b border-brand-secondary/15">
        <p className="font-sub font-bold text-[12px] text-brand-primary tracking-[3.6px] uppercase mb-4">ABOUT VVS JEWELERS</p>
        <h1 className="font-heading text-[44px] md:text-[96px] text-white leading-none tracking-[-2.4px] mb-6"
            style={{ textShadow: '0px 0px 20px rgba(255,215,0,0.3)' }}>
          FAMILY OWNED.<br />MIAMI BASED.<br />BUILT TO SHINE.
        </h1>
        <p className="font-body text-[16px] text-[#d1d5db] leading-[28px] tracking-[0.5px] max-w-[650px]">
          From our store in Dolphin Mall to customers worldwide — we&apos;re here to deliver premium moissanite and lab-grown diamond jewelry that doesn&apos;t compromise on quality or style.
        </p>
      </section>

      {/* Our Story */}
      <section className="py-12 md:py-[96px] px-5 md:px-[80px] bg-[#0a0a0a]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-[64px] items-center">
          <div>
            <p className="font-sub font-bold text-[12px] text-brand-primary tracking-[3.6px] uppercase mb-4">OUR STORY</p>
            <h2 className="font-heading text-[40px] md:text-[60px] text-white leading-none mb-8"
                style={{ textShadow: '0px 0px 20px rgba(255,215,0,0.3)' }}>
              WHO WE ARE
            </h2>
            <p className="font-body text-[18px] text-[#d1d5db] leading-[29px] mb-5">
              VVS JEWELERS is a family-owned jewelry store based in Dolphin Mall, Miami, Florida. We specialize in high-quality moissanite and lab-grown diamond jewelry with that signature look everyone recognizes.
            </p>
            <p className="font-body text-[18px] text-[#d1d5db] leading-[29px] mb-5">
              From bold Cuban link chains and tennis bracelets to custom name pendants, crosses, and statement pieces — every item is carefully selected or custom-made to deliver maximum shine and luxury at the best possible price.
            </p>
            <p className="font-body text-[18px] text-[#d1d5db] leading-[29px] mb-8">
              We&apos;re not just selling jewelry. We&apos;re helping you express yourself, celebrate your wins, and invest in pieces that last. Whether you&apos;re shopping in-store or online, our goal is simple: to help you shine brighter with jewelry you&apos;ll love to wear every day.
            </p>
            <p className="font-body font-bold text-[20px] text-white leading-[28px]">
              Thank you for supporting a real young owned business.
            </p>
          </div>
          {/* Real diamond stones image */}
          <div className="order-first md:order-last relative aspect-square overflow-hidden bg-black">
            <Image
              src="/about-diamonds.png"
              alt="VVS moissanite and lab-grown diamond stones"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* What Sets Us Apart */}
      <section className="py-12 md:py-[96px] px-5 md:px-[64px] border-t border-brand-border">
        <div className="text-center mb-10 md:mb-16">
          <p className="font-sub font-bold text-[12px] text-brand-primary tracking-[3.6px] uppercase mb-4">Why VVS</p>
          <h2 className="font-heading text-[40px] md:text-[56px] text-white tracking-[-0.5px] mb-2">What Sets Us Apart</h2>
          <p className="font-body text-[16px] md:text-[18px] text-[#d1d5db] max-w-[600px] mx-auto leading-[28px]">
            Six reasons thousands of clients trust us with their most important purchases.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {APART_CARDS.map((card) => (
            <div key={card.heading} className="border border-brand-border p-8 md:p-10 relative overflow-hidden hover:border-brand-secondary transition-colors">
              <div className="w-12 h-12 mb-5 flex items-center justify-center border border-brand-border">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#9e8864" strokeWidth="1.5">
                  <path d={card.iconPath} />
                </svg>
              </div>
              <h3 className="font-sub font-bold text-[16px] text-white tracking-[1px] uppercase mb-3">{card.heading}</h3>
              <p className="font-body font-light text-[15px] text-[#d1d5db] leading-[24px]">{card.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Our Location */}
      <section className="py-12 md:py-[96px] px-5 md:px-[80px] bg-[#0a0a0a] border-t border-brand-border">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-[64px] items-center">
          {/* Bracelet image — LEFT */}
          <div className="relative aspect-square overflow-hidden bg-black order-first">
            <Image
              src="/about-location.png"
              alt="Diamond Cuban link bracelet"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          {/* Content — RIGHT */}
          <div>
            <p className="font-sub font-bold text-[12px] text-brand-primary tracking-[3.6px] uppercase mb-4">VISIT US</p>
            <h2 className="font-heading text-[40px] md:text-[60px] text-white leading-none mb-8"
                style={{ textShadow: '0px 0px 20px rgba(255,215,0,0.3)' }}>
              FIND US IN MIAMI
            </h2>

            <div className="flex gap-4 mb-7">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="#ffd700" className="flex-shrink-0 mt-0.5">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
              <div>
                <p className="font-body font-bold text-[18px] text-white mb-1">Dolphin Mall</p>
                <p className="font-body text-[18px] text-[#d1d5db] leading-[28px]">
                  11401 NW 12th Street<br />Miami, Florida 33172
                </p>
              </div>
            </div>

            <div className="flex gap-4 mb-7">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="#ffd700" className="flex-shrink-0 mt-0.5">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm.5 5v5.25l4.5 2.67-.75 1.23L11 13V7h1.5z"/>
              </svg>
              <div>
                <p className="font-body font-bold text-[18px] text-white mb-1">Store Hours</p>
                <p className="font-body text-[18px] text-[#d1d5db] leading-[28px]">
                  Monday – Saturday: 10:00 AM – 9:00 PM<br />Sunday: 11:00 AM – 7:00 PM
                </p>
              </div>
            </div>

            <div className="flex gap-4 mb-10">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="#ffd700" className="flex-shrink-0 mt-0.5">
                <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
              </svg>
              <div>
                <p className="font-body font-bold text-[18px] text-white mb-1">Contact</p>
                <p className="font-body text-[18px] text-[#d1d5db] leading-[28px]">
                  (305) 555-JEWEL<br />info@vvsjewelers.com
                </p>
              </div>
            </div>

            <a
              href="https://maps.google.com/?q=Dolphin+Mall+Miami+FL"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center border-2 border-white text-white font-body font-bold text-[13px] tracking-[2px] uppercase px-8 py-[14px] hover:bg-white hover:text-black transition-colors"
            >
              GET DIRECTIONS
            </a>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-12 md:py-[96px] px-5 md:px-[64px] border-t border-brand-border">
        <div className="text-center mb-10 md:mb-16">
          <p className="font-sub font-bold text-[12px] text-brand-primary tracking-[3.6px] uppercase mb-4">Testimonials</p>
          <h2 className="font-heading text-[36px] md:text-[48px] text-white tracking-[-0.5px]">What Our Clients Say</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS.map((review) => (
            <div key={review.name} className="border border-brand-border p-8">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className="text-brand-primary text-[14px]">★</span>
                ))}
              </div>
              <p className="font-body font-light text-[15px] text-[#d1d5db] leading-[24px] mb-8">{review.text}</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-secondary to-[#5a4030] flex items-center justify-center flex-shrink-0">
                  <span className="font-heading text-[18px] text-white">{review.initial}</span>
                </div>
                <div>
                  <p className="font-body font-semibold text-[15px] text-white">{review.name}</p>
                  <p className="font-body text-[13px] text-[#6b7280] mt-0.5">{review.label}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-12 md:py-[96px] px-5 md:px-[64px] text-center bg-gradient-to-b from-black to-[#0d0800] border-t border-brand-secondary/20">
        <h2 className="font-heading text-[36px] md:text-[56px] text-white tracking-[-0.5px] mb-6">
          Ready to Find Your Perfect Piece?
        </h2>
        <p className="font-body text-[16px] md:text-[18px] text-[#d1d5db] leading-[28px] max-w-[680px] mx-auto mb-12">
          Visit us in Miami or shop online — every piece is backed by our lifetime quality guarantee.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/collections/all" className="inline-flex items-center justify-center border border-white text-white font-body text-[14px] tracking-[1px] uppercase px-7 py-[13px] hover:bg-white hover:text-black transition-colors">
            SHOP NOW
          </Link>
          <Link href="/pages/custom" className="inline-flex items-center justify-center border border-white/40 text-white font-body text-[14px] tracking-[1px] uppercase px-7 py-[13px] hover:border-white transition-colors">
            START CUSTOM ORDER
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
