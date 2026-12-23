// @ts-check

/** @satisfies {Record<string, [number, number]>} */
const sizes = {
  small: [1, 2],
  large: [3, 4],
};

console.log(Object.keys(sizes), sizes.small[0]);
