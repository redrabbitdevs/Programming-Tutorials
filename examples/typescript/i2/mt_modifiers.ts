type Frozen<T> = { readonly [K in keyof T]: T[K] };
type Draft<T> = { -readonly [K in keyof T]?: T[K] };

const point: Frozen<{ x: number; y: number }> = { x: 1, y: 2 };
const draft: Draft<typeof point> = {};
draft.x = point.x + 1;

console.log(point, draft);
