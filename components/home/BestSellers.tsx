import { getProducts } from 'lib/shopify';
import type { Product } from 'lib/shopify/types';
import Image from 'next/image';
import Link from 'next/link';

export default async function BestSellers() {
  let products: Product[] = [];
  try {
    products = await getProducts({ sortKey: 'BEST_SELLING', reverse: false });
  } catch {
    products = [];
  }

  const featured = products.slice(0, 6);

  return (
    <section className="py-12 md:py-[96px] bg-black">
      <div className="text-center px-5 md:px-[64px] mb-10 md:mb-16">
        <p className="font-sub font-bold text-[12px] text-brand-primary tracking-[3.6px] uppercase mb-4">Top Picks</p>
        <h2 className="font-heading text-[44px] md:text-[56px] text-white tracking-[-0.5px] mb-2">BEST SELLERS</h2>
        <p className="font-body text-[16px] text-[#9ca3af]">The pieces everyone&apos;s talking about.</p>
      </div>

      {featured.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[2px] px-5 md:px-[80px]">
          {featured.map((product) => (
            <Link
              key={product.handle}
              href={`/product/${product.handle}`}
              className="bg-black border border-brand-border group hover:border-brand-secondary transition-colors"
            >
              <div className="relative aspect-square overflow-hidden bg-brand-card">
                {product.featuredImage ? (
                  <Image
                    src={product.featuredImage.url}
                    alt={product.featuredImage.altText || product.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-b from-[#1a1200] to-[#0a0800]" />
                )}
                <div className="absolute inset-x-4 bottom-4 bg-black/70 border border-white/20 text-white text-[14px] tracking-[1px] uppercase text-center py-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  QUICK VIEW
                </div>
              </div>
              <div className="p-6">
                <p className="font-body font-light text-[18px] text-white mb-2">{product.title}</p>
                <div className="flex items-center justify-between">
                  <span className="font-body font-light text-[20px] text-white">
                    {new Intl.NumberFormat('en-US', {
                      style: 'currency',
                      currency: product.priceRange.minVariantPrice.currencyCode,
                    }).format(Number(product.priceRange.minVariantPrice.amount))}
                  </span>
                  <span className="font-body text-[14px] text-brand-secondary tracking-[0.7px] uppercase group-hover:text-brand-primary transition-colors">
                    VIEW DETAILS →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[2px] px-5 md:px-[80px]">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="bg-black border border-brand-border">
              <div className="aspect-square bg-gradient-to-b from-[#1a1200] to-[#0a0800]" />
              <div className="p-6">
                <p className="font-body font-light text-[18px] text-white mb-2">Premium Jewelry Piece</p>
                <div className="flex items-center justify-between">
                  <span className="font-body font-light text-[20px] text-white">—</span>
                  <span className="font-body text-[14px] text-brand-secondary tracking-[0.7px] uppercase">VIEW DETAILS →</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="text-center mt-12">
        <Link href="/collections/all" className="inline-flex items-center justify-center border-2 border-white text-white font-body text-[14px] tracking-[1px] uppercase px-12 py-4 hover:bg-white hover:text-black transition-colors">
          VIEW ALL PRODUCTS
        </Link>
      </div>
    </section>
  );
}
