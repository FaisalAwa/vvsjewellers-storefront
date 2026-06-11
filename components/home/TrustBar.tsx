const TRUST_ITEMS = [
  'CUSTOM DESIGN EXPERTS',
  'NATURAL & LAB DIAMONDS',
  'WORLDWIDE SHIPPING',
  'TRUSTED BY 2,000+ CLIENTS',
];

export default function TrustBar() {
  return (
    <div className="bg-brand-surface border-t-2 border-b-2 border-brand-primary/10 py-6 md:py-[34px] px-5 md:px-[64px]">
      <div className="max-w-[1312px] mx-auto flex flex-wrap items-center justify-between gap-4">
        {TRUST_ITEMS.map((item) => (
          <div key={item} className="flex items-center gap-3">
            <div className="w-[25px] h-[20px] bg-brand-primary flex-shrink-0"
                 style={{ clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)' }} />
            <span className="font-sub font-bold text-[14px] text-white tracking-[0.7px] uppercase">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
