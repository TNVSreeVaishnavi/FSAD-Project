const placeholderSvg = `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 220">
    <defs>
      <linearGradient id="g" x1="0%" x2="100%" y1="0%" y2="100%">
        <stop offset="0%" stop-color="#0f172a"/>
        <stop offset="100%" stop-color="#1e293b"/>
      </linearGradient>
    </defs>
    <rect width="160" height="220" rx="20" fill="url(#g)"/>
    <rect x="18" y="18" width="124" height="184" rx="14" fill="#e2e8f0" opacity="0.10"/>
    <path d="M52 72h56v10H52zm0 24h56v10H52zm0 24h38v10H52z" fill="#e2e8f0" opacity="0.9"/>
    <path d="M44 48h72v8H44z" fill="#38bdf8"/>
    <text x="80" y="176" text-anchor="middle" font-size="14" font-family="Arial, sans-serif" fill="#e2e8f0">No Cover</text>
  </svg>
`;

export const DEFAULT_BOOK_COVER = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(placeholderSvg)}`;

export const buildOpenLibraryCoverUrl = (isbn, size = "M") =>
  isbn ? `https://covers.openlibrary.org/b/isbn/${isbn}-${size}.jpg?default=false` : "";

export const resolveBookCover = (book) => {
  if (book?.coverUrl?.trim()) {
    return book.coverUrl.trim();
  }

  return DEFAULT_BOOK_COVER;
};
