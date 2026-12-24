type Point = { x: number; y: number };
type Named = { name?: string; label?: string };
const p3 = { x: 1, y: 2, z: 3 };
const ro: readonly number[] = [1, 2];
const u: unknown = null;

const a1: Point = p3;
// @ts-expect-error excess property in a fresh object literal
const a2: Point = { x: 1, y: 2, z: 3 };
const a3: {} = "text";
// @ts-expect-error a string is a primitive, not an object
const a4: object = "text";
const a5: object = [1, 2];
// @ts-expect-error unknown is assignable only to unknown and any
const a6: string = u;
const a7: Named = {};
// @ts-expect-error a weak type needs at least one shared property
const a8: Named = p3;
const a9: Named = { name: "a" };
// @ts-expect-error a readonly array cannot become a mutable one
const a10: number[] = ro;
const a11: number[] = [...ro];
const a12: (x: number) => void = () => {};
// @ts-expect-error the target would call it without an argument
const a13: () => void = (x: number) => {};
const a14: { x: number } | { y: number } = { x: 1, y: 2 };
const a15: unknown = a14;

const allowed = [a1, a3, a5, a7, a9, a11, a12, a14, a15];
console.log(`${allowed.length} allowed, 6 rejected`);
