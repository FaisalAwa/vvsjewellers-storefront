const REVIEWS = [
  {
    text: '"The custom pendant they made for me is absolutely fire. The attention to detail is insane. Everyone asks where I got it from. Worth every penny."',
    name: 'Marcus T.',
    label: 'Verified Customer',
    initial: 'M',
  },
  {
    text: '"Bought my fiancée\'s engagement ring here. The whole process was smooth, they walked me through everything. She absolutely loves it. Best decision I made."',
    name: 'David R.',
    label: 'Verified Customer',
    initial: 'D',
  },
  {
    text: '"Quality is unmatched. I\'ve bought from other jewelers before but nothing comes close to what Moses delivers. The Cuban link chain is heavy and clean."',
    name: 'Jasmine L.',
    label: 'Verified Customer',
    initial: 'J',
  },
  {
    text: '"Fast shipping, great communication, and the bracelet looks even better in person. The VVS stones are crystal clear. Highly recommend."',
    name: 'Chris W.',
    label: 'Verified Customer',
    initial: 'C',
  },
  {
    text: '"They helped me design exactly what I wanted. The 3D preview before production was clutch. Final piece came out perfect. 10/10 experience."',
    name: 'Tyler M.',
    label: 'Verified Customer',
    initial: 'T',
  },
  {
    text: '"Been wearing my eternity band every day for a year now. Still looks brand new. The craftsmanship is next level. You get what you pay for."',
    name: 'Nina K.',
    label: 'Verified Customer',
    initial: 'N',
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-12 md:py-[96px] bg-black">
      <div className="px-5 md:px-[80px]">
        <div className="text-center mb-10 md:mb-16">
          <p className="font-sub font-bold text-[12px] text-brand-primary tracking-[3.6px] uppercase mb-4">Testimonials</p>
          <h2 className="font-heading text-[36px] md:text-[48px] text-white tracking-[-0.5px] mb-2">What Our Clients Say</h2>
          <p className="font-body text-[16px] text-[#9ca3af]">Real feedback from real customers.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS.map((review) => (
            <div key={review.name} className="border border-brand-border p-8">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className="text-brand-primary text-[14px]">★</span>
                ))}
              </div>
              <p className="font-body font-light text-[15px] text-[#d1d5db] leading-[24px] mb-8">{review.text}</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-secondary to-[#5a4030] flex items-center justify-center flex-shrink-0">
                  <span className="font-heading text-[18px] text-white">{review.initial}</span>
                </div>
                <div>
                  <p className="font-body font-semibold text-[15px] text-white">{review.name}</p>
                  <p className="font-body text-[13px] text-[#6b7280] mt-0.5">{review.label}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
