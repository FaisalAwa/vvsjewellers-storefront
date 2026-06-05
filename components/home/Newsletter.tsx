export default function Newsletter() {
  return (
    <section className="bg-[#111111] border-t border-[#2A2A2A] py-12 md:py-[80px] px-5 md:px-[80px] text-center">
      <div className="max-w-[560px] mx-auto">
        <span className="font-body text-[11px] font-semibold tracking-[3px] uppercase text-brand-primary block mb-3">Stay in the Loop</span>
        <h2 className="font-heading font-black text-[28px] md:text-[36px] uppercase text-white mb-3">New Arrivals & Exclusive Drops</h2>
        <p className="font-body text-[14px] text-[#9A9A9A] mb-8">Be the first to know about new pieces, limited drops, and special offers.</p>
        <form className="flex border border-[#2A2A2A]">
          <input
            type="email"
            placeholder="Your email address"
            className="flex-1 bg-transparent border-none outline-none px-4 py-3 font-body text-[13px] text-white placeholder:text-[#555]"
          />
          <button
            type="submit"
            className="bg-brand-primary text-black font-heading font-bold text-[12px] uppercase tracking-[1.5px] px-6 py-3 hover:opacity-90 transition-opacity whitespace-nowrap"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}
