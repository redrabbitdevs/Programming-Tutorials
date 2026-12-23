type Book = { isbn: string; title: string; year?: number };

function complete(book: Required<Book>): string {
  return `${book.title} (${book.year})`;
}

const draft: Book = { isbn: "1", title: "Emma" };
const full = { ...draft, year: draft.year ?? 1815 };

console.log(complete(full));
