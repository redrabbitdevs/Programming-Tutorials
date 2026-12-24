type Status = "open" | "closed" | "archived";

function label(status: Status): string {
  switch (status) {
    case "open":
      return "Open";
    case "closed":
      return "Closed";
    default: {
      const unhandled: never = status;
      return unhandled;
    }
  }
}

console.log(label("open"));
