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
    <aside className="w-[220px] flex-shrink-0">
      <div className="mb-8">
        <h3 className="text-xs font-semibold uppercase tracking-widest mb-4 text-brand-primary">Collections</h3>
        <ul className="space-y-1">
          <li>
            <Link
              href="/collections/all"
              className={`block text-sm py-[6px] px-3 rounded-md transition-colors ${
                activeHandle === 'all' || !activeHandle
                  ? 'bg-brand-primary text-white'
                  : 'text-muted hover:text-brand-primary hover:bg-surface'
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
                  className={`block text-sm py-[6px] px-3 rounded-md transition-colors ${
                    activeHandle === col.handle
                      ? 'bg-brand-primary text-white'
                      : 'text-muted hover:text-brand-primary hover:bg-surface'
                  }`}
                >
                  {col.title}
                </Link>
              </li>
            ))}
        </ul>
      </div>
    </aside>
  );
}
