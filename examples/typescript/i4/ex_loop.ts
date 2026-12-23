function join(input: (string | null)[]): string {
  let last: string | undefined;
  for (const item of input) {
    if (item !== null) last = item;
  }
  return last?.toUpperCase() ?? "none";
}

console.log(join(["a", null, "b", null]));
console.log(join([null]));
