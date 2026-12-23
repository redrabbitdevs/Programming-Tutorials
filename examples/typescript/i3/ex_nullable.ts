type NullableProps<T> = { [K in keyof T]: T[K] | null };

const row: NullableProps<{ id: number; note: string }> = {
  id: 1,
  note: null,
};
// @ts-expect-error: a missing property is not the same as null
const bad: NullableProps<{ id: number }> = {};

console.log(row.note, Object.keys(bad).length);
