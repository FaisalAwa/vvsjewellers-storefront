import Image from 'next/image';

const STATS = [
  { number: '92', label: 'Essential minerals in every jar' },
  { number: '2,400+', label: 'Five-star verified reviews' },
  { number: '30 Day', label: 'Money back guarantee' },
];

const MEDIA = ["Women's Health", 'Vogue', 'The Guardian', 'Whole Foods'];

export default function DragonsDen() {
  return (
    <section className="bg-brand-dark py-12 md:py-[80px]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="bg-brand-primary rounded-lg px-6 py-3 text-center mb-10 md:mb-12">
          <p className="font-body text-[12px] md:text-[13px] font-bold text-white tracking-[0.1em] uppercase">
            AS SEEN ON BBC DRAGON&apos;S DEN · SERIES 22 · BBC ONE
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-center">
          <div>
            <p className="font-body text-[13px] font-bold text-brand-primary tracking-[0.1em] uppercase mb-4">
              BBC | DRAGON&apos;S DEN · NATIONAL TELEVISION
            </p>
            <h2 className="font-heading font-extrabold text-[32px] md:text-[48px] text-white leading-[1.1] mb-6">
              Recognised by the Dragons.
            </h2>
            <p className="font-body text-[15px] md:text-[16px] text-white/70 leading-[1.7] mb-8">
              Our appearance on BBC One&apos;s Dragon&apos;s Den validated what our customers already knew — Health &amp; Holistics is the UK&apos;s most trusted sea moss brand. The Dragons were captivated by our unique blend and proven results.
            </p>
            <blockquote className="border-l-[3px] border-brand-primary pl-5 mb-8">
              <p className="font-accent italic text-[18px] text-white/90 leading-[1.6]">
                &ldquo;The most compelling wellness brand we&apos;ve seen this series.&rdquo;
              </p>
            </blockquote>
            <div className="grid grid-cols-3 gap-4 md:gap-6">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="font-heading font-extrabold text-[28px] md:text-[40px] text-brand-primary leading-none">{stat.number}</p>
                  <p className="font-body text-[14px] text-white/60 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative rounded-2xl overflow-hidden">
            <Image
              src="/dragons-den.jpg"
              alt="BBC Dragons Den"
              width={600}
              height={450}
              className="object-cover rounded-2xl w-full"
              sizes="50vw"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-8">
              <div className="flex gap-4 flex-wrap items-center">
                {MEDIA.map((logo, i) => (
                  <span key={logo} className="font-body text-[13px] font-semibold text-white/80">
                    {logo}{i < MEDIA.length - 1 && <span className="text-white/40 ml-4">·</span>}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
