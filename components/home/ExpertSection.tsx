const EXPERTS = [
  {
    initial: 'A',
    name: 'Dr. Ama Owusu',
    role: 'Nutritionist',
    bg: '#1a2e1f',
    quote: '"The mineral density in H&H sea moss is exceptional. I recommend it to all my clients seeking natural nutritional support."',
  },
  {
    initial: 'M',
    name: 'Marcus Reid',
    role: 'Performance PT',
    bg: '#1a1a2e',
    quote: '"POWER+ has become a staple in my client protocols. Recovery times have improved dramatically across the board."',
  },
    {
    initial: 'F',
    name: 'Faisal Awan',
    role: 'AI Engineer',
    bg: '#1a1a2e',
    quote: '"Its nice and perfect"',
  },
  {
    initial: 'J',
    name: 'Jade Thompson',
    role: 'Yoga Instructor',
    bg: '#2e1a2e',
    quote: '"I introduce H&H to every one of my wellness retreat attendees. The skin and energy improvements speak for themselves."',
  },
  {
    initial: 'T',
    name: 'Coach Tunde',
    role: 'Boxing Coach',
    bg: '#2e1a1a',
    quote: '"My fighters use Full Spectrum for stamina and recovery. It\'s become non-negotiable in our training camp nutritional plan."',
  },
  {
    initial: 'R',
    name: 'Dr. Rachel Okafor',
    role: 'Nutritional Biochemist',
    bg: '#1a2a2e',
    quote: '"The bioavailability of minerals in wildcrafted sea moss far exceeds synthetic supplements. H&H\'s formulation is exceptional."',
  },
];

export default function ExpertSection() {
  return (
    <section className="bg-[#f8f7f5] py-12 md:py-[80px] overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <h2 className="font-heading font-bold text-[28px] md:text-[48px] text-center mb-10 md:mb-12 max-w-[600px] mx-auto">
          Recommended by top{' '}
          <em className="font-accent italic font-bold text-brand-primary">performers &amp; nutrition experts</em>
        </h2>
        <div className="flex gap-5 overflow-x-auto pb-4" style={{ scrollbarWidth: 'none' }}>
          {EXPERTS.map((expert) => (
            <div
              key={expert.name}
              className="rounded-2xl p-8 min-w-[260px] flex-shrink-0"
              style={{ background: expert.bg }}
            >
              <div className="w-16 h-16 rounded-full bg-white/20 mb-5 flex items-center justify-center text-[24px] font-bold text-white font-heading">
                {expert.initial}
              </div>
              <h3 className="font-heading font-bold text-[18px] text-white mb-1">{expert.name}</h3>
              <p className="font-body text-[13px] text-white/60 mb-4">{expert.role}</p>
              <p className="font-body text-[14px] text-white/80 leading-[1.6]">{expert.quote}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
