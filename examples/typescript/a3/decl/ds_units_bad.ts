import { Distance, distance } from "./units.js";

distance("5 miles");
const fake: Distance = { km: 5, add: (other) => other };
