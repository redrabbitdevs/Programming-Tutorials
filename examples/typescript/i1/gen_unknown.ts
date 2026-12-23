function first(items: unknown[]): unknown {
  return items[0];
}

const leader = first(["Ada", "Linus"]);
console.log(leader.toUpperCase());
