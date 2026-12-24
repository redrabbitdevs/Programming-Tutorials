import { add } from "./label-row.ts";

console.log(add({ code: "007", label: "#007" }));

// @ts-expect-error the label must match the code
add({ code: "123", label: "#124" });
