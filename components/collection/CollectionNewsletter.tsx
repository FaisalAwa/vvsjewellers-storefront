export default function CollectionNewsletter() {
  return (
    <section className="py-12 md:py-[80px] px-5 md:px-[64px] text-center bg-gradient-to-b from-black to-[#0d0800] border-t border-brand-secondary/20">
      <h2 className="font-body font-semibold text-[24px] md:text-[28px] text-white tracking-[-0.6px] mb-2">
        Stay in the Loop
      </h2>
      <p className="font-body text-[16px] text-[#9ca3af] mb-8">
        New drops, exclusive offers, and VVS insider news — straight to your inbox.
      </p>
      <div className="flex flex-col sm:flex-row max-w-[480px] mx-auto border-b border-[#4b5563]">
        <input
          type="email"
          placeholder="Enter your email"
          className="flex-1 bg-transparent border-none outline-none font-body font-light text-[16px] text-white placeholder:text-[#6b7280] py-3"
        />
        <button
          type="submit"
          className="font-body text-[14px] tracking-[1px] uppercase text-[#d1d5db] hover:text-brand-primary transition-colors py-3 pl-4 whitespace-nowrap"
        >
          SUBSCRIBE →
        </button>
      </div>
    </section>
  );
}
