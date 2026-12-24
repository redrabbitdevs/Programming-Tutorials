type Draft = { method: string; url?: string; body?: string };

class RequestBuilder<Ready extends boolean> {
  declare private readonly ready: Ready;
  readonly draft: Draft;

  constructor(draft: Draft) {
    this.draft = draft;
  }

  to(url: string): RequestBuilder<true> {
    return new RequestBuilder({ ...this.draft, url });
  }

  post(body: string): RequestBuilder<Ready> {
    return new RequestBuilder({ ...this.draft, method: "POST", body });
  }
}

function send(request: RequestBuilder<true>): string {
  return `${request.draft.method} ${request.draft.url}`;
}

const start = new RequestBuilder<false>({ method: "GET" });
console.log(send(start.post("{}").to("/orders")));
console.log(send(start.to("/health")));
