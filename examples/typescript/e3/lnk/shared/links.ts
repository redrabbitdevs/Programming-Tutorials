declare const brand: unique symbol;
export type ShortCode = string & { readonly [brand]: "ShortCode" };

const ALPHABET =
  "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

export function encodeId(n: number): ShortCode {
  if (!Number.isSafeInteger(n) || n < 0) throw new RangeError(`bad id: ${n}`);
  let code = "";
  do {
    code = ALPHABET.charAt(n % 62) + code;
    n = Math.floor(n / 62);
  } while (n > 0);
  return code as ShortCode;
}

export function toShortCode(text: string): ShortCode | null {
  return /^[0-9a-zA-Z]{1,12}$/.test(text) ? (text as ShortCode) : null;
}

export function checkUrl(text: string): string | null {
  if (!URL.canParse(text)) return "not a valid URL";
  const { protocol } = new URL(text);
  if (protocol !== "http:" && protocol !== "https:") {
    return "only http and https links";
  }
  return null;
}
