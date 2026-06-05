import { getProducts } from 'lib/shopify';
import type { Product } from 'lib/shopify/types';
import Image from 'next/image';
import Link from 'next/link';

export default async function FeaturedProducts() {
  let products: Product[] = [];
  try {
    products = await getProducts({ sortKey: 'BEST_SELLING', reverse: false });
  } catch {
    products = [];
  }
  const featured = products.slice(0, 6);

  return (
    <section className="bg-[#0A0908] py-12 md:py-[96px] px-5 md:px-[64px]">
      <div className="max-w-[1280px] mx-auto">
        <div className="text-center mb-12">
          <p className="font-sub font-bold text-[12px] tracking-[3.6px] uppercase text-[#FFD700] mb-2">
            WHAT&apos;S HOT
          </p>
          <h2
            className="font-heading text-[40px] md:text-[60px] text-white"
            style={{ textShadow: '0 0 20px rgba(255,215,0,0.3)' }}
          >
            BEST SELLERS
          </h2>
          <p className="font-body italic text-[16px] text-brand-muted mt-2">
            The pieces everyone&apos;s talking about.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {featured.map((product) => (
            <Link
              key={product.handle}
              href={`/product/${product.handle}`}
              className="bg-black border border-brand-card block hover:border-brand-primary transition-colors"
            >
              <div className="relative aspect-square bg-[#0A0908] overflow-hidden">
                {product.featuredImage ? (
                  <Image
                    src={product.featuredImage.url}
                    alt={product.featuredImage.altText || product.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-contain"
                  />
                ) : (
                  <div className="h-full w-full bg-[#111111]" />
                )}
                <div className="absolute top-4 right-4 bg-brand-primary text-black font-body font-semibold text-[12px] tracking-[0.3px] uppercase px-3 py-1">
                  BEST SELLER
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-body font-light text-[18px] text-white mb-2">{product.title}</h3>
                <div className="flex items-center justify-between">
                  <span className="font-body font-light text-[20px] text-white">
                    {new Intl.NumberFormat('en-US', {
                      style: 'currency',
                      currency: product.priceRange.minVariantPrice.currencyCode,
                      maximumFractionDigits: 0,
                    }).format(Number(product.priceRange.minVariantPrice.amount))}
                  </span>
                  <span className="font-body text-[14px] text-brand-primary tracking-[0.7px] uppercase">
                    VIEW DETAILS →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/collections/all"
            className="inline-block border border-white bg-transparent text-white font-body text-[14px] uppercase tracking-[1px] px-10 py-[13px] hover:bg-white hover:text-black transition-all"
          >
            VIEW ALL PRODUCTS
          </Link>
        </div>
      </div>
    </section>
  );
}
