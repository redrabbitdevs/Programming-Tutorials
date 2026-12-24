import { checkUrl, toShortCode, type ShortCode } from "./links.ts";

export type Link = { code: ShortCode; url: string; visits: number };
export type CreateLink = { url: string };
export type ApiError = { error: string };

type Parsed<T> = { ok: true; value: T } | { ok: false; error: string };

export function parseCreateLink(body: unknown): Parsed<CreateLink> {
  if (typeof body !== "object" || body === null || !("url" in body)) {
    return { ok: false, error: "url required" };
  }
  const { url } = body;
  if (typeof url !== "string") return { ok: false, error: "url required" };
  const problem = checkUrl(url);
  return problem ? { ok: false, error: problem } : { ok: true, value: { url } };
}

export function parseLink(body: unknown): Link | null {
  if (typeof body !== "object" || body === null) return null;
  if (!("code" in body && "url" in body && "visits" in body)) return null;
  const { code, url, visits } = body;
  if (typeof code !== "string" || typeof url !== "string") return null;
  const shortCode = toShortCode(code);
  if (!shortCode || typeof visits !== "number") return null;
  return { code: shortCode, url, visits };
}
