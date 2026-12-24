const prices: Record<string, number> = { A1: 250, B2: 1200 };

export function priceOf(sku: string): number {
  const price = prices[sku];
  if (price === undefined) throw new Error(`unknown SKU: ${sku}`);
  return price;
}
