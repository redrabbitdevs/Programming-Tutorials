import { parseCreateLink } from "../lnk/shared/api.ts";
import { toShortCode, type ShortCode } from "../lnk/shared/links.ts";

type CustomLink = { url: string; code?: ShortCode };
type Parsed = { ok: true; value: CustomLink } | { ok: false; error: string };

function parseCustom(body: unknown): Parsed {
  const parsed = parseCreateLink(body);
  if (!parsed.ok) return parsed;
  if (typeof body !== "object" || body === null || !("code" in body)) {
    return parsed;
  }
  const code = typeof body.code === "string" ? toShortCode(body.code) : null;
  if (!code) return { ok: false, error: "invalid code" };
  return { ok: true, value: { ...parsed.value, code } };
}

const url = "https://example.com/";
for (const body of [{ url }, { url, code: "docs" }, { url, code: "no way" }]) {
  console.log(JSON.stringify(parseCustom(body)));
}
