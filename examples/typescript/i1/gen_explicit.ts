function emptyList<T>(): T[] {
  return [];
}

const ids = emptyList<number>();
ids.push(7);
ids.push("eight");

console.log(ids);
