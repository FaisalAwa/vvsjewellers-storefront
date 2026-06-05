import { GridTileImage } from "components/grid/tile";
import Footer from "components/layout/footer";
import { Gallery } from "components/product/gallery";
import { ProductDescription } from "components/product/product-description";
import { HIDDEN_PRODUCT_TAG } from "lib/constants";
import { getProduct, getProductRecommendations } from "lib/shopify";
import type { Image } from "lib/shopify/types";
import type { Metadata } from "next";
import NextImage from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

export async function generateMetadata(props: {
  params: Promise<{ handle: string }>;
}): Promise<Metadata> {
  const params = await props.params;
  const product = await getProduct(params.handle);

  if (!product) return notFound();

  const { url, width, height, altText: alt } = product.featuredImage || {};
  const indexable = !product.tags.includes(HIDDEN_PRODUCT_TAG);

  return {
    title: product.seo.title || product.title,
    description: product.seo.description || product.description,
    robots: {
      index: indexable,
      follow: indexable,
      googleBot: { index: indexable, follow: indexable },
    },
    openGraph: url ? { images: [{ url, width, height, alt }] } : null,
  };
}

const REVIEWS = [
  { name: 'Marcus T.', product: 'Custom Pendant', text: '"The custom pendant they made for me is absolutely fire. The attention to detail is insane. Everyone asks where I got it from. Worth every penny."', avatar: '/product/review-marcus.jpg' },
  { name: 'David L.', product: 'Engagement Ring', text: '"Bought my fiancée\'s engagement ring here. The whole process was smooth, they walked me through everything. She absolutely loves it. Best decision I made."', avatar: '/product/review-david.jpg' },
  { name: 'Jasmine R.', product: 'Cuban Link Chain', text: '"Quality is unmatched. I\'ve bought from other jewelers before but nothing comes close to what Moses delivers. The Cuban link chain is heavy and clean."', avatar: '/product/review-jasmine.jpg' },
  { name: 'Chris M.', product: 'Tennis Bracelet', text: '"Fast shipping, great communication, and the bracelet looks even better in person. The VVS stones are crystal clear. Highly recommend."', avatar: '/product/review-chris.jpg' },
  { name: 'Tyler B.', product: 'Custom Design', text: '"They helped me design exactly what I wanted. The 3D preview before production was clutch. Final piece came out perfect. 10/10 experience."', avatar: '/product/review-tyler.jpg' },
  { name: 'Nina P.', product: 'Eternity Band', text: '"Been wearing my eternity band every day for a year now. Still looks brand new. The craftsmanship is next level. You get what you pay for."', avatar: '/product/review-nina.jpg' },
];

