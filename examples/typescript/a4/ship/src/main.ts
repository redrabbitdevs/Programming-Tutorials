import { bar } from "./format.ts";

const votes: Record<string, number> = { tea: 5, coffee: 7, water: 2 };

for (const [drink, count] of Object.entries(votes)) {
  console.log(bar(drink, count));
}
