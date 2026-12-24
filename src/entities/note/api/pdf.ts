//pdfのノートの保存と取得
import { openBookNoteDB } from "../../../shared/api/db";

export async function savePdf(bookId: string, file: File): Promise<void> {
  const db = await openBookNoteDB();
  await db.put("pdfs", file, bookId);
}

export async function getPdf(bookId: string): Promise<Blob | undefined> {
  const db = await openBookNoteDB();
  return db.get("pdfs", bookId);
}