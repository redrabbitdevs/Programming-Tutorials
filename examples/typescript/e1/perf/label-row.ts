type Digit = "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9";
type Code = `${Digit}${Digit}${Digit}`;

export type Entry = { [C in Code]: { code: C; label: `#${C}` } }[Code];

export function add(entry: Entry): string {
  return entry.label;
}
