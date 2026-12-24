type WholeCents<N extends number> = `${N}` extends `${number}.${string}`
  ? `Prices are whole cents: write ${N} as an integer`
  : N;

function price<N extends number>(cents: WholeCents<N>): string {
  return `$${(Number(cents) / 100).toFixed(2)}`;
}

console.log(price(999), price(1250));

export function rejected(): void {
  // @ts-expect-error a fraction of a cent
  price(9.99);
}
