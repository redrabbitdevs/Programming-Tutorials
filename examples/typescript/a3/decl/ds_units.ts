import { distance } from "./units.js";

const run = distance(5, "km").add(distance("750m"));
console.log(run.km);
