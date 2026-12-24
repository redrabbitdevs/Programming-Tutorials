const Priority = { Low: 1, Normal: 2, High: 3 } as const;
type Priority = (typeof Priority)[keyof typeof Priority];

function label(priority: Priority): string {
  const entry = Object.entries(Priority).find(([, v]) => v === priority);
  return entry ? entry[0] : "unknown";
}

const all: Priority[] = Object.values(Priority);
console.log(all.join(" "), all.map(label).join(" "));
