const config = Object.freeze({
  mode: "dark",
  limits: { max: 10 },
});

config.limits.max = 20;
console.log(config.limits.max);

try {
  // @ts-expect-error: the type is readonly, and so is the object
  config.mode = "light";
} catch (error) {
  console.log((error as Error).name);
}
