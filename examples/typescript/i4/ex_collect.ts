async function collect<T>(source: AsyncIterable<T>): Promise<T[]> {
  const all: T[] = [];
  for await (const item of source) all.push(item);
  return all;
}

async function* letters() {
  yield "a";
  yield "b";
}

console.log((await collect(letters())).join(""));
export {};
