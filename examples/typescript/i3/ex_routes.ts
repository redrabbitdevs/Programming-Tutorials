type Route = { path: `/${string}`; auth: boolean };

const routes = {
  home: { path: "/", auth: false },
  account: { path: "/account", auth: true },
} as const satisfies Record<string, Route>;

type Path = (typeof routes)[keyof typeof routes]["path"];

const target: Path = "/account";
console.log(target, routes.account.auth);
