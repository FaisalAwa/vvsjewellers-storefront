import Footer from 'components/layout/footer';
import Newsletter from 'components/home/Newsletter';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About VVS Jewelers — Family Owned, Miami Based',
  description: 'VVS Jewelers — family-owned jewelry store in Dolphin Mall, Miami. Specializing in moissanite, lab-grown diamonds, custom pieces, and gold buying.',
};

const FEATURES = [
  {
    title: 'Physical Store in Miami',
    description: 'Located inside Dolphin Mall, Miami. Come see us, touch the pieces, and experience the quality in person.',
    svg: 'M13.5 21v-7.5a.75.75 0 01.75-.75h3a.75.75 0 01.75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349m-16.5 11.65V9.35m0 0a3.001 3.001 0 003.75-.615A2.993 2.993 0 009.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 002.25 1.016c.896 0 1.7-.393 2.25-1.016a3.001 3.001 0 003.75.614m-16.5 0a3.004 3.004 0 01-.621-4.72L4.318 3.44A1.5 1.5 0 015.378 3h13.243a1.5 1.5 0 011.06.44l1.19 1.189a3 3 0 01-.621 4.72m-13.5 8.65h3.75a.75.75 0 00.75-.75V13.5a.75.75 0 00-.75-.75H6.75a.75.75 0 00-.75.75v3.75c0 .415.336.75.75.75z',
  },
  {
    title: 'Premium Moissanite',
    description: 'Same brilliance as diamonds. Same luxury looks. At the moissanite price tag. Quality you can see and feel.',
    svg: 'M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z',
  },
  {
    title: 'Custom Design',
    description: 'Want something unique? We create custom pieces and made-to-order jewelry. From concept to completion, we bring your vision to life.',
    svg: 'M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z',
  },
  {
    title: 'We Buy Gold',
    description: 'Got old or scrap jewelry? We buy it. Fast, transparent pricing and instant payment. Turn your unused gold into cash.',
    svg: 'M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
  },
  {
    title: 'Fast Worldwide Shipping',
    description: 'Whether you\'re in Miami or across the globe, we ship fast with insured delivery. Your jewelry arrives safe and ready to wear.',
    svg: 'M6.115 5.19l.319 1.913A6 6 0 008.11 10.36L9.75 12l-.387.775c-.217.433-.132.956.21 1.298l1.348 1.348c.21.21.329.497.329.795v1.089c0 .426.24.815.622 1.006l.153.076c.433.217.956.132 1.298-.21l.723-.723a8.7 8.7 0 002.288-4.042 1.087 1.087 0 00-.358-1.099l-1.33-1.108c-.251-.21-.582-.299-.905-.245l-1.17.195a1.125 1.125 0 01-.98-.314l-.295-.295a1.125 1.125 0 010-1.591l.13-.132a1.125 1.125 0 011.3-.21l.603.302a.809.809 0 001.086-1.086L14.25 7.5l1.256-.837a4.5 4.5 0 001.528-1.732l.146-.292M6.115 5.19A9 9 0 1017.18 4.64M6.115 5.19A8.965 8.965 0 0112 3c1.929 0 3.716.607 5.18 1.64',
  },
  {
    title: 'GRA Certificates',
    description: 'Many of our pieces come with GRA certificates. You\'re not buying jewelry — you\'re buying certified quality and authenticity.',
    svg: 'M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z',
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center bg-brand-dark overflow-hidden px-5 md:px-[80px] py-16 md:py-[100px]">
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 to-brand-dark" />
        <div className="relative z-10 max-w-[700px]">
          <span className="font-body text-[11px] font-semibold tracking-[3px] uppercase text-brand-primary block mb-5">About VVS Jewelers</span>
          <h1 className="font-heading font-black text-[40px] md:text-[64px] uppercase leading-[1.0] text-white mb-6">
            Family Owned.<br />Miami Based.<br />Built to Shine.
          </h1>
          <p className="font-body text-[15px] text-[#9A9A9A] leading-[1.8] max-w-[560px]">
            From our store in Dolphin Mall to customers worldwide — we deliver premium moissanite and lab-grown diamond jewelry that doesn&apos;t compromise on quality or style.
          </p>
        </div>
      </section>

      {/* Who We Are */}
      <section className="bg-[#111111] border-t border-[#2A2A2A] py-12 md:py-[100px] px-5 md:px-[80px]">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-[80px] items-center">
          <div>
            <span className="font-body text-[11px] font-semibold tracking-[3px] uppercase text-brand-primary block mb-4">Our Story</span>
            <h2 className="font-heading font-black text-[28px] md:text-[42px] uppercase text-white mb-6">Who We Are</h2>
            <div className="flex flex-col gap-4 font-body text-[14px] text-[#9A9A9A] leading-[1.8]">
              <p>
                <strong className="text-white">VVS JEWELERS</strong> is a family-owned jewelry store based in Dolphin Mall, Miami, Florida. We specialize in high-quality moissanite and lab-grown diamond jewelry with that signature look everyone recognizes.
              </p>
              <p>
                From bold Cuban link chains and tennis bracelets to custom name pendants, crosses, and statement pieces — every item is carefully selected or custom-made to deliver maximum shine and luxury at the best possible price.
              </p>
              <p>
                We&apos;re not just selling jewelry. We&apos;re helping you express yourself, celebrate your wins, and invest in pieces that last. Whether you&apos;re shopping in store or online, our goal is simply to help you shine brighter.
              </p>
              <p className="text-white font-semibold">Thank you for supporting a real young owned business.</p>
            </div>
          </div>
          <div className="relative aspect-[4/5] bg-[#141414] border border-[#2A2A2A] overflow-hidden order-first md:order-last">
            <Image
              src="/home/Container.png"
              alt="VVS Jewelers diamond collection"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* What Sets Us Apart */}
      <section className="bg-brand-dark border-t border-[#2A2A2A] py-12 md:py-[100px] px-5 md:px-[80px]">
        <div className="max-w-[1280px] mx-auto">
          <span className="font-body text-[11px] font-semibold tracking-[3px] uppercase text-brand-primary block mb-3 text-center">Why Choose Us</span>
          <h2 className="font-heading font-black text-[28px] md:text-[42px] uppercase text-white text-center mb-3">What Sets Us Apart</h2>
          <p className="font-body text-[14px] text-[#9A9A9A] text-center mb-10 md:mb-[50px]">We&apos;re not just selling jewelry. Here&apos;s what makes us different.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            {FEATURES.map((feature) => (
              <div key={feature.title} className="bg-[#111111] border border-[#2A2A2A] p-6 md:p-8">
                <div className="w-10 h-10 border border-brand-primary flex items-center justify-center mb-5">
                  <svg className="w-5 h-5 text-brand-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={feature.svg} />
                  </svg>
                </div>
                <h3 className="font-heading font-bold text-[15px] uppercase text-white mb-3">{feature.title}</h3>
                <p className="font-body text-[13px] text-[#9A9A9A] leading-[1.7]">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Find Us in Miami */}
      <section className="bg-[#111111] border-t border-[#2A2A2A] py-12 md:py-[100px] px-5 md:px-[80px]">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-[80px] items-center">
          <div className="relative aspect-[4/3] bg-[#141414] border border-[#2A2A2A] overflow-hidden">
            <Image
              src="/about/store.png"
              alt="VVS Jewelers Dolphin Mall Miami store"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div>
            <span className="font-body text-[11px] font-semibold tracking-[3px] uppercase text-brand-primary block mb-4">Visit Us</span>
            <h2 className="font-heading font-black text-[28px] md:text-[40px] uppercase text-white mb-8">Find Us in Miami</h2>
            <div className="flex flex-col gap-6">
              <div className="flex gap-4 items-start">
                <span className="text-brand-primary mt-[2px] flex-shrink-0">📍</span>
                <div>
                  <p className="font-body text-[11px] uppercase tracking-[1px] text-[#9A9A9A] mb-1">Address</p>
                  <p className="font-body text-[14px] text-white leading-[1.7]">Dolphin Mall<br />11401 NW 12th Street<br />Miami FL 33172</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <span className="text-brand-primary mt-[2px] flex-shrink-0">🕐</span>
                <div>
                  <p className="font-body text-[11px] uppercase tracking-[1px] text-[#9A9A9A] mb-1">Store Hours</p>
                  <p className="font-body text-[14px] text-white leading-[1.7]">Monday – Saturday: 10:00 AM – 9:00 PM<br />Sunday: 10:00 AM – 7:00 PM</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <span className="text-brand-primary mt-[2px] flex-shrink-0">✉</span>
                <div>
                  <p className="font-body text-[11px] uppercase tracking-[1px] text-[#9A9A9A] mb-1">Contact</p>
                  <p className="font-body text-[14px] text-white">info@vvsjewelers.com</p>
                </div>
              </div>
            </div>
            <a href="https://maps.google.com/?q=Dolphin+Mall+Miami+FL" target="_blank" rel="noopener noreferrer"
              className="mt-8 inline-block border border-white text-white font-heading font-bold text-[12px] uppercase tracking-[1.5px] px-8 py-[14px] hover:bg-white hover:text-black transition-all">
              Get Directions
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-dark border-t border-[#2A2A2A] py-12 md:py-[100px] px-5 md:px-[80px] text-center">
        <div className="max-w-[700px] mx-auto">
          <h2 className="font-heading font-black text-[28px] md:text-[40px] uppercase text-white mb-4">Ready to Upgrade?</h2>
          <p className="font-body text-[14px] text-[#9A9A9A] mb-10">Shop our latest collection or create something completely custom.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/collections/all" className="inline-block border border-white text-white font-heading font-bold text-[12px] uppercase tracking-[1.5px] px-10 py-[14px] hover:bg-white hover:text-black transition-all text-center">
              Shop Collection
            </Link>
            <Link href="/collections/custom" className="inline-block bg-brand-primary text-black font-heading font-bold text-[12px] uppercase tracking-[1.5px] px-10 py-[14px] hover:opacity-90 transition-opacity text-center">
              Custom Order
            </Link>
          </div>
        </div>
      </section>

      <Newsletter />
      <Footer />
    </>
  );
}