export default async function ProductPage(props: {
  params: Promise<{ handle: string }>;
}) {
  const params = await props.params;
  const product = await getProduct(params.handle);

  if (!product) return notFound();

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description,
    image: product.featuredImage.url,
    offers: {
      "@type": "AggregateOffer",
      availability: product.availableForSale
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      priceCurrency: product.priceRange.minVariantPrice.currencyCode,
      highPrice: product.priceRange.maxVariantPrice.amount,
      lowPrice: product.priceRange.minVariantPrice.amount,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />

      {/* Back link */}
      <div className="px-5 md:px-[80px] py-4 border-b border-[#2A2A2A] bg-brand-dark">
        <Link href="/collections/all" className="font-body text-[12px] font-medium uppercase tracking-[1px] text-[#9A9A9A] hover:text-white transition-colors flex items-center gap-2">
          ← Back to Collection
        </Link>
      </div>

      {/* Product Detail */}
      <section className="bg-brand-dark py-10 md:py-14">
        <div className="max-w-[1280px] mx-auto px-5 md:px-[80px]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-start">
            <Suspense fallback={<div className="w-full aspect-square bg-[#141414] border border-[#2A2A2A]" />}>
              <Gallery
                images={product.images.slice(0, 5).map((image: Image) => ({
                  src: image.url,
                  altText: image.altText,
                }))}
              />
            </Suspense>
            <div className="pt-2">
              <Suspense fallback={null}>
                <ProductDescription product={product} />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-brand-dark border-t border-[#2A2A2A] py-12 md:py-[96px]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-[80px]">
          <h2 className="font-heading text-[40px] md:text-[60px] text-white text-center mb-2" style={{ textShadow: '0 0 20px rgba(255,215,0,0.3)' }}>WHAT OUR CLIENTS SAY</h2>
          <p className="font-body font-light italic text-[16px] text-brand-muted text-center mb-12">Real feedback from real customers.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {REVIEWS.map((r) => (
              <div key={r.name} className="bg-black border border-brand-card p-8 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex gap-1 mb-4">
                    <span className="text-brand-primary text-[14px]">★★★★★</span>
                  </div>
                  <p className="font-body font-light italic text-[15px] text-[#D1D5DB] leading-[24px]">{r.text}</p>
                </div>
                <div className="flex items-center gap-4 pt-6">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                    <NextImage src={r.avatar} alt={r.name} fill sizes="48px" className="object-cover" />
                  </div>
                  <div>
                    <p className="font-body font-light text-[16px] text-white">{r.name}</p>
                    <p className="font-body text-[12px] text-brand-faint">{r.product}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* You Might Also Like */}
      <section className="bg-[#0A0A0A] border-t border-[#2A2A2A] py-12 md:py-[64px]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-[80px]">
          <h2 className="font-heading text-[32px] md:text-[36px] uppercase text-white text-center mb-10" style={{ textShadow: '0 0 20px rgba(255,215,0,0.3)' }}>YOU MIGHT ALSO LIKE</h2>
          <Suspense fallback={null}>
            <RelatedProducts id={product.id} />
          </Suspense>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-[#0A0A0A] border-t border-b border-[rgba(255,215,0,0.2)] py-12 md:py-[80px] text-center">
        <div className="max-w-[896px] mx-auto px-5">
          <h2 className="font-heading text-[32px] md:text-[36px] uppercase text-white mb-4" style={{ textShadow: '0 0 20px rgba(255,215,0,0.3)' }}>STAY IN THE LOOP</h2>
          <p className="font-sub font-light text-[17px] text-brand-muted mb-8">Get exclusive access to new drops, special offers, and insider updates.</p>
          <form className="flex max-w-[576px] mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 border-2 border-r-0 border-[rgba(255,215,0,0.3)] bg-transparent outline-none px-6 py-4 font-sub text-[15px] text-white placeholder:text-brand-muted"
            />
            <button
              type="submit"
              className="border-2 border-brand-primary bg-transparent text-brand-primary font-sub font-bold text-[13px] uppercase tracking-[2px] px-7 py-4 hover:bg-brand-primary hover:text-black transition-colors whitespace-nowrap"
            >
              SUBSCRIBE
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </>
  );
}

async function RelatedProducts({ id }: { id: string }) {
  let relatedProducts: Awaited<ReturnType<typeof import('lib/shopify').getProductRecommendations>> = [];
  try {
    relatedProducts = await getProductRecommendations(id);
  } catch {
    relatedProducts = [];
  }

  if (!relatedProducts.length) return null;

  return (
    <ul className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {relatedProducts.slice(0, 4).map((product) => (
        <li key={product.handle}>
          <Link
            className="block border-2 border-[rgba(255,215,0,0.2)] bg-gradient-to-b from-[#0A0A0A] to-black group hover:border-brand-primary transition-colors"
            href={`/product/${product.handle}`}
            prefetch={true}
          >
            <div className="aspect-square overflow-hidden relative">
              <GridTileImage
                alt={product.title}
                src={product.featuredImage?.url}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
              />
            </div>
            <div className="p-5">
              <h3 className="font-sub font-light text-[16px] text-white mb-1">{product.title}</h3>
              <p className="font-sub font-light text-[18px] text-white">
                ${parseFloat(product.priceRange.minVariantPrice.amount).toLocaleString()}
              </p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
