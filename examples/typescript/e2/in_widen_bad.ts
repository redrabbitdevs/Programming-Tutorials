function chooseKey<T extends string>(a: T, b: T): T {
  return Math.random() < 2 ? a : b;
}

let key = chooseKey("px", "em");
key = "rem";
console.log(key);
