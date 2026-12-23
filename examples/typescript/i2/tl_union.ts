type Size = "sm" | "lg";
type Color = "red" | "blue";
type ClassName = `btn-${Size}-${Color}`;

const all: ClassName[] = [
  "btn-sm-red",
  "btn-sm-blue",
  "btn-lg-red",
  "btn-lg-blue",
];

console.log(all.length);
