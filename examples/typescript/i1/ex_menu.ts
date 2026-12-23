function menu<const T extends readonly { id: string }[]>(items: T): T {
  return items;
}

const items = menu([{ id: "open" }, { id: "quit" }]);
const choice: (typeof items)[number]["id"] = "quit";
console.log(choice);
