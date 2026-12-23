function eventName<F extends string>(field: F): `on${Capitalize<F>}` {
  const head = field.charAt(0).toUpperCase();
  return `on${head}${field.slice(1)}` as `on${Capitalize<F>}`;
}

const saved: "onSave" = eventName("save");
console.log(saved);
