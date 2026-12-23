function choose<T extends string>(
  options: T[],
  current: NoInfer<T>,
): number {
  return options.indexOf(current);
}

console.log(choose(["s", "m", "l"], "m"));
