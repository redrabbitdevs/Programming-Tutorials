const count = Promise.resolve(3);
const label = Promise.resolve("items");

const [n, word] = await Promise.all([count, label]);
console.log(n.toFixed(0), word.toUpperCase());

const results = await Promise.allSettled([count, label]);
for (const result of results) {
  if (result.status === "fulfilled") console.log(result.value);
}
export {};
