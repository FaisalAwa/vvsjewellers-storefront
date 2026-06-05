const TRUST_ITEMS = [
  'CUSTOM DESIGN EXPERTS',
  'NATURAL & LAB DIAMONDS',
  'WORLDWIDE SHIPPING',
  'TRUSTED BY 2,000+ CLIENTS',
];

export default function VVSTrustBar() {
  return (
    <div className="bg-brand-dark border-t-2 border-b-2 border-[rgba(255,215,0,0.1)] py-[34px] px-5 md:px-[64px]">
      <div className="max-w-[1312px] mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 flex-wrap">
        {TRUST_ITEMS.map((text) => (
          <div key={text} className="flex items-center gap-3">
            <svg width="25" height="20" viewBox="0 0 25 20" fill="none">
              <path d="M12.5 1L15.9 7.26L23 8.27L18 13.14L19.18 20L12.5 16.77L5.82 20L7 13.14L2 8.27L9.1 7.26L12.5 1Z" fill="#9E8864" stroke="#9E8864" strokeWidth="1" strokeLinejoin="round"/>
            </svg>
            <span className="font-sub font-bold text-[14px] tracking-[0.7px] uppercase text-white whitespace-nowrap">
              {text}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
