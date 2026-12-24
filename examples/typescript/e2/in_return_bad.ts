function wrap<T>(value: T): T[] {
  return [value];
}

const labels: string[] = wrap(1);
console.log(labels);
