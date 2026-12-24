const early = Math.random() < 0.5;
const word = early ? "zebra" : "apple";

const nothing: null = word;
console.log(nothing);
