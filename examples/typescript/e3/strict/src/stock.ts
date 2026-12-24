export type Item = { sku: string; name: string; qty: number };

export function parseLine(line: string): Item {
  const [sku, name, qty] = line.split(",");
  return { sku: sku.trim(), name: name.trim(), qty: Number(qty) };
}
