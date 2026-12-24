import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { getPdf } from "../../../entities/note/api/pdf";

export function NoteViewingPage() {
  const { bookId } = useParams();
  const [url, setUrl] = useState<string | null>(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!bookId) return;

    let objectUrl: string | null = null;
    let cancelled = false;
    setNotFound(false);

    getPdf(bookId).then((blob) => {
      if (cancelled) return;
      if (!blob) {
        setNotFound(true);
        return;
      }
      objectUrl = URL.createObjectURL(blob);
      setUrl(objectUrl);
    });

    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [bookId]);

  if (notFound) return <p>PDFが見つかりません</p>;
  if (!url) return <p>読み込み中...</p>;

  return (
    <div className="h-screen w-full">
      <iframe src={url} className="h-full w-full" title={`bookId ${bookId}`} />
    </div>
  );
}