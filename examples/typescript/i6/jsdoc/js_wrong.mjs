// @ts-check

/** @param {string} name */
function shout(name) {
  return `${name}!`;
}

console.log(shout(String(42)));
console.log(shout(42));
