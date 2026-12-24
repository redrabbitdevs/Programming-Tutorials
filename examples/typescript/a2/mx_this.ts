class Query {
  parts: string[] = [];

  where(text: string): this {
    this.parts.push(`where ${text}`);
    return this;
  }
}

class PagedQuery extends Query {
  limit(count: number): this {
    this.parts.push(`limit ${count}`);
    return this;
  }
}

const query = new PagedQuery().where("age > 3").limit(5);
console.log(query.parts.join(" "));
