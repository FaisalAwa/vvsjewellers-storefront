import { getCollections } from 'lib/shopify';
import type { Collection } from 'lib/shopify/types';
import Link from 'next/link';

export default async function CollectionFilters({ activeHandle }: { activeHandle?: string }) {
  let collections: Collection[] = [];
  try {
    collections = await getCollections();
  } catch {
    collections = [];
  }

  return (
    <aside className="w-full md:w-[220px] md:flex-shrink-0">

      <h3 className="font-heading font-bold text-[12px] tracking-[0.15em] uppercase text-[#888] mb-4">
        Collections
      </h3>
      <ul className="flex flex-wrap gap-2 md:flex-col md:gap-0 md:space-y-1">
        <li>
          <Link
            href="/collections/all"
            className={`block font-body text-[14px] py-2 px-3 rounded-lg transition-colors ${
              activeHandle === 'all' || !activeHandle
                ? 'bg-brand-primary text-white font-semibold'
                : 'text-[#555] hover:text-[#0d0d0d] hover:bg-[#f0ede8]'
            }`}
          >
            All Products
          </Link>
        </li>
        {collections
          .filter((c) => c.handle !== 'all')
          .map((col: Collection) => (
            <li key={col.handle}>
              <Link
                href={`/collections/${col.handle}`}
                className={`block font-body text-[14px] py-2 px-3 rounded-lg transition-colors ${
                  activeHandle === col.handle
                    ? 'bg-brand-primary text-white font-semibold'
                    : 'text-[#555] hover:text-[#0d0d0d] hover:bg-[#f0ede8]'
                }`}
              >
                {col.title}
              </Link>
            </li>
          ))}
      </ul>
    </aside>
  );
}
