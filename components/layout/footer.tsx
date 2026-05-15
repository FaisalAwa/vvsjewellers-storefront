import Link from 'next/link';

const SHOP_LINKS = [
  { label: 'Sea Moss Gels', href: '/collections/sea-moss-gels' },
  { label: 'Capsules', href: '/collections/capsules' },
  { label: 'Soap', href: '/collections/soap' },
  { label: 'Raw Wild', href: '/collections/raw-wild' },
  { label: 'Pure Extracts', href: '/collections/pure-extracts' },
  { label: 'Juice', href: '/collections/juice' },
];

const HELP_LINKS = [
  { label: 'FAQs', href: '/pages/faqs' },
  { label: 'Recipes', href: '/pages/recipes' },
  { label: 'Contact', href: '/pages/contact' },
  { label: 'Shipping', href: '/pages/shipping' },
  { label: 'Store Locator', href: '/pages/store-locator' },
  { label: 'About', href: '/about' },
];

const SOCIALS = [
  { label: 'IG', href: 'https://instagram.com' },
  { label: 'TK', href: 'https://tiktok.com' },
  { label: 'YT', href: 'https://youtube.com' },
];

const PAYMENTS = ['VISA', 'MC', 'AMEX', 'Apple Pay', 'G Pay', 'Klarna'];

export default function Footer() {
  return (
    <footer className="bg-brand-primary border-t border-white/15 pt-12 md:pt-16 pb-8">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-2 md:grid-cols-[2fr_1fr_1fr_1fr] gap-8 md:gap-12 mb-10 md:mb-14">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="font-accent font-bold text-[24px] text-white block mb-4">
              H&amp; HOLISTICS
            </Link>
            <p className="font-body text-[15px] text-white/70 leading-[1.7] mb-6 max-w-[300px]">
              Wildcrafted sea moss from St. Lucia, made fresh and delivered to your door. 92 minerals. One jar. Endless results.
            </p>
            <div className="flex gap-4">
              {SOCIALS.map((s) => (
                <a key={s.label} href={s.href} aria-label={s.label} className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center text-white font-body text-[14px] hover:bg-white/25 transition-colors">
                  {s.label}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-heading font-bold text-[14px] text-white tracking-[0.08em] uppercase mb-5">Shop</h4>
            <ul className="flex flex-col gap-3">
              {SHOP_LINKS.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="font-body text-[15px] text-white/70 hover:text-white transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-heading font-bold text-[14px] text-white tracking-[0.08em] uppercase mb-5">Help</h4>
            <ul className="flex flex-col gap-3">
              {HELP_LINKS.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="font-body text-[15px] text-white/70 hover:text-white transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-heading font-bold text-[14px] text-white tracking-[0.08em] uppercase mb-5">Contact</h4>
            <div className="flex flex-col gap-3">
              <a href="mailto:hello@healthandholistics.com" className="font-body text-[15px] text-white/70 hover:text-white transition-colors">
                hello@healthandholistics.com
              </a>
              <p className="font-body text-[15px] text-white/70">United Kingdom</p>
              <p className="font-body text-[14px] text-white/50">Mon–Fri, 9am–5pm GMT</p>
              <div className="mt-2 bg-white/10 rounded-lg px-4 py-[10px] inline-block">
                <span className="text-[#f4a81d] text-[13px] font-semibold">★★★★★</span>
                <span className="font-body text-[12px] text-white/70 ml-2">Trustpilot</span>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-white/15 pt-8 flex items-center justify-between flex-wrap gap-4">
          <p className="font-body text-[14px] text-white/50">© 2025 Health &amp; Holistics Ltd. All rights reserved.</p>
          <div className="flex gap-2 flex-wrap">
            {PAYMENTS.map((payment) => (
              <div key={payment} className="bg-white/20 rounded px-[10px] py-1 text-[12px] font-bold text-white">{payment}</div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
