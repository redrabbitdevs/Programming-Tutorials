// @ts-check

/**
 * @param {string} name
 * @param {number} [times]
 */
export function greet(name, times = 1) {
  return Array(times).fill(`hi ${name}`).join(", ");
}

console.log(greet("Ada", 2));
