import Image from 'next/image';
import Link from 'next/link';

export default function CustomSection() {
  return (
    <section className="py-12 md:py-[96px] bg-black">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-[80px] px-5 md:px-[80px] items-center">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-black">
          <Image
            src="/custom-pendant.png"
            alt="Custom diamond KR monogram pendant on Cuban link chain"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        {/* Content */}
        <div>
          <h2
            className="font-heading text-[40px] md:text-[60px] text-white leading-[1.0] mb-6"
            style={{ textShadow: '0px 0px 20px rgba(255,215,0,0.3)' }}
          >
            Your Vision. Fully Custom.
          </h2>
          <p className="font-body font-light italic text-[18px] text-[#d1d5db] leading-[28px] mb-4">
            Whether it&apos;s a custom pendant, grillz, or the perfect engagement ring — we design it with you, down to the smallest detail.
          </p>
          <p className="font-body font-light text-[16px] text-[#9ca3af] leading-[24px] mb-8">
            You don&apos;t pick from a catalog.<br />You create something that&apos;s yours.
          </p>
          <p className="font-sub font-semibold text-[14px] text-brand-secondary tracking-[1.4px] uppercase mb-4">
            WHAT YOU GET:
          </p>
          <ul className="space-y-3 mb-12">
            {[
              '1-on-1 design consultation',
              '3D previews before production',
              'Choice of diamonds, gold, and finishes',
              'Precision-crafted final piece',
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 font-body font-light text-[16px] text-[#d1d5db]">
                <span className="text-brand-secondary mt-[2px] flex-shrink-0">•</span>
                {item}
              </li>
            ))}
          </ul>
          <Link
            href="/pages/custom"
            className="inline-flex items-center border border-white text-white font-body text-[14px] tracking-[1px] uppercase px-8 py-[13px] hover:bg-white hover:text-black transition-colors"
          >
            START YOUR CUSTOM DESIGN →
          </Link>
        </div>
      </div>
    </section>
  );
}
