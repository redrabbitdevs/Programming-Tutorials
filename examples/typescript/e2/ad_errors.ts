type Checked<P extends string> = P extends `/${string}` ? P : never;
type Explained<P extends string> = P extends `/${string}`
  ? P
  : `Route paths start with "/": ${P}`;

function routeA<P extends string>(path: Checked<P>): P {
  return path;
}

function routeB<P extends string>(path: Explained<P>): P {
  return path as P;
}

function routeC(path: `/${string}`): string {
  return path;
}

routeA("users");
routeB("users");
routeC("users");
