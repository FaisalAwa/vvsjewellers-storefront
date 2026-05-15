'use client';

import { useState } from 'react';

const FAQS = [
  {
    q: 'What is sea moss gel?',
    a: 'Sea moss gel is made from wildcrafted Irish sea moss (Chondrus Crispus) that has been soaked and blended into a smooth, nutrient-dense gel. It contains up to 92 of the 102 minerals the human body needs, making it one of the most complete natural superfoods available.',
  },
  {
    q: 'How do I take it?',
    a: 'Take 1-2 tablespoons daily. You can add it to smoothies, juices, teas, soups, or simply take it straight. Most customers prefer adding it to their morning smoothie or stirring it into warm water with lemon.',
  },
  {
    q: 'When will I notice results?',
    a: 'Most customers notice improved energy and digestion within the first 1-2 weeks. Skin improvements typically become visible around weeks 3-4. For more significant health benefits like thyroid support or joint health, allow 6-8 weeks of consistent daily use.',
  },
  {
    q: 'How long does each jar last?',
    a: 'Our 500ml jar provides approximately 30 days of use at the recommended dose of 1-2 tablespoons per day. The 1L jar lasts approximately 60 days. All jars should be refrigerated after opening and used within 30 days.',
  },
  {
    q: 'Are there any side effects?',
    a: 'Sea moss is generally very well tolerated. Some people experience mild detox symptoms (slight digestive changes) during the first few days, which typically subside. If you have a thyroid condition or are on medication, please consult your doctor before use due to the natural iodine content.',
  },
  {
    q: 'What makes your sea moss different?',
    a: "Ours is 100% wildcrafted — never farmed or grown in artificial pools. We harvest from certified sustainable Atlantic waters, blend fresh in small batches with no additives or preservatives, and dispatch within 48 hours. Most brands sell pool-farmed sea moss; ours is the real thing.",
  },
];

export default function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-white py-12 md:py-[80px]">
      <div className="max-w-[800px] mx-auto px-5 md:px-10">
        <p className="font-body text-[16px] font-semibold text-[#4a8c5c] tracking-[0.05em] text-center mb-2">
          Got questions?
        </p>
        <h2 className="font-display font-black text-[48px] md:text-[72px] uppercase text-center mb-10 md:mb-14 leading-none">
          FAQS
        </h2>
        <div>
          {FAQS.map((faq, i) => (
            <div key={i} className="border-b border-[#e0e0e0] py-5">
              <button
                className="w-full flex justify-between items-center text-left font-body font-semibold text-[16px] md:text-[18px] text-[#0d0d0d] cursor-pointer"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                aria-expanded={openIndex === i}
              >
                <span>{faq.q}</span>
                <span className="text-[24px] text-brand-primary ml-4 flex-shrink-0">
                  {openIndex === i ? '−' : '+'}
                </span>
              </button>
              {openIndex === i && (
                <p className="font-body text-[16px] text-[#555] leading-[1.7] mt-4">{faq.a}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
