function states<const T extends readonly string[]>(names: T): T {
  return names;
}

const all = states(["idle", "busy"]);
const second: "busy" = all[1];
console.log(second);
