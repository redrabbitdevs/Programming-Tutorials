const defaults = { theme: "dark", size: 14 };
type Key = keyof typeof defaults;

function show(key: Key): void {
  console.log(`${key}: ${defaults[key]}`);
}

show("theme");
show("size");
