import { mean, median, version } from "./stats.js";

const times = [12, 7, 9, 30];
console.log(`stats ${version}`);
console.log(mean(times), median(times));
