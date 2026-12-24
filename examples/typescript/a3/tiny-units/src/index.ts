import { convert, type LengthUnit } from "./convert.ts";

export { convert, type LengthUnit };

export function format(metres: number, unit: LengthUnit): string {
  const value = convert(metres, "m", unit);
  return `${value.toFixed(2)} ${unit}`;
}
