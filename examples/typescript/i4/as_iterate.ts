async function* pages(total: number): AsyncGenerator<string[]> {
  for (let page = 1; page <= total; page++) {
    yield [`item ${page}a`, `item ${page}b`];
  }
}

for await (const items of pages(2)) {
  console.log(items.join(", "));
}
export {};
