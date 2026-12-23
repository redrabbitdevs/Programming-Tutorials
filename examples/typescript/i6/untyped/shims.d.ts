declare module "#slug" {
  export default function slug(text: string): string;
}

declare module "#roman" {
  export function toRoman(n: number): string;
}

declare module "#pad" {
  export function pad(
    value: string | number,
    width: number,
    fill?: string,
  ): string;
}
