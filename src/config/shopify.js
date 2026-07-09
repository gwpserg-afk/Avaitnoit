// ============================================================
//  SHOPIFY CHECKOUT — fill this in once your store is live.
// ------------------------------------------------------------
//  How to go live with real payments (5 min, no code):
//   1. Create the t-shirt as a product in Shopify (one product,
//      one variant per size).
//   2. Settings → Domains: note your store domain.
//      It looks like  avaitnoir.myshopify.com  (or your custom
//      domain once connected).
//   3. For each size variant, copy its numeric Variant ID.
//      Find it in the product page URL in admin:
//      .../variants/1234567890   ← that number.
//   4. Paste the domain + variant IDs below. Save. Done —
//      "Checkout" now sends the bag to Shopify's hosted checkout
//      (Shop Pay, cards, Apple/Google Pay) and charges real money.
//
//  Until this is filled in, the site falls back to a demo
//  "Order placed." confirmation so the flow is still clickable.
// ============================================================

export const SHOPIFY = {
  // e.g. 'avaitnoir.myshopify.com' — NO https://, NO trailing slash
  domain: '',

  // size  ->  Shopify numeric Variant ID
  variants: {
    XS: '',
    S: '',
    M: '',
    L: '',
    XL: '',
    XXL: '',
  },
}

// True only when a domain AND at least one variant ID are set.
export const isShopifyConfigured = () =>
  Boolean(SHOPIFY.domain) && Object.values(SHOPIFY.variants).some(Boolean)
