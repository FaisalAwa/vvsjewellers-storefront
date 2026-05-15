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
        <span className="font-body text-[14px] text-[#888]">{products.length} products</span>
        <Suspense fallback={null}>
          <SortSelector current={sort} />
        </Suspense>
      </div>

      {products.length === 0 ? (
        <p className="font-body text-[#888] py-10">No products found in this collection.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {products.map((product) => (
            <Link
              key={product.handle}
              href={`/product/${product.handle}`}
              className="bg-white rounded-2xl border border-[#f0f0f0] overflow-hidden group hover:shadow-md transition-shadow"
            >
              <div className="relative aspect-square bg-[#f8f7f5] overflow-hidden p-6">
                {product.featuredImage ? (
                  <Image
                    src={product.featuredImage.url}
                    alt={product.featuredImage.altText || product.title}
                    fill
                    className="object-contain group-hover:scale-105 transition-transform duration-300 p-4"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                ) : (
                  <div className="h-full w-full bg-[#f0ede8] rounded-xl" />
                )}
                {!product.availableForSale && (
                  <span className="absolute top-3 left-3 bg-[#888] text-white font-body text-[11px] font-semibold rounded-[100px] px-3 py-1">
                    Sold Out
                  </span>
                )}
              </div>
              <div className="p-5">
                <h3 className="font-heading font-bold text-[16px] text-[#0d0d0d] mb-1">{product.title}</h3>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[#f4a81d] text-[12px]">★★★★★</span>
                  <span className="font-body text-[12px] text-[#888]">(2,400+)</span>
                </div>
                <p className="font-heading font-bold text-[18px] text-[#0d0d0d]">
                  {new Intl.NumberFormat('en-GB', {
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
