import CartModal from "components/cart/modal";
import { getCollections, getMenu } from "lib/shopify";
import { Collection, Menu } from "lib/shopify/types";
import Link from "next/link";
import { Suspense } from "react";
import MobileMenu from "./mobile-menu";
import Search, { SearchSkeleton } from "./search";

const FALLBACK_MENU: Menu[] = [
  { title: 'Home', path: '/' },
  { title: 'Shop', path: '/collections/all' },
  { title: 'Cart', path: '/cart' },
];

export async function Navbar() {
  let menu: Menu[] = [];
  let collections: Collection[] = [];

  try {
    menu = await getMenu("next-js-frontend-header-menu");
  } catch {
    menu = [];
  }

  try {
    collections = await getCollections();
  } catch {
    collections = [];
  }

  const navLinks = menu.length > 0 ? menu : FALLBACK_MENU;

  return (
    <nav className="flex items-center justify-between px-20 py-6 border-b border-gray-100">
      <div className="block flex-none md:hidden">
        <Suspense fallback={null}>
          <MobileMenu menu={navLinks} />
        </Suspense>
      </div>
      <Link href="/" prefetch={true} className="font-heading text-[22px] font-bold tracking-widest text-brand-primary">
        FAISAL STORE
      </Link>
      <ul className="hidden gap-8 text-sm md:flex md:items-center">
        {navLinks.map((item: Menu) => (
          <li key={item.title}>
            <Link
              href={item.path}
              prefetch={true}
              className="text-brand-primary hover:text-brand-secondary transition-colors"
            >
              {item.title}
            </Link>
          </li>
        ))}
        {collections.length > 0 && (
          <li className="relative group">
            <span className="text-brand-primary hover:text-brand-secondary transition-colors cursor-pointer">
              Collections ▾
            </span>
            <ul className="absolute left-0 top-full mt-2 w-48 bg-white border border-gray-100 rounded-lg shadow-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
              <li>
                <Link href="/collections/all" className="block px-4 py-2 text-sm text-brand-primary hover:bg-surface hover:text-brand-secondary">
                  All Products
                </Link>
              </li>
              {collections.filter(c => c.handle !== 'all').map((col) => (
                <li key={col.handle}>
                  <Link
                    href={`/collections/${col.handle}`}
                    className="block px-4 py-2 text-sm text-brand-primary hover:bg-surface hover:text-brand-secondary"
                  >
                    {col.title}
                  </Link>
                </li>
              ))}
            </ul>
          </li>
        )}
      </ul>
      <div className="flex items-center gap-4">
        <Suspense fallback={<SearchSkeleton />}>
          <Search />
        </Suspense>
        <CartModal />
      </div>
    </nav>
  );
}
