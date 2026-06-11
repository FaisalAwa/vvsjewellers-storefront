import Image from 'next/image';
import Link from 'next/link';

export default function MetalTrading() {
  return (
    <section className="py-12 md:py-[96px] bg-black">
      {/* Centered header */}
      <div className="text-center mb-10 md:mb-16 px-5 md:px-[64px]">
        <p className="font-sub font-bold text-[12px] text-brand-primary tracking-[3.6px] uppercase mb-3">
          METAL TRADING
        </p>
        <h2
          className="font-heading text-[44px] md:text-[60px] text-white tracking-none mb-4"
          style={{ textShadow: '0px 0px 20px rgba(255,215,0,0.3)' }}
        >
          WE BUY YOUR GOLD
        </h2>
        <p className="font-body font-light text-[16px] md:text-[18px] text-[#d1d5db] max-w-[672px] mx-auto leading-[28px]">
          Turn your old jewelry into cash. Top dollar paid for gold, platinum, and diamonds. No hassle, instant quote.
        </p>
      </div>

      {/* Two-column: text left, image right */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 px-5 md:px-[80px] items-start">
        {/* Text content — no card, just black bg */}
        <div>
          <h3
            className="font-heading text-[36px] md:text-[60px] text-white leading-[1.0] mb-6"
            style={{ textShadow: '0px 0px 20px rgba(255,215,0,0.3)' }}
          >
            Turn Your Gold Into<br />Real Value
          </h3>
          <p className="font-body font-light text-[16px] text-[#d1d5db] leading-[24px] mb-5">
            We purchase all types of gold jewelry regardless of condition. Whether it&apos;s broken chains, old rings, outdated bracelets, or unworn earrings — we pay competitive rates based on current market prices.
          </p>
          <p className="font-body font-light text-[16px] text-[#d1d5db] leading-[24px] mb-10">
            Our experienced team evaluates each piece fairly, testing karat purity and weighing accurately to ensure you receive the maximum value for your gold.
          </p>
          <Link
            href="/pages/get-a-quote"
            className="inline-flex items-center border border-white text-white font-body text-[14px] tracking-[1px] uppercase px-8 py-[13px] hover:bg-white hover:text-black transition-colors"
          >
            GET A QUOTE
          </Link>
        </div>
        {/* Gold bars image */}
        <div className="relative h-[360px] md:h-[540px] overflow-hidden bg-black">
          <Image
            src="/metal-gold-bars.png"
            alt="Gold bars and bullion"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}
