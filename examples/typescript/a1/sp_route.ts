export type Params<Path extends string> =
  Path extends `${string}:${infer Name}/${infer Rest}`
    ? Name | Params<Rest>
    : Path extends `${string}:${infer Name}`
      ? Name
      : never;

export function buildPath<P extends string>(
  path: P,
  params: Record<Params<P>, string>,
): string {
  const values: Record<string, string> = params;
  return path.replace(/:(\w+)/g, (_match, name: string) => values[name] ?? "");
}
