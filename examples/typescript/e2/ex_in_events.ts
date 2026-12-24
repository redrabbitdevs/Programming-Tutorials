type Events = {
  click: { x: number; y: number };
  key: { code: string };
};

function on<K extends keyof Events>(
  name: K,
  handler: (event: Events[K]) => void,
): void {
  const samples: Events = { click: { x: 3, y: 4 }, key: { code: "Enter" } };
  handler(samples[name]);
}

on("click", (event) => console.log(event.x + event.y));
on("key", (event) => console.log(event.code.toLowerCase()));
