const TRUST_ITEMS = [
  'Custom Design Experts',
  'Natural & Lab Diamonds',
  'Worldwide Shipping',
  'Trusted by 3,000+ Clients',
  'GIA Certified',
];

export default function TrustBar() {
  return (
    <div className="bg-[#141414] border-t border-b border-[#2A2A2A] py-[14px] px-16">
      <div className="max-w-[1400px] mx-auto flex items-center justify-center gap-0">
        {TRUST_ITEMS.map((item, i) => (
          <span
            key={item}
            className={`font-body text-[11px] font-semibold tracking-[0.15em] uppercase text-white px-8 relative ${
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
