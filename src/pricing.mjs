const usd = new Intl.NumberFormat('en-US', {style:'currency', currency:'USD'});

export function isDocumentedPrice(record) {
  if (!record || !['verified', 'market-reference'].includes(record.status) || record.market !== 'US' || record.currency !== 'USD') return false;
  if (!Number.isSafeInteger(record.priceCents) || record.priceCents <= 0) return false;
  if (record.status === 'verified' && (typeof record.specification !== 'string' || !record.specification.trim())) return false;
  if (record.status === 'market-reference' && !record.pricingBasis?.trim()) return false;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(record.reviewedOn || '') || !Number.isFinite(Date.parse(record.reviewedOn))) return false;
  const source = record.source;
  const match = record.status === 'verified' ? 'exact-product' : 'similar-category-only';
  if (!source || source.match !== match || !source.product?.trim() || !source.retailer?.trim()) return false;
  if (source.currency !== 'USD' || !Number.isSafeInteger(source.priceCents) || source.priceCents <= 0) return false;
  if (record.status === 'verified' ? source.priceCents !== record.priceCents : record.priceCents > source.priceCents) return false;
  try { return new URL(source.url).protocol === 'https:'; } catch { return false; }
}

export const isVerifiedPrice = record => record?.status === 'verified' && isDocumentedPrice(record);
export const canPurchase = product => isDocumentedPrice(product?.pricing);

export function formatMoney(cents) {
  return Number.isSafeInteger(cents) && cents >= 0 ? usd.format(cents / 100) : 'Price pending';
}

export function cartTotal(cart) {
  let total = 0;
  for (const product of cart) {
    if (!canPurchase(product) || !Number.isSafeInteger(product.qty) || product.qty <= 0) return null;
    total += product.pricing.priceCents * product.qty;
    if (!Number.isSafeInteger(total)) return null;
  }
  return total;
}
