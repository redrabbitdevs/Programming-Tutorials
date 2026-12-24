export {};

declare global {
  var URL: {
    canParse(text: string): boolean;
    new (text: string): { readonly protocol: string };
  };
}
