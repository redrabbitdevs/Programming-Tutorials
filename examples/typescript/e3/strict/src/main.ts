import { first, value } from "./report.ts";
import { parseLine } from "./stock.ts";

const items = ["A1, tea, 4", "B2, mug, 1"].map(parseLine);
console.log(first(items), value(items));
