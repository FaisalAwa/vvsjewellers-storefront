import Image from 'next/image';
import Link from 'next/link';

const SITE_NAME = process.env.SITE_NAME || 'VVS JEWELERS';

const MENU_LINKS = [
  { label: 'Watches', href: '/collections/watches' },
  { label: 'Engagement Rings', href: '/collections/engagement-rings' },
  { label: 'Wedding Bands', href: '/collections/wedding-bands' },
  { label: 'Customize Your Piece', href: '/pages/custom' },
  { label: 'Essentials', href: '/collections/essentials' },
];

const SUPPORT_LINKS = [
  { label: 'Contact Us Now', href: '/pages/contact' },
  { label: 'Returns/Exchange', href: '/pages/returns' },
  { label: 'Terms of Service', href: '/policies/terms-of-service' },
  { label: 'Privacy Policy', href: '/policies/privacy-policy' },
];

export default function Footer() {
  return (
    <footer className="bg-black border-t border-brand-border pt-[68px] pb-0">
      <div className="max-w-[1440px] mx-auto px-5 md:px-[64px]">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {/* Col 1: Logo + Socials */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="inline-flex items-center mb-6">
              <Image
                src="/logo.svg"
                alt="VVS Jewelers"
                width={80}
                height={64}
                className="object-contain"
                unoptimized
              />
            </Link>
            <div className="flex gap-6 mt-2">
              {/* Instagram */}
              <a href="#" aria-label="Instagram" className="w-5 h-5 text-white opacity-70 hover:opacity-100 transition-opacity">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" fill="none" stroke="currentColor" strokeWidth="2"/>
                  <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" fill="none" stroke="currentColor" strokeWidth="2"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </a>
              {/* YouTube */}
              <a href="#" aria-label="YouTube" className="w-5 h-5 text-white opacity-70 hover:opacity-100 transition-opacity">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 001.46 6.42 29 29 0 001 12a29 29 0 00.46 5.58 2.78 2.78 0 001.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.96A29 29 0 0023 12a29 29 0 00-.46-5.58z"/>
                  <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="black"/>
                </svg>
              </a>
              {/* TikTok */}
              <a href="#" aria-label="TikTok" className="w-5 h-5 text-white opacity-70 hover:opacity-100 transition-opacity">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.32 6.32 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.76a4.85 4.85 0 01-1.01-.07z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Col 2: Menu */}
          <div>
            <h4 className="font-sub font-semibold text-[14px] text-brand-secondary tracking-[2.1px] uppercase mb-5">MENU</h4>
            <ul className="space-y-4">
              {MENU_LINKS.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="font-body font-light text-[16px] text-[#d1d5db] hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Support */}
          <div>
            <h4 className="font-sub font-semibold text-[14px] text-white tracking-[2.1px] uppercase mb-5">Support</h4>
            <ul className="space-y-4">
              {SUPPORT_LINKS.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="font-body font-light text-[16px] text-[#d1d5db] hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div>
            <h3 className="font-body font-semibold text-[24px] text-white tracking-[-0.6px] mb-2">Join VVS Inner Circle</h3>
            <p className="font-body text-[16px] text-[#9ca3af] mb-6">Sign up for exclusive offers &amp; news!</p>
            <div className="flex border-b border-[#4b5563]">
              <input
                type="email"
                placeholder="Email Address"
                className="flex-1 bg-transparent border-none outline-none font-body font-light text-[16px] text-white placeholder:text-[#6b7280] py-3"
              />
              <button type="submit" className="text-[#d1d5db] hover:text-brand-primary transition-colors py-3 pl-4" aria-label="Subscribe">
                <svg width="14" height="16" viewBox="0 0 14 16" fill="currentColor"><path d="M14 8L0 0v16l14-8z"/></svg>
              </button>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-12 py-8 border-t border-brand-border flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body font-light italic text-[14px] text-[#6b7280]">
            Jewelry that speaks for you — before you say a word.
          </p>
          <p className="font-body text-[12px] text-[#4b5563]">
            © {new Date().getFullYear()} VVS Jewelers. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
