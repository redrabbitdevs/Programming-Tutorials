const stock = new Map([["tea", 3]]);
const view: ReadonlyMap<string, number> = stock;
const tags: ReadonlySet<string> = new Set(["hot"]);

stock.set("cake", 1);
console.log(view.size, tags.has("hot"));
view.set("jam", 2);
