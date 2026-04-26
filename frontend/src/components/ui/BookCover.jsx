import { useEffect, useState } from "react";
import { DEFAULT_BOOK_COVER, resolveBookCover } from "../../utils/covers";

const BookCover = ({ book, className = "", alt }) => {
  const [src, setSrc] = useState(resolveBookCover(book));

  useEffect(() => {
    setSrc(resolveBookCover(book));
  }, [book]);

  return (
    <img
      src={src}
      alt={alt || book?.title || "Book cover"}
      className={className}
      loading="lazy"
      onError={() => {
        if (src !== DEFAULT_BOOK_COVER) {
          setSrc(DEFAULT_BOOK_COVER);
        }
      }}
    />
  );
};

export default BookCover;
