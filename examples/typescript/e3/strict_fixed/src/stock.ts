export type Item = { sku: string; name: string; qty: number };

export function parseLine(line: string): Item {
  const [sku, name, qty] = line.split(",");
  if (sku === undefined || name === undefined || qty === undefined) {
    throw new Error(`expected 3 fields: ${line}`);
  }
  return { sku: sku.trim(), name: name.trim(), qty: Number(qty) };
}
