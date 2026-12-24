export const labels = ["min", "max"] as const;

export function range(values: readonly number[]): [number, number] {
  return [Math.min(...values), Math.max(...values)];
}

export const defaults = { precision: 2, unit: "ms" };

export const sample: number[] = [12, 7, 30].map((value) => value * 2);

const [low, high] = range(sample);
console.log(`${labels[0]} ${low}, ${labels[1]} ${high}`, defaults.unit);
