type Price = { cents: number };

const menu = {
  tea: { cents: 250 },
  cake: { cents: 400 },
} satisfies Record<string, Price>;

type Item = keyof typeof menu;

function cost(item: Item): number {
  return menu[item].cents;
}

console.log(cost("tea") + cost("cake"));
