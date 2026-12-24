export function bar(label: string, value: number): string {
  return `${label.padEnd(6)} ${"#".repeat(value)} ${value}`;
}
