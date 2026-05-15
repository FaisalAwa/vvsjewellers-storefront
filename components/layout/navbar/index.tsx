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
  { title: 'Our Story', path: '/about' },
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
    <nav className="flex items-center justify-between px-4 md:px-10 h-[64px] md:h-[72px] border-b border-[#e8e8e8] bg-white sticky top-0 z-50">
      <div className="block flex-none md:hidden">
        <Suspense fallback={null}>
          <MobileMenu menu={navLinks} />
        </Suspense>
      </div>
      <Link href="/" prefetch={true} className="font-accent font-bold text-[22px] text-[#0d0d0d] tracking-[0.02em]">
        H&amp; HOLISTICS
      </Link>
      <ul className="hidden gap-10 md:flex md:items-center">
        {navLinks.map((item: Menu) => (
          <li key={item.title}>
            <Link
              href={item.path}
              prefetch={true}
              className="font-body text-[15px] font-medium text-[#0d0d0d] hover:text-brand-primary transition-colors"
            >
              {item.title}
            </Link>
          </li>
        ))}
        {collections.length > 0 && (
          <li className="relative group">
            <span className="font-body text-[15px] font-medium text-[#0d0d0d] hover:text-brand-primary transition-colors cursor-pointer">
              Collections ▾
            </span>
            <ul className="absolute left-0 top-full mt-2 w-48 bg-white border border-[#e8e8e8] rounded-lg shadow-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
              <li>
                <Link href="/collections/all" className="block px-4 py-3 font-body text-[14px] text-[#0d0d0d] hover:text-brand-primary hover:bg-[#f8f7f5] transition-colors rounded-t-lg">
                  All Products
                </Link>
              </li>
              {collections.filter(c => c.handle !== 'all').map((col) => (
                <li key={col.handle}>
                  <Link href={`/collections/${col.handle}`} className="block px-4 py-3 font-body text-[14px] text-[#0d0d0d] hover:text-brand-primary hover:bg-[#f8f7f5] transition-colors">
                    {col.title}
                  </Link>
                </li>
              ))}
            </ul>
          </li>
        )}
      </ul>
      <div className="flex items-center gap-5">
        <Suspense fallback={<SearchSkeleton />}>
          <Search />
        </Suspense>
        <CartModal />
      </div>
    </nav>
  );
}
