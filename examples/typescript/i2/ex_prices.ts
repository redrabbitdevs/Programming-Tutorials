const prices = { tea: 2, coffee: 3 };

function isItem(text: string): text is keyof typeof prices {
  return Object.hasOwn(prices, text);
}

for (const item of ["tea", "cake"]) {
  console.log(isItem(item) ? prices[item] : "none");
}
