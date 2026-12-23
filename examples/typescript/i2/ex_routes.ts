type Method = "GET" | "POST";
type Path = "/users" | "/books";
type Route = `${Method} ${Path}`;

const hits: Record<Route, number> = {
  "GET /users": 0,
  "GET /books": 0,
  "POST /users": 0,
  "POST /books": 0,
};

console.log(Object.keys(hits).length);
