const Http = { Ok: 200, NotFound: 404 } as const;
type Http = (typeof Http)[keyof typeof Http];

const codes: readonly number[] = Object.values(Http);

function isHttp(code: number): code is Http {
  return codes.includes(code);
}

for (const code of [200, 418]) {
  console.log(isHttp(code) ? "known" : "unknown");
}
