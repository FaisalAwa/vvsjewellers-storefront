const FEATURES = [
  {
    icon: '🌿',
    title: 'Wildcrafted All-Natural Sea Moss',
    body: 'Hand-harvested from the pristine Atlantic coast, our sea moss is never farmed or artificially cultivated. What you get is pure, mineral-rich, wildcrafted goodness.',
  },
  {
    icon: '✨',
    title: 'Supports Skin Vitality',
    body: 'Rich in collagen-supporting minerals and antioxidants, sea moss nourishes your skin from within. Customers consistently report clearer, more radiant skin within weeks.',
  },
  {
    icon: '⚡',
    title: 'Helps Sustain Natural Energy',
    body: 'Unlike caffeine or synthetic supplements, sea moss provides sustained, natural energy through iron, B vitamins, and trace minerals that your body absorbs efficiently.',
  },
  {
    icon: '🌱',
    title: 'Supports Digestive Balance',
    body: 'The natural prebiotics and fibre in sea moss feed good gut bacteria, reduce bloating, and support a healthy digestive system — the foundation of overall wellbeing.',
  },
];

export default function PureSource() {
  return (
    <section className="bg-[#f5f2ec] py-12 md:py-[80px]">
      <div className="max-w-[800px] mx-auto px-5 md:px-10">
        <h2 className="font-heading font-bold text-[32px] md:text-[48px] text-center mb-2">
          Pure Source.
        </h2>
        <h2 className="font-accent font-bold italic text-[32px] md:text-[48px] text-brand-primary text-center mb-10 md:mb-14">
          Proven Tradition.
        </h2>
        <div className="flex flex-col gap-8">
          {FEATURES.map((feature) => (
            <div key={feature.title} className="flex items-start gap-6">
              <div className="w-14 h-14 rounded-full bg-brand-primary flex items-center justify-center text-[22px] flex-shrink-0">
                {feature.icon}
              </div>
              <div>
                <h3 className="font-heading font-bold text-[20px] mb-2">{feature.title}</h3>
                <p className="font-body text-[16px] text-[#555] leading-[1.6]">{feature.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
