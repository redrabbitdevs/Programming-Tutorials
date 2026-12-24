const enum Flag {
  Read = 1,
  Write = 2,
}

const mode = Flag.Read | Flag.Write;
console.log(mode);
