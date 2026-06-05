import Image from 'next/image';
import Link from 'next/link';

const FEATURES = [
  '1-on-1 design consultation',
  '3D previews before production',
  'Choice of diamonds, gold, and finishes',
  'Precision-crafted final piece',
];

export default function VVSCustomSection() {
  return (
    <section className="bg-black py-12 md:py-[96px] px-5 md:px-[80px]">
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="relative aspect-square overflow-hidden order-first">
          <Image
            src="/home/custom-jewelry.jpg"
            alt="Custom Jewelry by VVS Jewelers"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div>
          <h2
            className="font-heading text-[40px] md:text-[60px] text-white leading-[1] mb-6"
            style={{ textShadow: '0 0 20px rgba(255,215,0,0.3)' }}
          >
            Your Vision. Fully Custom.
          </h2>
          <p className="font-body font-light italic text-[16px] md:text-[18px] text-[#D1D5DB] leading-[28px] mb-4">
            Whether it&apos;s a custom pendant, grillz, or the perfect engagement ring — we design it with you, down to the smallest detail.
          </p>
          <p className="font-body font-light text-[16px] text-brand-muted leading-[24px] mb-6">
            You don&apos;t pick from a catalog.<br />You create something that&apos;s yours.
          </p>
          <p className="font-body font-semibold text-[14px] text-brand-primary tracking-[1.4px] uppercase mb-4">
            WHAT YOU GET:
          </p>
          <ul className="flex flex-col gap-3 mb-8">
            {FEATURES.map((f) => (
              <li key={f} className="flex items-start gap-3 font-body font-light text-[16px] text-[#D1D5DB]">
                <span className="text-brand-primary mt-[2px]">•</span>
                {f}
              </li>
            ))}
          </ul>
          <Link
            href="/collections/custom"
            className="inline-block border border-white bg-transparent text-white font-body text-[14px] uppercase tracking-[1px] px-8 py-[13px] hover:bg-white hover:text-black transition-all"
          >
            START YOUR CUSTOM DESIGN →
          </Link>
        </div>
      </div>
    </section>
  );
}
