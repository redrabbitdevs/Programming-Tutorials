import "./dm_polyfill.ts";

function label(text: string) {
  return function (_value: undefined, context: ClassFieldDecoratorContext) {
    context.metadata[context.name] = text;
  };
}

class Product {
  @label("Product name") name = "";
  @label("Price in cents") price = 0;
}

console.log(Product[Symbol.metadata]);
