type Params<Path extends string> =
  Path extends `${string}:${infer Name}/${infer Rest}`
    ? Name | Params<Rest>
    : Path extends `${string}:${infer Name}`
      ? Name
      : never;

type PostParams = Params<"/users/:id/posts/:postId">;
type NoParams = Params<"/about">;

const names: PostParams[] = ["id", "postId"];
const none: NoParams[] = [];
console.log(names, none);
