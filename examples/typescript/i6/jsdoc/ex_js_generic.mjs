// @ts-check

/**
 * @template T
 * @param {readonly T[]} items
 * @returns {T | undefined}
 */
function last(items) {
  return items.at(-1);
}

console.log(last([1, 2, 3])?.toFixed(1), last(["a"])?.toUpperCase());
