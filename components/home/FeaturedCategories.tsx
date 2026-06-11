import Image from 'next/image';
import Link from 'next/link';

const CATEGORIES = [
  {
    name: 'CHAINS',
    desc: 'From subtle to statement — iced, solid, and everything in between.',
    href: '/collections/chains',
    image: '/category-chains.png',
    alt: 'Gold and silver chains',
    shopLabel: 'SHOP CHAINS',
  },
  {
    name: 'PENDANTS',
    desc: 'Iconic pieces that speak before you do.',
    href: '/collections/pendants',
    image: '/category-pendants.png',
    alt: 'Diamond cross pendant',
    shopLabel: 'SHOP PENDANTS',
  },
  {
    name: 'BRACELETS',
    desc: 'Clean. Heavy. Timeless.',
    href: '/collections/bracelets',
    image: '/category-bracelets.png',
    alt: 'Diamond tennis bracelet',
    shopLabel: 'SHOP BRACELETS',
  },
  {
    name: 'RINGS',
    desc: 'From everyday wear to engagement pieces.',
    href: '/collections/rings',
    image: '/category-rings.png',
    alt: 'Diamond ring',
    shopLabel: 'SHOP RINGS',
  },
];

export default function FeaturedCategories() {
  return (
    <section className="py-12 md:py-[80px] bg-black">
      <div className="px-5 md:px-[64px] mb-10 md:mb-12">
        <h2
          className="font-heading text-[40px] md:text-[60px] text-white leading-none"
          style={{ textShadow: '0px 0px 20px rgba(255,215,0,0.3)' }}
        >
          THE COLLECTION
        </h2>
        <p className="font-body font-light italic text-[16px] text-[#9ca3af] mt-2">
          Core pieces designed for everyday wear.
        </p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 px-5 md:px-[64px]">
        {CATEGORIES.map((cat) => (
          <Link key={cat.name} href={cat.href} className="flex flex-col group">
            {/* Image */}
            <div className="relative aspect-square overflow-hidden bg-black mb-4">
              <Image
                src={cat.image}
                alt={cat.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-contain group-hover:scale-[1.04] transition-transform duration-300"
              />
            </div>
            {/* Label */}
            <p className="font-sub font-semibold text-[12px] text-white tracking-[1.2px] uppercase text-center mb-2">
              {cat.name}
            </p>
            <p className="font-body font-light text-[14px] text-[#9ca3af] text-center mb-4 leading-[20px]">
              {cat.desc}
            </p>
            <div className="flex justify-center">
              <span className="border border-white text-white font-body text-[12px] tracking-[1px] uppercase px-6 py-[9px] group-hover:bg-white group-hover:text-black transition-colors">
                {cat.shopLabel}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
