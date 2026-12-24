type Digit = "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9";
export type Code = `${Digit}${Digit}${Digit}`;

export type Row = { [C in Code]: { code: { value: C } } }[Code];

export function save(row: Row): string {
  return row.code.value;
}
