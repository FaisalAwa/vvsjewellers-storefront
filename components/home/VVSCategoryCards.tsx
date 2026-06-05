import Image from 'next/image';
import Link from 'next/link';

const CATEGORIES = [
  {
    name: 'CHAINS',
    handle: 'chains',
    image: '/home/category-chains.jpg',
    desc: 'From subtle to statement — iced, solid, and everything in between.',
    cta: 'SHOP CHAINS',
  },
  {
    name: 'PENDANTS',
    handle: 'pendants',
    image: '/home/category-pendants.jpg',
    desc: 'Iconic pieces that speak before you do.',
    cta: 'SHOP PENDANTS',
  },
  {
    name: 'BRACELETS',
    handle: 'bracelets',
    image: '/home/category-bracelets.jpg',
    desc: 'Clean. Heavy. Timeless.',
    cta: 'SHOP BRACELETS',
  },
  {
    name: 'RINGS',
    handle: 'rings',
    image: '/home/category-rings.jpg',
    desc: 'From everyday wear to engagement pieces.',
    cta: 'SHOP RINGS',
  },
];

export default function VVSCategoryCards() {
  return (
    <section className="bg-brand-dark py-12 md:py-[96px] px-5 md:px-[64px]">
      <div className="max-w-[1312px] mx-auto">
        <div className="mb-12">
          <h2
            className="font-heading text-[40px] md:text-[60px] text-white leading-[1]"
            style={{ textShadow: '0 0 20px rgba(255,215,0,0.3)' }}
          >
            THE COLLECTION
          </h2>
          <p className="font-body italic text-[16px] text-brand-muted mt-2">
            Core pieces designed for everyday wear.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {CATEGORIES.map((cat) => (
            <div key={cat.handle} className="flex flex-col items-center text-center">
              <div className="relative w-full aspect-square mb-6 overflow-hidden">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-contain"
                />
              </div>
              <p className="font-body font-semibold text-[12px] text-white tracking-[1.2px] uppercase mb-2">
                {cat.name}
              </p>
              <p className="font-body font-light text-[14px] text-brand-muted mb-4 leading-[20px]">
                {cat.desc}
              </p>
              <Link
                href={`/collections/${cat.handle}`}
                className="border border-white bg-transparent text-white font-body text-[12px] uppercase tracking-[1px] px-6 py-2 hover:bg-white hover:text-black transition-all"
              >
                {cat.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
