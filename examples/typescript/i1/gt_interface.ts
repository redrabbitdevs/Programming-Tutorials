interface Comparer<T> {
  compare(a: T, b: T): number;
}

const byLength: Comparer<string> = {
  compare: (a, b) => a.length - b.length,
};

const words = ["ccc", "a", "bb"];
console.log(words.toSorted(byLength.compare));
