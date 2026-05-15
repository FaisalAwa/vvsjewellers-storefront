import { GridTileImage } from "components/grid/tile";
import FAQAccordion from "components/home/FAQAccordion";
import Newsletter from "components/home/Newsletter";
import Testimonials from "components/home/Testimonials";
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

const TICKER_ITEMS = [
  '✦ 92 ESSENTIAL MINERALS',
  '✦ WILDCRAFTED FROM ST. LUCIA',
  '✦ CERTIFIED ORGANIC',
  '✦ SUPPORTS SKIN VITALITY',
  '✦ SUSTAINED NATURAL ENERGY',
  '✦ GUT HEALTH SUPPORT',
  '✦ THYROID SUPPORT',
  '✦ HORMONE BALANCE',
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

  const tickerText = TICKER_ITEMS.join('    ') + '    ';

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />

      {/* Product Hero */}
      <section className="bg-white py-10 md:py-14">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-start">
            <Suspense fallback={<div className="w-full aspect-square bg-[#f8f7f5] rounded-2xl" />}>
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

      {/* Scrolling Ticker */}
      <div className="bg-brand-dark py-[14px] overflow-hidden">
        <div className="marquee-track font-body text-[13px] font-medium text-white" style={{ letterSpacing: '0.06em' }}>
          {tickerText}
          {tickerText}
        </div>
      </div>

      {/* Related Products */}
      <div className="bg-white py-10 md:py-16">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <RelatedProducts id={product.id} />
        </div>
      </div>

      <Testimonials />
      <FAQAccordion />
      <Newsletter />
      <Footer />
    </>
  );
}

async function RelatedProducts({ id }: { id: string }) {
  const relatedProducts = await getProductRecommendations(id);

  if (!relatedProducts.length) return null;

  return (
    <>
      <h2 className="font-heading font-bold text-[32px] mb-8">You Might Also Like</h2>
      <ul className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {relatedProducts.slice(0, 4).map((product) => (
          <li key={product.handle} className="aspect-square">
            <Link
              className="relative h-full w-full block bg-[#f8f7f5] group rounded-xl overflow-hidden"
              href={`/product/${product.handle}`}
              prefetch={true}
            >
              <GridTileImage
                alt={product.title}
                label={{
                  title: product.title,
                  amount: product.priceRange.maxVariantPrice.amount,
                  currencyCode: product.priceRange.maxVariantPrice.currencyCode,
                }}
                src={product.featuredImage?.url}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
              />
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
