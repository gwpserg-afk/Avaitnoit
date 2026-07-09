import { SHOPIFY, isShopifyConfigured } from '../config/shopify'

// Build a Shopify cart permalink that lands directly on the hosted checkout.
// Format: https://{domain}/cart/{variantId}:{qty},{variantId}:{qty}
export function buildCheckoutUrl(items) {
  const pairs = items
    .map((i) => {
      const vid = SHOPIFY.variants[i.size]
      return vid ? `${vid}:${i.qty}` : null
    })
    .filter(Boolean)

  if (!pairs.length) return null
  return `https://${SHOPIFY.domain}/cart/${pairs.join(',')}`
}

// Returns 'redirect' (sent to Shopify) or 'mock' (no store configured yet).
export function checkout(items) {
  if (isShopifyConfigured()) {
    const url = buildCheckoutUrl(items)
    if (url) {
      window.location.href = url
      return 'redirect'
    }
  }
  return 'mock'
}
