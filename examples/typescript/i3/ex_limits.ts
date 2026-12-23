const limits = {
  free: 10,
  pro: 100,
} satisfies Record<"free" | "pro", number>;

const sum = Object.values(limits).reduce((total, n) => total + n, 0);
console.log(sum, limits.pro - limits.free);
