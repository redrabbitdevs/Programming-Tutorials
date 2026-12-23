import slug from "#slug";

type Slug = string & { readonly __slug: true };

function toSlug(title: string): Slug {
  const result = slug(title);
  if (result === "" || result === "-") throw new Error("empty slug");
  return result as Slug;
}

console.log(toSlug("Type Operators"));
