import { leader, vote, type Tally } from "./tally.ts";

let tally: Tally = {};
for (const option of ["tea", "coffee", "coffee"]) {
  tally = vote(tally, option);
}
console.log(tally, leader(tally));
