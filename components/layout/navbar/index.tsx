import CartModal from "components/cart/modal";
import { getCollections, getMenu } from "lib/shopify";
import { Collection, Menu } from "lib/shopify/types";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import MobileMenu from "./mobile-menu";
import Search, { SearchSkeleton } from "./search";

const FALLBACK_MENU: Menu[] = [
  { title: 'Shop', path: '/collections/all' },
  { title: 'Men', path: '/collections/men' },
  { title: 'Women', path: '/collections/women' },
  { title: 'Custom', path: '/collections/custom' },
  { title: 'Contact', path: '/about' },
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
    <nav className="flex items-center justify-between px-5 md:px-[60px] h-[70px] border-b border-[#2A2A2A] bg-black sticky top-0 z-50">
      <div className="block flex-none md:hidden">
        <Suspense fallback={null}>
          <MobileMenu menu={navLinks} />
        </Suspense>
      </div>
      <Link href="/" prefetch={true} className="flex items-center gap-2">
        <Image src="/vvs-logo.png" alt="VVS Jewelers" width={44} height={44} className="object-contain" />
      </Link>
      <ul className="hidden gap-9 md:flex md:items-center">
        {navLinks.filter(item => item.title !== 'Cart').map((item: Menu) => (
          <li key={item.title}>
            <Link
              href={item.path}
              prefetch={true}
              className="font-body text-[13px] font-medium tracking-[1px] text-white hover:text-brand-primary transition-colors"
            >
              {item.title}
            </Link>
          </li>
        ))}
        {collections.length > 0 && (
          <li className="relative group">
            <span className="font-body text-[13px] font-medium tracking-[1px] text-white hover:text-brand-primary transition-colors cursor-pointer">
              Collections ▾
            </span>
            <ul className="absolute left-0 top-full mt-2 w-52 bg-[#111111] border border-[#2A2A2A] shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
              <li>
                <Link href="/collections/all" className="block px-5 py-3 font-body text-[13px] text-[#9A9A9A] hover:text-brand-primary hover:bg-[#1A1A1A] transition-colors">
                  All Products
                </Link>
              </li>
              {collections.filter(c => c.handle !== 'all').map((col) => (
                <li key={col.handle}>
                  <Link href={`/collections/${col.handle}`} className="block px-5 py-3 font-body text-[13px] text-[#9A9A9A] hover:text-brand-primary hover:bg-[#1A1A1A] transition-colors">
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
