import CartModal from "components/cart/modal";
import { getCollections, getMenu } from "lib/shopify";
import { Collection, Menu } from "lib/shopify/types";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import MobileMenu from "./mobile-menu";
import Search, { SearchSkeleton } from "./search";

const SITE_NAME = process.env.SITE_NAME || 'VVS JEWELERS';

const FALLBACK_MENU: Menu[] = [
  { title: 'Shop', path: '/collections/all' },
  { title: 'Men', path: '/collections/men' },
  { title: 'Women', path: '/collections/women' },
  { title: 'Custom', path: '/pages/custom' },
  { title: 'Contact', path: '/pages/contact' },
  { title: 'About', path: '/about' },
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
    <nav className="flex items-center justify-between px-5 md:px-[64px] h-[76px] border-b border-white/5 bg-black sticky top-0 z-50">
      <div className="block flex-none md:hidden">
        <Suspense fallback={null}>
          <MobileMenu menu={navLinks} />
        </Suspense>
      </div>
      <Link href="/" prefetch={true} className="flex items-center">
        <Image
          src="/logo.svg"
          alt="VVS Jewelers"
          width={80}
          height={64}
          className="object-contain"
          unoptimized
          priority
        />
      </Link>
      <ul className="hidden gap-10 md:flex md:items-center">
        {navLinks.filter(item => item.title !== 'Cart').map((item: Menu) => (
          <li key={item.title}>
            <Link
              href={item.path}
              prefetch={true}
              className="font-body text-[14px] font-normal tracking-[0.3px] text-[#d1d5db] hover:text-white transition-colors"
            >
              {item.title}
            </Link>
          </li>
        ))}
        {collections.length > 0 && (
          <li className="relative group">
            <span className="font-body text-[14px] font-normal tracking-[0.3px] text-[#d1d5db] hover:text-white transition-colors cursor-pointer">
              Collections ▾
            </span>
            <ul className="absolute left-0 top-full mt-2 w-52 bg-black border border-brand-border shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
              <li>
                <Link href="/collections/all" className="block px-5 py-3 font-body text-[13px] text-[#9ca3af] hover:text-white hover:bg-[#0a0a0a] transition-colors">
                  All Products
                </Link>
              </li>
              {collections.filter(c => c.handle !== 'all').map((col) => (
                <li key={col.handle}>
                  <Link href={`/collections/${col.handle}`} className="block px-5 py-3 font-body text-[13px] text-[#9ca3af] hover:text-white hover:bg-[#0a0a0a] transition-colors">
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
