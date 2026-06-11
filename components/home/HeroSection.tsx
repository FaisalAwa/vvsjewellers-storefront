import Image from 'next/image';
import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="relative min-h-[600px] md:min-h-[831px] bg-black overflow-hidden flex items-center">
      {/* Full-bleed hero image */}
      <div className="absolute inset-0">
        <Image
          src="/hero-pendant.png"
          alt="Diamond Jesus piece pendant on rope chain"
          fill
          priority
          sizes="100vw"
          className="object-cover object-right"
        />
        {/* Dark overlay left side for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/20" />
      </div>

      {/* Content */}
      <div className="relative z-10 px-5 md:px-[64px] max-w-[680px]">
        <p className="font-sub font-bold text-[12px] text-brand-primary tracking-[3.6px] uppercase mb-4">
          PREMIUM JEWELRY
        </p>
        <h1
          className="font-heading text-[44px] md:text-[96px] text-white leading-none tracking-[-2.4px] mb-8"
          style={{ textShadow: '0px 0px 20px rgba(255,215,0,0.3)' }}
        >
          BUILT TO LAST.<br />MADE TO BE WORN.
        </h1>
        <p className="font-body font-light italic text-[16px] md:text-[20px] text-[#d1d5db] leading-[28px] max-w-[565px] mb-12">
          Chains, pendants, bracelets, and custom pieces crafted to stand out — not blend in. From everyday shine to once-in-a-lifetime pieces.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/collections/all"
            className="inline-flex items-center justify-center border border-white text-white font-body text-[14px] tracking-[1px] uppercase px-7 py-[13px] hover:bg-white hover:text-black transition-colors"
          >
            SHOP BESTSELLERS
          </Link>
          <Link
            href="/pages/custom"
            className="inline-flex items-center justify-center border border-white/40 text-white font-body text-[14px] tracking-[1px] uppercase px-7 py-[13px] hover:border-white transition-colors"
          >
            CREATE YOUR CUSTOM PIECE
          </Link>
        </div>
      </div>
    </section>
  );
}
