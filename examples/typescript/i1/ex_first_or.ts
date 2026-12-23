function firstOr<T>(items: T[], otherwise: NoInfer<T>): T {
  return items.length > 0 ? items[0] : otherwise;
}

const none: number[] = [];
console.log(firstOr([10, 20], 0));
console.log(firstOr(none, -1));
