import type { ApiError } from "./src/result.ts";

function describe(error: ApiError): string {
  switch (error.kind) {
    case "http":
      return `server said ${error.status}`;
    case "network":
      return "could not connect";
    case "timeout":
      return "too slow";
    case "aborted":
      return "cancelled";
    case "shape":
      return "unexpected data";
    default:
      return error satisfies never;
  }
}

console.log(describe({ kind: "http", status: 404 }));
console.log(describe({ kind: "timeout" }));
