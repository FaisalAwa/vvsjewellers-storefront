import Image from 'next/image';
import Link from 'next/link';

export default function VVSHero() {
  return (
    <section className="relative w-full overflow-hidden h-[560px] md:h-[831px]">
      <Image
        src="/home/hero-bg.jpg"
        alt="VVS Jewelers — Built to Last"
        fill
        sizes="100vw"
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent" />
      <div className="absolute inset-0 flex items-end md:items-start pb-10 md:pb-0 px-5 md:px-0">
        <div className="md:absolute md:left-16 md:top-[264px] w-full md:w-[565px] max-w-full">
          <p className="font-sub font-bold text-[12px] tracking-[3.6px] uppercase text-[#FFD700] mb-2">
            PREMIUM JEWELRY
          </p>
          <h1
            className="font-heading text-[40px] md:text-[96px] text-white leading-[1] tracking-[-1px] md:tracking-[-2.4px] mb-4 md:mb-6"
            style={{ textShadow: '0 0 20px rgba(255,215,0,0.3)' }}
          >
            BUILT TO LAST.<br />MADE TO BE WORN.
          </h1>
          <p className="font-body font-light italic text-[14px] md:text-[20px] text-[#D1D5DB] leading-[22px] md:leading-[28px] mb-6 md:mb-8 max-w-[500px] hidden sm:block">
            Chains, pendants, bracelets, and custom pieces crafted to stand out — not blend in. From everyday shine to once-in-a-lifetime pieces.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
            <Link
              href="/collections/all"
              className="inline-block border border-white bg-transparent text-white font-body text-[12px] md:text-[14px] uppercase tracking-[1px] px-6 md:px-8 py-[11px] md:py-[13px] hover:bg-white hover:text-black transition-all text-center"
            >
              SHOP BESTSELLERS
            </Link>
            <Link
              href="/collections/custom"
              className="inline-block border border-white bg-transparent text-white font-body text-[12px] md:text-[14px] uppercase tracking-[1px] px-6 md:px-8 py-[11px] md:py-[13px] hover:bg-white hover:text-black transition-all text-center"
            >
              CREATE YOUR CUSTOM PIECE
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
