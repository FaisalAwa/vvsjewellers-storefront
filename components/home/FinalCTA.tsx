import Link from 'next/link';

export default function FinalCTA() {
  return (
    <section className="py-12 md:py-[96px] px-5 md:px-[64px] text-center bg-gradient-to-b from-black to-[#0d0800] border-t border-brand-secondary/20">
      <h2 className="font-heading text-[36px] md:text-[56px] text-white tracking-[-0.5px] mb-6">
        Ready to Upgrade Your Collection?
      </h2>
      <p className="font-body text-[16px] md:text-[18px] text-[#d1d5db] leading-[28px] max-w-[680px] mx-auto mb-12">
        Whether you&apos;re shopping for yourself or someone special, VVS Jewelers has the piece that speaks for you — before you say a word.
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
  );
}
