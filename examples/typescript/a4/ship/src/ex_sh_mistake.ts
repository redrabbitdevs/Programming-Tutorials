import { bar } from "./format.ts";

const answers = ["4", "2"];
for (const [index, answer] of answers.entries()) {
  console.log(bar(`q${index + 1}`, Number(answer)));
}
