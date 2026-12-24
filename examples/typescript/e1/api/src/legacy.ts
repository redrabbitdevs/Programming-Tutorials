export function parse(text: string): any {
  return JSON.parse(text);
}

export const cache: Record<string, any> = {};

export function show(value: unknown): void {
  console.log(value as any);
}
