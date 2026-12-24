const stock = new Map([["tea", 3]]);

function count(item: string): number {
  return stock.get(item)! + 1;
}

console.log(count("tea"));
console.log(count("cake"));
