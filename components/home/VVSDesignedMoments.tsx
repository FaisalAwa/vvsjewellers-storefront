import Image from 'next/image';
import Link from 'next/link';

export default function VVSDesignedMoments() {
  return (
    <section className="bg-brand-dark py-12 md:py-[96px] overflow-hidden">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 min-h-[585px] items-center">
        <div className="px-5 md:px-[80px] py-12 md:py-0">
          <h2
            className="font-heading text-[40px] md:text-[60px] text-white leading-[1] mb-4"
            style={{ textShadow: '0 0 20px rgba(255,215,0,0.3)' }}
          >
            Designed for Moments That Matter
          </h2>
          <p className="font-body font-light italic text-[16px] md:text-[18px] text-[#E5E7EB] leading-[28px] mb-4">
            Custom engagement rings built to last forever — not just look good on the day.
          </p>
          <p className="font-body font-light text-[16px] text-[#D1D5DB] leading-[24px] mb-8">
            From classic solitaires to fully iced designs, we help you create a ring that actually reflects your story.
          </p>
          <Link
            href="/collections/engagement-rings"
            className="inline-block border border-white bg-transparent text-white font-body text-[14px] uppercase tracking-[1px] px-8 py-[13px] hover:bg-white hover:text-black transition-all"
          >
            DESIGN YOUR RING →
          </Link>
        </div>
        <div className="relative overflow-hidden h-[400px] md:h-full md:min-h-[585px] order-first md:order-last">
          <Image
            src="/home/engagement-ring.jpg"
            alt="Custom Engagement Ring"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-bottom"
          />
        </div>
      </div>
    </section>
  );
}
