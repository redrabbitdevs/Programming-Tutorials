const name = "shapes-kit";
const kit: typeof import("shapes-kit") = await import(name);

console.log(Object.keys(kit).sort().join(","));
export {};
