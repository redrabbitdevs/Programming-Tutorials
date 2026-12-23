type Label<T> = T extends true ? "on" : "off";

const label: Label<boolean> = "maybe";
console.log(label);
