import { total, type Votes } from "./index.ts";

const votes: Votes = { tea: 5, coffee: 7 };
console.log(total(votes));
