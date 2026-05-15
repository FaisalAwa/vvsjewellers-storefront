export default function Newsletter() {
  return (
    <section className="bg-brand-dark py-12 md:py-[80px]">
      <div className="max-w-[600px] mx-auto px-5 md:px-10 text-center">
        <h2 className="font-heading font-extrabold text-[30px] md:text-[40px] text-white mb-4">
          Get £10 off your first order
        </h2>
        <p className="font-body text-[15px] md:text-[16px] text-white/60 mb-8 leading-[1.6]">
          Join 12,000+ subscribers. Wellness tips, recipes, and exclusive offers — straight to your inbox.
        </p>
        <form className="flex flex-col sm:flex-row gap-3 mb-4">
          <input
            type="email"
            placeholder="Enter your email address"
            className="flex-1 bg-white/10 border border-white/20 rounded-lg px-5 py-4 font-body text-[15px] text-white placeholder:text-white/40 outline-none focus:border-white/50"
          />
          <button
            type="submit"
            className="bg-brand-dark-green text-white border-none rounded-lg px-7 py-4 font-body font-semibold text-[15px] cursor-pointer whitespace-nowrap hover:opacity-90 transition-opacity"
          >
            Get £10 Off
          </button>
        </form>
        <p className="font-body text-[12px] text-white/40">
          By subscribing, you agree to our Privacy Policy. Unsubscribe at any time.
        </p>
      </div>
    </section>
  );
}
