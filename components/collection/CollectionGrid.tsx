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
        <span className="font-body text-[14px] text-[#9ca3af]">{products.length} products</span>
        <Suspense fallback={null}>
          <SortSelector current={sort} />
        </Suspense>
      </div>

      {products.length === 0 ? (
        <p className="font-body text-[#9ca3af] py-10">No products found in this collection.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-[2px]">
          {products.map((product) => (
            <Link
              key={product.handle}
              href={`/product/${product.handle}`}
              className="bg-black border border-brand-border group hover:border-brand-secondary transition-colors"
            >
              <div className="relative aspect-square bg-brand-card overflow-hidden">
                {product.featuredImage ? (
                  <Image
                    src={product.featuredImage.url}
                    alt={product.featuredImage.altText || product.title}
                    fill
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    sizes="(max-width: 768px) 50vw, 33vw"
                  />
                ) : (
                  <div className="h-full w-full bg-gradient-to-b from-[#1a1000] to-[#0a0800]" />
                )}
                {!product.availableForSale && (
                  <span className="absolute top-3 left-3 bg-brand-card border border-brand-border text-white font-sub text-[10px] font-bold uppercase tracking-[1px] px-2 py-1">
                    Sold Out
                  </span>
                )}
                <div className="absolute inset-x-3 bottom-3 bg-black/75 border-t border-white/10 text-white text-[12px] tracking-[1.5px] uppercase text-center py-2.5 opacity-0 group-hover:opacity-100 transition-opacity">
                  QUICK VIEW
                </div>
              </div>
              <div className="p-4 md:p-5">
                <p className="font-body font-light text-[15px] text-white mb-1 leading-[22px]">{product.title}</p>
                <div className="flex items-center justify-between mt-3">
                  <span className="font-body font-light text-[18px] text-white">
                    {new Intl.NumberFormat('en-US', {
                      style: 'currency',
                      currency: product.priceRange.minVariantPrice.currencyCode,
                    }).format(Number(product.priceRange.minVariantPrice.amount))}
                  </span>
                  <span className="font-body text-[13px] text-brand-secondary tracking-[0.5px] uppercase group-hover:text-brand-primary transition-colors">
                    VIEW →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
