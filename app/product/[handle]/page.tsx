import { GridTileImage } from "components/grid/tile";
import Footer from "components/layout/footer";
import { Gallery } from "components/product/gallery";
import { ProductDescription } from "components/product/product-description";
import { HIDDEN_PRODUCT_TAG } from "lib/constants";
import { getProduct, getProductRecommendations } from "lib/shopify";
import type { Image } from "lib/shopify/types";
import type { Metadata } from "next";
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

      {/* Breadcrumb */}
      <div className="px-5 md:px-[64px] py-4 border-b border-brand-border bg-black">
        <div className="flex items-center gap-2 font-body text-[13px] text-[#6b7280]">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <span>/</span>
          <Link href="/collections/all" className="hover:text-white transition-colors">Shop</Link>
          <span>/</span>
          <span className="text-[#9ca3af]">{product.title}</span>
        </div>
      </div>

      {/* Product Detail */}
      <section className="bg-black py-10 md:py-[48px]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-[64px]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-[80px] items-start">
            <Suspense fallback={<div className="w-full aspect-square bg-brand-card border border-brand-border" />}>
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
              {/* Shipping meta */}
              <div className="flex flex-wrap gap-3 mt-8">
                {[
                  { icon: 'M5 12h14M5 12l4-4m-4 4l4 4M19 12l-4-4m4 4l-4 4', label: 'Free Insured Shipping' },
                  { icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4', label: 'Certificate Included' },
                  { icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z', label: '24h Customer Support' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-2 border border-brand-border px-4 py-3 font-body text-[13px] text-[#9ca3af]">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9e8864" strokeWidth="1.5">
                      <path d={item.icon} />
                    </svg>
                    {item.label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <ProductReviews />

      {/* You Might Also Like */}
      <section className="bg-brand-surface border-t border-brand-border py-12 md:py-[64px]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-[64px]">
          <p className="font-sub font-bold text-[12px] text-brand-primary tracking-[3.6px] uppercase text-center mb-3">Related</p>
          <h2 className="font-heading text-[32px] md:text-[40px] uppercase text-white text-center mb-10">YOU MIGHT ALSO LIKE</h2>
          <Suspense fallback={null}>
            <RelatedProducts id={product.id} />
          </Suspense>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-gradient-to-b from-black to-[#0d0800] border-t border-brand-secondary/20 py-12 md:py-[80px] text-center">
        <div className="max-w-[896px] mx-auto px-5">
          <h2 className="font-heading text-[32px] md:text-[40px] uppercase text-white mb-3">JOIN VVS INNER CIRCLE</h2>
          <p className="font-body font-light text-[16px] text-[#9ca3af] mb-8">Get exclusive access to new drops, special offers, and insider updates.</p>
          <div className="flex flex-col sm:flex-row max-w-[480px] mx-auto border-b border-[#4b5563]">
            <input
              type="email"
              placeholder="Email Address"
              className="flex-1 bg-transparent border-none outline-none font-body font-light text-[16px] text-white placeholder:text-[#6b7280] py-3"
            />
            <button
              type="submit"
              className="font-body text-[14px] tracking-[1px] uppercase text-[#d1d5db] hover:text-brand-primary transition-colors py-3 pl-4 whitespace-nowrap"
            >
              SUBSCRIBE →
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

function ProductReviews() {
  const reviews = [
    { text: '"Absolutely fire. The detail is insane. Everyone asks where I got it from. Worth every penny."', name: 'Marcus T.', initial: 'M' },
    { text: '"The whole process was smooth, they walked me through everything. Best decision I made."', name: 'David R.', initial: 'D' },
    { text: '"Quality is unmatched. Heavy and clean. Nothing comes close to what they deliver."', name: 'Jasmine L.', initial: 'J' },
  ];
  return (
    <section className="bg-black border-t border-brand-border py-12 md:py-[64px]">
      <div className="max-w-[1440px] mx-auto px-5 md:px-[64px]">
        <div className="flex items-center justify-center gap-4 mb-10">
          <span className="font-heading text-[48px] md:text-[56px] text-brand-primary leading-none">4.9</span>
          <div>
            <div className="flex gap-1 mb-1">{Array.from({length:5}).map((_,i)=><span key={i} className="text-brand-primary text-[16px]">★</span>)}</div>
            <p className="font-body text-[14px] text-[#9ca3af]">207 reviews</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <div key={r.name} className="border border-brand-border p-7">
              <div className="flex gap-1 mb-4">{Array.from({length:5}).map((_,i)=><span key={i} className="text-brand-primary text-[14px]">★</span>)}</div>
              <p className="font-body font-light text-[15px] text-[#d1d5db] leading-[24px] mb-8">{r.text}</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-secondary to-[#5a4030] flex items-center justify-center flex-shrink-0">
                  <span className="font-heading text-[18px] text-white">{r.initial}</span>
                </div>
                <div>
                  <p className="font-body font-semibold text-[15px] text-white">{r.name}</p>
                  <p className="font-body text-[13px] text-[#6b7280]">Verified Customer</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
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
    <ul className="grid grid-cols-2 md:grid-cols-4 gap-[2px]">
      {relatedProducts.slice(0, 4).map((product) => (
        <li key={product.handle}>
          <Link
            className="block border border-brand-border bg-black group hover:border-brand-secondary transition-colors"
            href={`/product/${product.handle}`}
            prefetch={true}
          >
            <div className="aspect-square overflow-hidden relative bg-brand-card">
              <GridTileImage
                alt={product.title}
                src={product.featuredImage?.url}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
              />
            </div>
            <div className="p-4">
              <h3 className="font-body font-light text-[15px] text-white mb-1">{product.title}</h3>
              <p className="font-body font-light text-[18px] text-white">
                {new Intl.NumberFormat('en-US', {
                  style: 'currency',
                  currency: product.priceRange.minVariantPrice.currencyCode,
                }).format(Number(product.priceRange.minVariantPrice.amount))}
              </p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
