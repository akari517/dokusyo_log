import { Route, Routes } from "react-router";

import { BookshelfPage } from "../../pages/page-bookshelf/ui/BookshelfPage";
import { NoteViewingPage } from "../../pages/page-note-viewing/ui/NoteViewingPage";

export const Router = () => {
  return (
        <Routes>
          <Route path="/" element={<BookshelfPage />} />
          <Route path="/books/:bookId" element={<NoteViewingPage />} />
        </Routes>
  );
};