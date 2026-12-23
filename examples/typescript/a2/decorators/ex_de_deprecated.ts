function deprecated(message: string) {
  return function <This, Args extends unknown[], Return>(
    method: (this: This, ...args: Args) => Return,
    context: ClassMethodDecoratorContext<This>,
  ) {
    let warned = false;
    return function (this: This, ...args: Args): Return {
      if (!warned) {
        console.log(`${String(context.name)} is deprecated: ${message}`);
        warned = true;
      }
      return method.call(this, ...args);
    };
  };
}

class Api {
  @deprecated("use fetchUser instead")
  getUser(id: number): string {
    return `user ${id}`;
  }
}

const api = new Api();
console.log(api.getUser(1));
console.log(api.getUser(2));
