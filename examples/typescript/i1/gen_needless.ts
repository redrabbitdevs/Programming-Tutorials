function printAll<T>(items: T[]): void {
  console.log(items.join(", "));
}

function printEach(items: unknown[]): void {
  console.log(items.join(", "));
}

printAll([1, 2]);
printEach([1, 2]);
