type Event = "open" | "close";
type Handlers = Record<Event, (name: string) => string>;

const handlers = {
  open: (name) => `opened ${name.toUpperCase()}`,
  close: (name) => `closed ${name}`,
} satisfies Handlers;

console.log(handlers.open("a.txt"));
console.log(handlers.close("a.txt"));
