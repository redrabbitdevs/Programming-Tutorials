import type { Link } from "../shared/api.ts";
import { encodeId, type ShortCode } from "../shared/links.ts";

export type Store = {
  add(url: string): Link;
  get(code: ShortCode): Link | null;
  visit(code: ShortCode): string | null;
};

export function createStore(firstId = 1000): Store {
  const links = new Map<ShortCode, Link>();
  let nextId = firstId;
  return {
    add(url) {
      const link = { code: encodeId(nextId++), url, visits: 0 };
      links.set(link.code, link);
      return { ...link };
    },
    get(code) {
      const link = links.get(code);
      return link ? { ...link } : null;
    },
    visit(code) {
      const link = links.get(code);
      if (link) link.visits++;
      return link?.url ?? null;
    },
  };
}
