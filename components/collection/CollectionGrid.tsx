import SortSelector from 'components/collection/SortSelector';
import { getCollectionProducts, getProducts } from 'lib/shopify';
import type { Product } from 'lib/shopify/types';
import Image from 'next/image';
import Link from 'next/link';
import { Suspense } from 'react';

const SORT_MAP: Record<string, { sortKey: string; reverse: boolean }> = {
  'price-asc':  { sortKey: 'PRICE', reverse: false },
  'price-desc': { sortKey: 'PRICE', reverse: true },
  'newest':     { sortKey: 'CREATED_AT', reverse: true },
  'featured':   { sortKey: 'BEST_SELLING', reverse: false },
};

export default async function CollectionGrid({
  handle,
  sort,
}: {
  handle: string;
  sort?: string;
}) {
  const { sortKey, reverse } = SORT_MAP[sort ?? ''] ?? (SORT_MAP['featured'] as { sortKey: string; reverse: boolean });

  let products: Product[] = [];
  try {
    products =
      handle === 'all'
        ? await getProducts({ sortKey, reverse })
        : await getCollectionProducts({ collection: handle, sortKey, reverse });
  } catch {
    products = [];
  }

  return (
    <div className="flex-1">
      <div className="flex justify-between items-center mb-7">
        <span className="font-body text-[13px] text-[#9A9A9A]">{products.length} products</span>
        <Suspense fallback={null}>
          <SortSelector current={sort} />
        </Suspense>
      </div>

      {products.length === 0 ? (
        <p className="font-body text-[#9A9A9A] py-10">No products found in this collection.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {products.map((product) => (
            <Link
              key={product.handle}
              href={`/product/${product.handle}`}
              className="bg-[#141414] border border-[#2A2A2A] overflow-hidden group hover:border-brand-primary transition-colors"
            >
              <div className="relative aspect-square bg-[#0f0f0f] overflow-hidden">
                {product.featuredImage ? (
                  <Image
                    src={product.featuredImage.url}
                    alt={product.featuredImage.altText || product.title}
                    fill
                    className="object-cover group-hover:scale-104 transition-transform duration-400"
                    sizes="(max-width: 768px) 50vw, 33vw"
                  />
                ) : (
                  <div className="h-full w-full bg-[#1A1A1A]" />
                )}
                {!product.availableForSale && (
                  <span className="absolute top-3 left-3 bg-[#1A1A1A] border border-[#2A2A2A] text-white font-heading text-[9px] font-bold uppercase tracking-[1px] px-2 py-1">
                    Sold Out
                  </span>
                )}
              </div>
              <div className="p-4">
                <h3 className="font-heading font-bold text-[13px] text-white uppercase mb-1">{product.title}</h3>
                <p className="font-heading font-bold text-[15px] text-brand-primary">
                  {new Intl.NumberFormat('en-US', {
                    style: 'currency',
                    currency: product.priceRange.minVariantPrice.currencyCode,
                  }).format(Number(product.priceRange.minVariantPrice.amount))}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
