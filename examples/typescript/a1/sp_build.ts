import { buildPath } from "./sp_route.ts";

const url = buildPath("/users/:id/posts/:postId", { id: "7", postId: "42" });
console.log(url);
console.log(buildPath("/about", {}));
