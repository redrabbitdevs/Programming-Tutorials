function prepend<H, T extends unknown[]>(
  head: H,
  tail: [...T],
): [H, ...T] {
  return [head, ...tail];
}

const entry = prepend("id", [7, false]);
console.log(entry[0].toUpperCase(), entry[1].toFixed(1), entry[2]);
