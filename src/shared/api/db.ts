import { openDB } from "idb";

export const DB_NAME = "booknote";
export const DB_VERSION = 1;

export function openBookNoteDB() {
  return openDB(DB_NAME, DB_VERSION, {
    upgrade(db) {
      if (!db.objectStoreNames.contains("pdfs")) {
        db.createObjectStore("pdfs");
      }
    },
  });
}