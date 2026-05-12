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
        <span className="text-sm text-muted">{products.length} products</span>
        <Suspense fallback={null}>
          <SortSelector current={sort} />
        </Suspense>
      </div>

      {products.length === 0 ? (
        <p className="text-muted py-10">No products found in this collection.</p>
      ) : (
        <div className="grid grid-cols-3 gap-6">
          {products.map((product) => (
            <Link
              key={product.handle}
              href={`/product/${product.handle}`}
              className="bg-white rounded-lg shadow-sm overflow-hidden group"
            >
              <div className="relative h-[220px] bg-surface overflow-hidden">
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
                {!product.availableForSale && (
                  <span className="absolute top-3 left-3 bg-brand-primary text-white text-[11px] px-[10px] py-[3px] rounded-full">
                    Sold Out
                  </span>
                )}
              </div>
              <div className="p-[18px]">
                <h3 className="text-[15px] font-semibold text-brand-primary">{product.title}</h3>
                <p className="text-brand-secondary text-[17px] font-bold mt-[6px]">
                  ${Number(product.priceRange.minVariantPrice.amount).toFixed(2)}
                </p>
                <div className="mt-3 w-full bg-brand-primary text-white rounded-md py-3 text-[13px] text-center hover:opacity-90 transition-opacity">
                  View Product
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
