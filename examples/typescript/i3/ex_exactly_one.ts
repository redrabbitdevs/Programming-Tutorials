type ExactlyOne<T> = {
  [K in keyof T]: Pick<T, K> &
    Partial<Record<Exclude<keyof T, K>, never>>;
}[keyof T];

type Target = ExactlyOne<{ id: number; slug: string }>;

function show(target: Target): string {
  return target.id === undefined ? `slug ${target.slug}` : `id ${target.id}`;
}

console.log(show({ id: 7 }));
console.log(show({ slug: "intro" }));
// @ts-expect-error: both are present
show({ id: 7, slug: "intro" });
