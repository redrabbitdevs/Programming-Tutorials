function sealed(constructor: Function): void {
  Object.seal(constructor);
  Object.seal(constructor.prototype);
}

@sealed
class Settings {
  theme = "dark";
}

console.log(Object.isSealed(Settings), Object.isSealed(Settings.prototype));
console.log(new Settings().theme);
