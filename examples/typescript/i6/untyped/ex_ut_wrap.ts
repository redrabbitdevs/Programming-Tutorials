import slug from "#slug";

type Slug = string;

function toSlug(title: string): Slug {
  const result = slug(title);
  if (result === "" || result === "-") throw new Error("empty slug");
  return result;
}

console.log(toSlug("Type Operators"));
