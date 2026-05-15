const ITEMS = [
  {
    icon: '🌳',
    title: 'Tree Planting',
    body: 'For every order placed, we plant one tree in partnership with certified reforestation projects across the UK and Caribbean.',
  },
  {
    icon: '🌊',
    title: 'Ocean Stewardship',
    body: 'Our wildcrafting practices actively support ocean regeneration. We harvest less than 10% of available sea moss in any given area.',
  },
  {
    icon: '♻️',
    title: 'Minimal Packaging',
    body: 'All packaging is 100% recyclable or compostable. We use soy-based inks and avoid plastic wherever possible.',
  },
];

export default function Sustainability() {
  return (
    <section className="bg-brand-primary py-12 md:py-[80px] relative overflow-hidden">
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(135deg, rgba(0,0,0,0.3) 0%, transparent 60%)' }}
      />
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 relative z-10">
        <div className="text-center mb-10 md:mb-14">
          <span className="bg-white/20 text-white font-body font-semibold text-[13px] rounded-[100px] px-3 py-1 inline-block mb-5">
            🌱 Sustainability
          </span>
          <h2 className="font-heading font-bold text-[32px] md:text-[48px] text-white mb-2">Doing good for you</h2>
          <h2 className="font-accent font-bold italic text-[32px] md:text-[48px] text-[#6ab57d]">and the planet.</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ITEMS.map((item) => (
            <div
              key={item.title}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-10 text-center border border-white/20"
            >
              <div className="text-[48px] mb-5">{item.icon}</div>
              <h3 className="font-heading font-bold text-[22px] text-white mb-3">{item.title}</h3>
              <p className="font-body text-[15px] text-white/80 leading-[1.6]">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
