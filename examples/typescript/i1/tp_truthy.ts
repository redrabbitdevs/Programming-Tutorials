const input = [3, null, 0, 8];
const numbers = input.filter((n) => !!n);

console.log(numbers.map((n) => n.toFixed(1)));
