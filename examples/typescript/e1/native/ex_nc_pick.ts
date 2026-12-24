export function pick(early: boolean) {
  return early ? "zebra" : "apple";
}

console.log(pick(true), pick(false));
