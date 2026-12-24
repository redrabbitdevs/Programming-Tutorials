const prices: Record<string, number> = { A1: 250, B2: 1200 };

export function priceOf(sku: string): number {
  return prices[sku];
}
