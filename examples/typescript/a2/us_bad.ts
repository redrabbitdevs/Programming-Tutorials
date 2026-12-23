const file = {
  close(): void {
    console.log("closed");
  },
};

{
  using handle = file;
  console.log("reading");
}
