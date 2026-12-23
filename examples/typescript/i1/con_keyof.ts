type Book = { id: number; title: string };

function describe(key: keyof Book): string {
  return `column: ${key}`;
}

console.log(describe("title"));
console.log(describe("author"));
