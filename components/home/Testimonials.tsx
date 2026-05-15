const REVIEWS = [
  { initial: 'S', name: 'Sarah M.', location: 'London', color: '#d4c5b0', quote: "I've been using Full Spectrum for 3 months and my skin has completely transformed. My energy levels are through the roof. I can't imagine going back to life without it." },
  { initial: 'J', name: 'James T.', location: 'Manchester', color: '#c4b09a', quote: "As someone who works out 5 days a week, recovery has always been my biggest challenge. Since starting POWER+ I'm recovering in half the time and feel stronger than ever." },
  { initial: 'P', name: 'Priya K.', location: 'Birmingham', color: '#b49f8a', quote: "I bought Immunity for my whole family during winter. Not one cold all season. The taste is mild and it mixes so easily into smoothies. Will be ordering on subscription forever." },
  { initial: 'O', name: 'Oliver S.', location: 'Edinburgh', color: '#a48f7a', quote: "What sold me was the Dragon's Den appearance. What kept me was the results. My digestion has improved dramatically and I've lost 4kg without even trying. Incredible product." },
  { initial: 'E', name: 'Emma L.', location: 'Bristol', color: '#947f6a', quote: "My thyroid results have improved since starting Full Spectrum. My doctor noticed the difference before I even mentioned the sea moss. Genuinely life-changing." },
  { initial: 'M', name: 'Marcus B.', location: 'Leeds', color: '#846f5a', quote: "I'm a personal trainer and I recommend H&H to all my clients now. The quality is unmatched. Fresh, potent, and you can taste the difference from other brands immediately." },
];

export default function Testimonials() {
  return (
    <section className="bg-brand-primary py-12 md:py-[80px]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="text-center mb-4">
          <h2 className="font-heading font-bold text-[32px] md:text-[48px] text-white mb-4">
            Don&apos;t take our{' '}
            <em className="font-accent italic font-bold">word for it.</em>
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-3 mb-10 md:mb-12">
            <span className="text-[#f4a81d]">★★★★★</span>
            <span className="font-body text-[15px] md:text-[16px] font-semibold text-white">Excellent</span>
            <span className="font-body text-[15px] md:text-[16px] text-white/70">2,400+ reviews on Trustpilot</span>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {REVIEWS.map((review) => (
            <div key={review.name} className="bg-white rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center font-bold text-[16px]"
                  style={{ background: review.color }}
                >
                  {review.initial}
                </div>
                <div>
                  <p className="font-body font-semibold text-[15px]">{review.name}</p>
                  <p className="font-body text-[13px] text-[#888]">{review.location} · Verified</p>
                </div>
                <span className="text-[#f4a81d] text-[13px] ml-auto">★★★★★</span>
              </div>
              <p className="font-body text-[15px] leading-[1.6] text-[#555]">&ldquo;{review.quote}&rdquo;</p>
            </div>
          ))}
        </div>
        <div className="text-center">
          <a
            href="https://www.trustpilot.com"
            className="border-[1.5px] border-white/60 text-white font-body font-semibold text-[16px] px-8 py-4 rounded-lg tracking-[0.02em] hover:bg-white hover:text-brand-primary transition-colors inline-block"
          >
            Read all reviews on Trustpilot
          </a>
        </div>
      </div>
    </section>
  );
}
