import { AddToCart } from "components/cart/add-to-cart";
import Price from "components/price";
import Prose from "components/prose";
import { Product } from "lib/shopify/types";
import { VariantSelector } from "./variant-selector";

export function ProductDescription({ product }: { product: Product }) {
  return (
    <>
      {/* Badge */}
      <p className="font-sub font-bold text-[12px] text-brand-primary tracking-[3.6px] uppercase mb-2">
        BEST SELLER
      </p>

      {/* Title */}
      <h1 className="font-heading text-[42px] md:text-[48px] text-white leading-[1] tracking-[1.2px] uppercase mb-4"
        style={{ textShadow: '0 0 20px rgba(255,215,0,0.3)' }}>
        {product.title}
      </h1>

      {/* Stars + Reviews */}
      <div className="flex items-center gap-4 mb-4">
        <span className="text-brand-primary text-[16px] tracking-[2px]">★★★★★</span>
        <span className="font-sub text-[14px] text-brand-muted">(287 Reviews)</span>
      </div>

      {/* Price */}
      <div className="flex items-baseline gap-4 mb-6">
        <span className="font-sub font-light text-[32px] text-white">
          <Price
            amount={product.priceRange.maxVariantPrice.amount}
            currencyCode={product.priceRange.maxVariantPrice.currencyCode}
          />
        </span>
      </div>

      {/* Description */}
      {product.descriptionHtml ? (
        <Prose
          className="font-sub font-light text-[15px] text-[#D1D5DB] leading-[26px] mb-6"
          html={product.descriptionHtml}
        />
      ) : null}

      {/* Variant Selector */}
      <VariantSelector options={product.options} variants={product.variants} />

      {/* Add to Cart */}
      <div className="mt-6">
        <AddToCart product={product} />
      </div>

      {/* Shipping / Trust info */}
      <div className="border-t border-[rgba(255,215,0,0.2)] pt-6 mt-6 flex flex-col gap-4">
        {[
          { text: 'Ships Within Two Weeks Of Purchase' },
          { text: 'Made to Order' },
          { text: 'Sign Up for the Newsletter' },
        ].map((item) => (
          <div key={item.text} className="flex items-center gap-4">
            <span className="text-brand-primary text-[18px]">✦</span>
            <span className="font-sub font-semibold text-[15px] text-white">{item.text}</span>
          </div>
        ))}
      </div>
    </>
  );
}
