class Draft {
  status = "draft";
}

class Invoice {
  status = "unpaid";
}

function create<T>(make: new () => T): T {
  return new make();
}

console.log(create(Draft).status);
console.log(create(Invoice).status);
