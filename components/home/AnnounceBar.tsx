export default function AnnounceBar() {
  const text = '🌿 Subscribe & Save 10%  ·  Free Express Delivery on Orders £45+  ·  As seen in  ·  Dragon\'s Den  ·  Women\'s Health  ·  The Guardian  ·  Vogue  ·  Whole Foods  ·  David Lloyd  ·  ';

  return (
    <div className="bg-brand-dark text-white overflow-hidden py-[10px]" aria-hidden="true">
      <div className="marquee-track font-body text-[13px] font-medium" style={{ letterSpacing: '0.04em' }}>
        {text}
        {text}
      </div>
    </div>
  );
}
