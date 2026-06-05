import Link from 'next/link';

export default function VVSUpgradeCTA() {
  return (
    <section className="bg-brand-dark border-t border-[#1a1a1a] py-16 md:py-[128px] px-5 md:px-[64px] text-center">
      <div className="max-w-[700px] mx-auto">
        <h2 className="font-heading text-[40px] md:text-[58px] text-white leading-[1] mb-6">
          Ready to Upgrade Your Collection?
        </h2>
        <p className="font-body font-light italic text-[16px] md:text-[18px] text-brand-muted leading-[28px] mb-10 max-w-[628px] mx-auto">
          Whether you&apos;re buying your first piece or building your set — this is where it starts.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/collections/all"
            className="inline-block border border-white bg-transparent text-white font-body text-[14px] uppercase tracking-[1px] px-10 py-[13px] hover:bg-white hover:text-black transition-all text-center"
          >
            SHOP NOW
          </Link>
          <Link
            href="/collections/custom"
            className="inline-block border border-white bg-transparent text-white font-body text-[14px] uppercase tracking-[1px] px-10 py-[13px] hover:bg-white hover:text-black transition-all text-center"
          >
            START CUSTOM ORDER
          </Link>
        </div>
      </div>
    </section>
  );
}
