export interface Greeting {
  to: string;
}

export function greet({ to }: Greeting): string {
  return `Hello, ${to}`;
}

console.log(greet({ to: "Ada" }));
