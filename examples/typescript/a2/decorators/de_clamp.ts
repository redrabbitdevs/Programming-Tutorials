function clamp(min: number, max: number) {
  return function <This>(
    target: ClassAccessorDecoratorTarget<This, number>,
    _context: ClassAccessorDecoratorContext<This, number>,
  ): ClassAccessorDecoratorResult<This, number> {
    return {
      set(value) {
        target.set.call(this, Math.min(max, Math.max(min, value)));
      },
      init: (value) => Math.min(max, Math.max(min, value)),
    };
  };
}

class Speaker {
  @clamp(0, 100) accessor volume = 150;
}

const speaker = new Speaker();
console.log(speaker.volume);
speaker.volume = -20;
console.log(speaker.volume);
