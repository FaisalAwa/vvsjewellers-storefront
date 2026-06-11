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
    <aside className="w-full md:w-[220px] md:flex-shrink-0 border-r border-brand-border md:pr-6 pb-6 md:pb-0">
      <h3 className="font-sub font-bold text-[11px] tracking-[2.5px] uppercase text-[#9ca3af] mb-4">
        Collections
      </h3>
      <ul className="flex flex-wrap gap-2 md:flex-col md:gap-0 md:space-y-1">
        <li>
          <Link
            href="/collections/all"
            className={`block font-body text-[13px] py-2 px-3 transition-colors ${
              activeHandle === 'all' || !activeHandle
                ? 'border border-brand-secondary bg-brand-primary/10 text-white'
                : 'text-[#9ca3af] hover:text-white hover:bg-brand-surface'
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
                className={`block font-body text-[13px] py-2 px-3 transition-colors ${
                  activeHandle === col.handle
                    ? 'border border-brand-secondary bg-brand-primary/10 text-white'
                    : 'text-[#9ca3af] hover:text-white hover:bg-brand-surface'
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
