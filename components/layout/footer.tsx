import Image from 'next/image';
import Link from 'next/link';

const SHOP_LINKS = [
  { label: 'All Products', href: '/collections/all' },
  { label: 'Chains', href: '/collections/chains' },
  { label: 'Pendants', href: '/collections/pendants' },
  { label: 'Bracelets', href: '/collections/bracelets' },
  { label: 'Rings', href: '/collections/rings' },
  { label: 'Custom Order', href: '/collections/custom' },
];

const HELP_LINKS = [
  { label: 'About Us', href: '/about' },
  { label: 'Contact', href: '/pages/contact' },
  { label: 'Shipping', href: '/pages/shipping' },
  { label: 'Returns', href: '/pages/returns' },
  { label: 'FAQs', href: '/pages/faqs' },
  { label: 'Sell Your Gold', href: '/pages/sell-gold' },
];

const SOCIALS = [
  { label: 'IG', href: 'https://instagram.com' },
  { label: 'TK', href: 'https://tiktok.com' },
  { label: 'FB', href: 'https://facebook.com' },
];

const PAYMENTS = ['VISA', 'MC', 'AMEX', 'Apple Pay', 'G Pay'];

export default function Footer() {
  return (
    <footer className="bg-black border-t border-[#2A2A2A] pt-14 pb-8">
      <div className="max-w-[1280px] mx-auto px-5 md:px-[80px]">
        <div className="grid grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr_1fr] gap-8 md:gap-12 mb-12">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="inline-block mb-5">
              <Image src="/vvs-logo.png" alt="VVS Jewelers" width={44} height={44} className="object-contain" />
            </Link>
            <p className="font-body text-[13px] text-[#9A9A9A] leading-[1.7] mb-6 max-w-[280px]">
              Family-owned jewelry store in Dolphin Mall, Miami. Premium moissanite, lab-grown diamonds, and custom designs.
            </p>
            <div className="flex gap-3">
              {SOCIALS.map((s) => (
                <a key={s.label} href={s.href} aria-label={s.label}
                  className="w-9 h-9 border border-[#2A2A2A] flex items-center justify-center text-white font-body text-[12px] hover:border-brand-primary hover:text-brand-primary transition-colors">
                  {s.label}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-heading font-bold text-[12px] text-white tracking-[2px] uppercase mb-5">Shop</h4>
            <ul className="flex flex-col gap-3">
              {SHOP_LINKS.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="font-body text-[13px] text-[#9A9A9A] hover:text-white transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-heading font-bold text-[12px] text-white tracking-[2px] uppercase mb-5">Help</h4>
            <ul className="flex flex-col gap-3">
              {HELP_LINKS.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="font-body text-[13px] text-[#9A9A9A] hover:text-white transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-heading font-bold text-[12px] text-white tracking-[2px] uppercase mb-5">Visit Us</h4>
            <div className="flex flex-col gap-3">
              <div>
                <p className="font-body text-[13px] text-[#9A9A9A] leading-[1.7]">Dolphin Mall<br />11401 NW 12th St<br />Miami, FL 33172</p>
              </div>
              <div>
                <p className="font-body text-[11px] text-[#9A9A9A] uppercase tracking-[1px] mb-1">Hours</p>
                <p className="font-body text-[13px] text-[#9A9A9A]">Mon–Sat: 10am–9pm<br />Sun: 10am–7pm</p>
              </div>
              <a href="mailto:info@vvsjewelers.com" className="font-body text-[13px] text-[#9A9A9A] hover:text-white transition-colors">info@vvsjewelers.com</a>
            </div>
          </div>
        </div>
        <div className="border-t border-[#2A2A2A] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-[12px] text-[#9A9A9A]">© 2025 VVS Jewelers. All rights reserved.</p>
          <div className="flex gap-2 flex-wrap">
            {PAYMENTS.map((p) => (
              <div key={p} className="bg-[#1A1A1A] border border-[#2A2A2A] px-[10px] py-1 text-[11px] font-bold text-[#9A9A9A]">{p}</div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
