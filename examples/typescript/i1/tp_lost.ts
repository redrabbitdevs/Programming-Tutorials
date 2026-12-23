type Fish = { swim: () => string };

function isFish(pet: object): boolean {
  return "swim" in pet;
}

function move(pet: object): string {
  return isFish(pet) ? pet.swim() : "walks";
}
