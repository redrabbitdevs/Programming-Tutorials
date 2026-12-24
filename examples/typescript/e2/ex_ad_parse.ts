function parse(input: string): number;
function parse(input: string[]): number[];
function parse(input: string | string[]): number | number[];
function parse(input: string | string[]): number | number[] {
  return Array.isArray(input) ? input.map(Number) : Number(input);
}

const one = parse("4");
const many = parse(["1", "2"]);
const either: string | string[] = Math.random() < 2 ? "3" : [];
console.log(one + 1, many.length, parse(either));
