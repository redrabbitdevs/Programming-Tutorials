const settings = { verbose: false };

function verboseFor(): DisposableStack {
  const stack = new DisposableStack();
  const before = settings.verbose;
  settings.verbose = true;
  stack.defer(() => {
    settings.verbose = before;
  });
  return stack;
}

{
  using _verbose = verboseFor();
  console.log("inside:", settings.verbose);
}
console.log("after:", settings.verbose);
