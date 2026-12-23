const input = [3, null, 0, 8];
const numbers = input.filter((n) => n !== null);

console.log(numbers.map((n) => n.toFixed(1)));
