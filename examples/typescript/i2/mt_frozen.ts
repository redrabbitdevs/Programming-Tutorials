type Frozen<T> = { readonly [K in keyof T]: T[K] };

const point: Frozen<{ x: number }> = { x: 1 };
point.x = 2;
