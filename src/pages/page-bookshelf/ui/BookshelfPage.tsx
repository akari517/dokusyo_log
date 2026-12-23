import type { Book } from "../../../entities/book/model/types";
import { BookCard } from "../../../entities/book/ui/BookCard";

const books: Book[] = [
  { id: "1", title: "本A" },
  { id: "2", title: "本B" },
];

export function BookshelfPage() {
  return (
    <div className ="grid grid-cols-3 grid-rows-3 gap-4">
       {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}