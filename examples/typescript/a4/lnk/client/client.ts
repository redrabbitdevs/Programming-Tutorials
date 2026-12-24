import { parseLink, type CreateLink } from "../shared/api.ts";
import { checkUrl } from "../shared/links.ts";

const form = document.querySelector("form");
const result = document.querySelector("#result");
if (!form || !result) throw new Error("page is missing its form");

const show = (text: string, href?: string): void => {
  if (href === undefined) {
    result.textContent = text;
    return;
  }
  const link = Object.assign(document.createElement("a"), { href });
  link.textContent = text;
  result.replaceChildren(link);
};

async function shorten(url: string): Promise<void> {
  const body: CreateLink = { url };
  const response = await fetch("/api/links", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data: unknown = await response.json();
  const link = response.ok ? parseLink(data) : null;
  if (!link) return show(`could not shorten (${response.status})`);
  const href = new URL(`/${link.code}`, location.href).href;
  show(href, href);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const input = form.elements.namedItem("url");
  if (!(input instanceof HTMLInputElement)) return;
  const problem = checkUrl(input.value.trim());
  if (problem) return show(problem);
  void shorten(input.value.trim());
});
