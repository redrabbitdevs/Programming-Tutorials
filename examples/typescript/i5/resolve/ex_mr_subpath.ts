import { squareArea } from "#lib/area";

const total = [1, 2, 3].map(squareArea).reduce((a, b) => a + b, 0);
console.log(total);
