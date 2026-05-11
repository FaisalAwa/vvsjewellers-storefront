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

  const featured = products.slice(0, 3);

  if (featured.length === 0) {
    return (
      <section className="px-20 py-20">
        <h2 className="font-heading text-[32px] font-bold mb-10 text-brand-primary">Featured Products</h2>
        <p className="text-muted">Products loading — check back soon.</p>
      </section>
    );
  }

  return (
    <section className="px-20 py-20">
      <h2 className="font-heading text-[32px] font-bold mb-10 text-brand-primary">Featured Products</h2>
      <div className="grid grid-cols-3 gap-6">
        {featured.map((product) => (
          <Link key={product.handle} href={`/product/${product.handle}`} className="bg-white rounded-lg shadow-sm overflow-hidden group">
            <div className="relative h-[240px] bg-surface overflow-hidden">
              {product.featuredImage ? (
                <Image
                  src={product.featuredImage.url}
                  alt={product.featuredImage.altText || product.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              ) : (
                <div className="h-full w-full bg-surface" />
              )}
            </div>
            <div className="p-5">
              <h3 className="text-base font-semibold text-brand-primary">{product.title}</h3>
              <p className="text-brand-secondary text-lg font-bold mt-2">
                ${product.priceRange.minVariantPrice.amount}
              </p>
              <div className="mt-[14px] w-full bg-brand-primary text-white rounded-md py-3 text-sm text-center hover:opacity-90 transition-opacity cursor-pointer">
                View Product
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
