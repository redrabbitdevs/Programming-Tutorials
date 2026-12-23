type Post = { tags?: string[] };
type Tag = NonNullable<Post["tags"]>[number];

function firstTag(post: Post): Tag | "none" {
  return post.tags?.[0] ?? "none";
}

console.log(firstTag({ tags: ["ts"] }));
console.log(firstTag({}));
