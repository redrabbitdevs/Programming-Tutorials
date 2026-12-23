import { runInNewContext } from "node:vm";

const foreign: unknown = runInNewContext("new Error('elsewhere')");

console.log(foreign instanceof Error);
if (Error.isError(foreign)) {
  console.log(foreign.message);
}
