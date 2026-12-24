function choose<T>(a: T, b: T): T {
  return Math.random() < 2 ? a : b;
}

function chooseKey<T extends string>(a: T, b: T): T {
  return Math.random() < 2 ? a : b;
}

let unit = choose("px", "em");
unit = "rem";

let key = chooseKey("px", "em");
key = "em";

console.log(unit, key);
