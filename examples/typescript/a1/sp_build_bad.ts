import { buildPath } from "./sp_route.ts";

console.log(buildPath("/users/:id/posts/:postId", { id: "7" }));
