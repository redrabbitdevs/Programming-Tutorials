export type LengthUnit = "m" | "km" | "mi";

const metres: Record<LengthUnit, number> = { m: 1, km: 1000, mi: 1609.344 };

export function convert(
  value: number,
  from: LengthUnit,
  to: LengthUnit,
): number {
  return (value * metres[from]) / metres[to];
}
