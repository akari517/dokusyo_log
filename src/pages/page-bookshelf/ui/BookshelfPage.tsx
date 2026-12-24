import { useState } from "react";
import type { ChangeEvent } from "react";
import type { Book } from "../../../entities/book/model/types";
import { BookCard } from "../../../entities/book/ui/BookCard";
import { savePdf, getPdf } from "../../../entities/note/api/pdf";
import { AppBar } from "../../../shared/ui/AppBar";
import { Link } from "react-router";

const books: Book[] = [
  { id: "1", title: "本A" },
  { id: "2", title: "本B" },
];

export function BookshelfPage() {
  const [message, setMessage] = useState("");

  // 確認用：選んだPDFを bookId "1" で保存
  const handleFile = async (e: ChangeEvent<HTMLInputElement>) => {
    console.log("選択されました");
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      await savePdf("1", file);
      setMessage(`保存しました: ${file.name}`);
    } catch (err) {
      setMessage(`エラー: ${String(err)}`);
    }
  };

  // 確認用：bookId "1" で取り出して、サイズを表示
  const handleGet = async () => {
    const blob = await getPdf("1");
    setMessage(blob ? `取り出しました: ${blob.size} bytes` : "見つかりません");
  };

  return (
    <div>
      <AppBar title="本棚" />

      <div className="p-4">
        <input type="file" accept="application/pdf" onChange={handleFile} />
        <button type="button" onClick={handleGet}>取り出し確認</button>
        <p>{message}</p>
      </div>

      <div className="grid grid-cols-3 grid-rows-3 gap-4">
        {books.map((book) => (
          <Link key={book.id} to={`/books/${book.id}`}>
            <BookCard book={book} />
          </Link>
        ))}
      </div>
    </div>
  );
}