type Fish = { swim: () => string };

function isFish(pet: object): pet is Fish {
  return "swim" in pet && typeof pet.swim === "function";
}

function move(pet: object): string {
  return isFish(pet) ? pet.swim() : "walks";
}

console.log(move({ swim: () => "splash" }));
console.log(move({ swim: "no" }));
