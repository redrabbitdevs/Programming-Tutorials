export type Cents = number;

export function format(cents: Cents): string {
  return `$${(cents / 100).toFixed(2)}`;
}
