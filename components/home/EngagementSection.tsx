import Image from 'next/image';
import Link from 'next/link';

export default function EngagementSection() {
  return (
    <section className="py-12 md:py-[80px] bg-black">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-[80px] px-5 md:px-[80px] items-center">
        {/* Content — LEFT on desktop */}
        <div className="order-2 md:order-1">
          <h2
            className="font-heading text-[40px] md:text-[60px] text-white leading-[1.0] mb-6"
            style={{ textShadow: '0px 0px 20px rgba(255,215,0,0.3)' }}
          >
            DESIGNED FOR MOMENTS THAT MATTER
          </h2>
          <p className="font-body font-light italic text-[18px] text-[#e5e7eb] leading-[28px] mb-4">
            Custom engagement rings built to last forever — not just look good on the day.
          </p>
          <p className="font-body font-light text-[16px] text-[#d1d5db] leading-[24px] mb-12">
            From classic solitaires to fully iced designs, we help you create a ring that actually reflects your story.
          </p>
          <Link
            href="/collections/engagement-rings"
            className="inline-flex items-center border border-white text-white font-body text-[14px] tracking-[1px] uppercase px-8 py-[13px] hover:bg-white hover:text-black transition-colors"
          >
            DESIGN YOUR RING →
          </Link>
        </div>
        {/* Image — RIGHT on desktop, first on mobile */}
        <div className="relative h-[340px] md:h-[540px] overflow-hidden bg-black order-first md:order-last">
          <Image
            src="/engagement-ring.png"
            alt="Exploded view of custom diamond engagement ring"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-contain object-center"
          />
        </div>
      </div>
    </section>
  );
}
