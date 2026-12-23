type Page = { results: { title: string }[] };
type Result = Page["results"][number];

function titles(page: Page): Result["title"][] {
  return page.results.map((result) => result.title);
}

console.log(titles({ results: [{ title: "A" }, { title: "B" }] }));
