export function first(names: string[]): string {
  // @ts-expect-error noUncheckedIndexedAccess rollout
  return names[0] ?? "(none)";
}
