const TRUST_ITEMS = [
  'Custom Design Experts',
  'Natural & Lab Diamonds',
  'Worldwide Shipping',
  'Trusted by 3,000+ Clients',
  'GIA Certified',
];

export default function TrustBar() {
  return (
    <div className="bg-[#141414] border-t border-b border-[#2A2A2A] py-3 md:py-[14px] px-5 md:px-16">
      <div className="max-w-[1400px] mx-auto flex flex-wrap items-center justify-center gap-x-0 gap-y-2">
        {TRUST_ITEMS.map((item, i) => (
          <span
            key={item}
            className={`font-body text-[10px] md:text-[11px] font-semibold tracking-[0.1em] md:tracking-[0.15em] uppercase text-white px-4 md:px-8 relative ${
              i > 0 ? 'before:content-["·"] before:absolute before:left-0 before:text-brand-gold' : ''
            }`}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
