import type { Book } from "../model/types";

export function BookCard({ book }: { book: Book }) {
  return <div className="card">{book.title}</div>;
}