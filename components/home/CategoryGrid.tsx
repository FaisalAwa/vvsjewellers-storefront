import Image from 'next/image';
import Link from 'next/link';

const CATEGORIES = [
  { name: 'Chains', handle: 'chains', price: 'From $2,450', image: '/product-1.png' },
  { name: 'Pendants', handle: 'pendants', price: 'From $850', image: '/product-3.png' },
  { name: 'Bracelets', handle: 'bracelets', price: 'From $1,200', image: '/product-2.png' },
  { name: 'Rings', handle: 'rings', price: 'From $680', image: '/product-4.png' },
];

export default function CategoryGrid() {
  return (
    <section className="bg-[#0A0A0A] px-16 py-[100px]">
      <div className="max-w-[1400px] mx-auto">
        <p className="font-body text-[11px] font-semibold tracking-[0.2em] uppercase text-brand-gold mb-3">
          Shop by Category
        </p>
        <h2 className="font-heading text-[56px] font-black uppercase text-white mb-[56px]">
          The Collection
        </h2>
        <div className="grid grid-cols-4 gap-[2px]">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.handle}
              href={`/collections/${cat.handle}`}
              className="relative aspect-[3/4] overflow-hidden bg-[#141414] group"
            >
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                sizes="25vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="font-heading text-[18px] font-bold uppercase tracking-[0.05em] text-white mb-1">
                  {cat.name}
                </p>
                <p className="font-body text-[14px] text-brand-gold">{cat.price}</p>
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white text-[#0A0A0A] font-body text-[11px] font-semibold tracking-[0.12em] uppercase px-6 py-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Shop Now
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
