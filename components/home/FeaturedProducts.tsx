import Price from 'components/price';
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

  return (
    <section className="bg-white py-12 md:py-[80px]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <h2 className="font-heading font-bold text-[32px] md:text-[48px] text-center mb-10 md:mb-12">Our Sea Moss Range</h2>

        {featured.length === 0 ? (
          <p className="text-center font-body text-[#888] py-10">
            Products loading — connect Shopify to see items.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {featured.map((product) => (
              <Link
                key={product.handle}
                href={`/product/${product.handle}`}
                className="bg-white rounded-2xl border border-[#f0f0f0] overflow-hidden hover:shadow-md transition-shadow"
              >
                <div className="bg-[#f8f7f5] p-10 flex justify-center items-center h-[280px] relative">
                  <span className="absolute top-4 left-4 bg-badge-bg text-badge-text font-body font-semibold text-[13px] rounded-[100px] px-3 py-1">
                    Best Seller
                  </span>
                  {product.featuredImage ? (
                    <Image
                      src={product.featuredImage.url}
                      alt={product.featuredImage.altText || product.title}
                      width={200}
                      height={200}
                      className="object-contain max-h-[200px]"
                    />
                  ) : (
                    <div className="w-[200px] h-[200px] bg-[#e8e4dc] rounded-xl" />
                  )}
                </div>
                <div className="p-6">
                  <h3 className="font-heading font-bold text-[18px] mb-1">{product.title}</h3>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-[#f4a81d] text-[13px]">★★★★★</span>
                    <span className="font-body text-[13px] text-[#888]">(2,400+)</span>
                  </div>
                  <div className="mb-5">
                    <Price
                      className="font-heading font-extrabold text-[20px]"
                      amount={product.priceRange.minVariantPrice.amount}
                      currencyCode={product.priceRange.minVariantPrice.currencyCode}
                    />
                  </div>
                  <div className="bg-brand-primary text-white font-body font-semibold text-[16px] px-6 py-3 rounded-lg text-center tracking-[0.02em]">
                    Shop Now
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
