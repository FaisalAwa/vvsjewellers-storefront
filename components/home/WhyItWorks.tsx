import Image from 'next/image';

export default function WhyItWorks() {
  return (
    <section className="bg-white py-12 md:py-[80px]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <h2 className="font-heading font-bold text-[32px] md:text-[48px] text-center mb-10 md:mb-12">
          Why it{' '}
          <em className="font-accent italic font-bold text-brand-primary not-italic">works</em>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {/* Card 1: 92 minerals */}
          <div className="bg-[#f0ede8] rounded-2xl p-8 overflow-hidden">
            <span className="bg-badge-bg text-badge-text font-body font-semibold text-[13px] rounded-[100px] px-3 py-1 inline-block mb-4">
              92 Essential Minerals
            </span>
            <h3 className="font-heading font-bold text-[22px] mb-3">92 essential minerals</h3>
            <p className="font-body text-[15px] text-[#555] leading-[1.6]">
              Sea moss contains 92 of the 102 minerals your body needs — all in one jar, naturally bioavailable.
            </p>
            <div className="relative w-full h-[200px] mt-6">
              <Image
                src="/product-why-it-works.png"
                alt="Sea Moss Product"
                fill
                className="object-cover rounded-xl"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
          </div>
          {/* Card 2: Complete nutrition */}
          <div className="bg-[#f5f3ee] rounded-2xl p-8">
            <span className="bg-badge-bg text-badge-text font-body font-semibold text-[13px] rounded-[100px] px-3 py-1 inline-block mb-4">
              Complete Nutrition
            </span>
            <h3 className="font-heading font-bold text-[22px] mb-3">Complete nutrition in every spoonful</h3>
            <p className="font-body text-[15px] text-[#555] leading-[1.6]">
              Macro minerals, trace minerals, vitamins, and antioxidants — nothing synthetic added.
            </p>
            <div className="flex gap-2 mt-5 flex-wrap">
              {['Low Calorie', '92 Minerals', 'Vegan'].map((tag) => (
                <span key={tag} className="bg-white rounded-lg px-4 py-2 text-[13px] font-semibold font-body">{tag}</span>
              ))}
            </div>
          </div>
          {/* Card 3: Trusted */}
          <div className="bg-[#faf8f4] rounded-2xl p-8">
            <span className="bg-badge-bg text-badge-text font-body font-semibold text-[13px] rounded-[100px] px-3 py-1 inline-block mb-4">
              2,400+ Reviews
            </span>
            <h3 className="font-heading font-bold text-[22px] mb-3">Trusted by thousands of customers</h3>
            <p className="font-body text-[15px] text-[#555] leading-[1.6]">
              Over 2,400 five-star reviews from people who&apos;ve transformed their health.
            </p>
            <div className="flex items-center mt-5">
              <div className="flex">
                {['#d4c5b0', '#c4b09a', '#b49f8a', '#a48f7a'].map((color, i) => (
                  <div key={i} className="w-9 h-9 rounded-full border-2 border-white -mr-2 last:mr-0" style={{ background: color }} />
                ))}
              </div>
              <span className="font-body text-[13px] text-[#555] ml-6">+2,400 happy customers</span>
            </div>
          </div>
          {/* Card 4: Energy */}
          <div className="bg-[#f2efe9] rounded-2xl p-8">
            <div className="text-[32px] mb-3">⚡</div>
            <h3 className="font-heading font-bold text-[22px] mb-3">Energy without the crash</h3>
            <p className="font-body text-[15px] text-[#555] leading-[1.6]">
              Natural iron and B vitamins support sustained energy levels — no stimulants, no jitters.
            </p>
          </div>
          {/* Card 5: Wildcrafted (spans 2 cols) */}
          <div className="bg-brand-primary rounded-2xl p-8 sm:col-span-2 md:col-span-2">
            <div className="text-[32px] mb-3">🌊</div>
            <h3 className="font-heading font-bold text-[22px] mb-3 text-white">
              Wildcrafted ingredients, responsibly sourced
            </h3>
            <p className="font-body text-[15px] text-white/80 leading-[1.6]">
              Hand-harvested from Atlantic waters with strict sustainability standards. Pure, unprocessed, and potent.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
