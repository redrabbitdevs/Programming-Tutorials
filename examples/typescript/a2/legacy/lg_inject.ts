const wiring: string[] = [];

function inject(token: string) {
  return function (_target: object, _key: unknown, index: number): void {
    wiring.push(`parameter ${index} <- ${token}`);
  };
}

class Store {
  url: string;
  constructor(@inject("DB_URL") url: string, @inject("POOL") size: number) {
    this.url = `${url}?pool=${size}`;
  }
}

console.log(wiring);
console.log(new Store("db://local", 4).url);
