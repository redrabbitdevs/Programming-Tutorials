export function retries(options?: { retries?: number }): number {
  return options?.retries ?? 3;
}
