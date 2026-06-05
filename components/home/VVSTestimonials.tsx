import Image from 'next/image';

const REVIEWS = [
  { name: 'Marcus T.', product: 'Custom Pendant', text: '"The custom pendant they made for me is absolutely fire. The attention to detail is insane. Everyone asks where I got it from. Worth every penny."', avatar: '/product/review-marcus.jpg' },
  { name: 'David L.', product: 'Engagement Ring', text: '"Bought my fiancée\'s engagement ring here. The whole process was smooth, they walked me through everything. She absolutely loves it. Best decision I made."', avatar: '/product/review-david.jpg' },
  { name: 'Jasmine R.', product: 'Cuban Link Chain', text: '"Quality is unmatched. I\'ve bought from other jewelers before but nothing comes close to what Moses delivers. The Cuban link chain is heavy and clean."', avatar: '/product/review-jasmine.jpg' },
  { name: 'Chris M.', product: 'Tennis Bracelet', text: '"Fast shipping, great communication, and the bracelet looks even better in person. The VVS stones are crystal clear. Highly recommend."', avatar: '/product/review-chris.jpg' },
  { name: 'Tyler B.', product: 'Custom Design', text: '"They helped me design exactly what I wanted. The 3D preview before production was clutch. Final piece came out perfect. 10/10 experience."', avatar: '/product/review-tyler.jpg' },
  { name: 'Nina P.', product: 'Eternity Band', text: '"Been wearing my eternity band every day for a year now. Still looks brand new. The craftsmanship is next level. You get what you pay for."', avatar: '/product/review-nina.jpg' },
];

export default function VVSTestimonials() {
  return (
    <section className="bg-brand-dark py-12 md:py-[96px] px-5 md:px-[80px]">
      <div className="max-w-[1280px] mx-auto">
        <div className="text-center mb-12">
          <h2
            className="font-heading text-[40px] md:text-[60px] text-white"
            style={{ textShadow: '0 0 20px rgba(255,215,0,0.3)' }}
          >
            WHAT OUR CLIENTS SAY
          </h2>
          <p className="font-body italic text-[16px] text-brand-muted mt-4">
            Real feedback from real customers.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {REVIEWS.map((r) => (
            <div key={r.name} className="bg-black border border-brand-card p-8 flex flex-col justify-between gap-4">
              <div>
                <span className="text-brand-primary text-[14px]">★★★★★</span>
                <p className="font-body font-light italic text-[15px] text-[#D1D5DB] leading-[24px] mt-4">
                  {r.text}
                </p>
              </div>
              <div className="flex items-center gap-4 pt-6">
                <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                  <Image src={r.avatar} alt={r.name} fill sizes="48px" className="object-cover" />
                </div>
                <div>
                  <p className="font-body font-light text-[16px] text-white">{r.name}</p>
                  <p className="font-body text-[12px] text-brand-faint">{r.product}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
