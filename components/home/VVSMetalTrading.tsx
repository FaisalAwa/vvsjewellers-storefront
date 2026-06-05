import Image from 'next/image';
import Link from 'next/link';

export default function VVSMetalTrading() {
  return (
    <section className="bg-brand-dark py-12 md:py-[96px] px-5 md:px-[80px]">
      <div className="max-w-[1280px] mx-auto flex flex-col gap-12">
        <div className="text-center">
          <p className="font-sub font-bold text-[12px] tracking-[3.6px] uppercase text-[#FFD700] mb-2">
            METAL TRADING
          </p>
          <h2
            className="font-heading text-[40px] md:text-[60px] text-white"
            style={{ textShadow: '0 0 20px rgba(255,215,0,0.3)' }}
          >
            WE BUY YOUR GOLD
          </h2>
          <p className="font-body font-light text-[16px] md:text-[18px] text-[#D1D5DB] leading-[28px] max-w-[672px] mx-auto mt-4">
            Turn your old jewelry into cash. Top dollar paid for gold, platinum, and diamonds. No hassle, instant quote.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="border border-[rgba(255,215,0,0.2)] p-8">
            <h3
              className="font-heading text-[40px] md:text-[60px] text-white leading-[1] mb-6"
              style={{ textShadow: '0 0 20px rgba(255,215,0,0.3)' }}
            >
              Turn Your Gold Into Real Value
            </h3>
            <p className="font-body font-light text-[16px] text-[#D1D5DB] leading-[24px] mb-4">
              We purchase all types of gold jewelry regardless of condition. Whether it&apos;s broken chains, old rings, outdated bracelets, or unworn earrings — we pay competitive rates based on current market prices.
            </p>
            <p className="font-body font-light text-[16px] text-[#D1D5DB] leading-[24px] mb-8">
              Our experienced team evaluates each piece fairly, testing karat purity and weighing accurately to ensure you receive the maximum value for your gold.
            </p>
            <Link
              href="/about"
              className="inline-block border border-white bg-transparent text-white font-body text-[14px] uppercase tracking-[1px] px-8 py-[13px] hover:bg-white hover:text-black transition-all"
            >
              GET A QUOTE
            </Link>
          </div>
          <div className="relative overflow-hidden h-[400px] md:h-[547px]">
            <Image
              src="/home/gold-bars.jpg"
              alt="Gold Bars"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
