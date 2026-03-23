import React, { useRef, useEffect } from 'react'
import HTMLFlipBook from "react-pageflip";
import cover from '../assets/cover.jpg';

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function renderWithSearchHighlight(text, searchTerm, matchIndexRef, focusedMatchIndex) {
  if (!searchTerm) return text;
  const trimmed = searchTerm.trim();
  if (!trimmed) return text;

  const re = new RegExp(escapeRegExp(trimmed), "gi");
  const pieces = text.split(re);
  if (pieces.length === 1) return text;

  const matches = text.match(re) ?? [];
  const out = [];
  for (let i = 0; i < pieces.length; i++) {
    if (pieces[i]) out.push(<React.Fragment key={`t-${i}`}>{pieces[i]}</React.Fragment>);
    if (i < matches.length) {
      const matchIdx = matchIndexRef.current;
      matchIndexRef.current += 1;
      const isFocused = matchIdx === focusedMatchIndex;
      out.push(
        <mark
          key={`m-${i}`}
          className={`text-searchHit${isFocused ? " is-focused" : ""}`}
          data-match-idx={matchIdx}
        >
          {matches[i]}
        </mark>
      );
    }
  }
  return out;
}

function Book({
  title = "Marie de France",
  pages,
  activeAnnotationId,
  onAnnotationClick,
  jumpRequest,
  searchTerm,
  focusedMatchIndex,
  pageMatchBases,
  onFlipToPageIndex,
}) {
  const flipRef = useRef(null);
  const pendingJumpRef = useRef(null);

  useEffect(() => {
    if (!jumpRequest) return;
    if (jumpRequest.pageIndex == null) return;
    if (!flipRef.current?.pageFlip) return;

    pendingJumpRef.current = jumpRequest.annotationId || null;
    // Use a direct page jump to avoid "flip then snap back" glitches
    // when the target is multiple spreads away.
    flipRef.current.pageFlip().turnToPage(jumpRequest.pageIndex + 1); // +1 because cover is page 0
  }, [jumpRequest]);

  return (
    <HTMLFlipBook 
      ref={flipRef}
      width={500} 
      height={700}
      maxShadowOpacity={0.5}
      drawShadow={true}
      showCover={true}
      startPage={0}
      usePortrait={false}
      size='fixed'
      onFlip={(e) => {
        // e.data is the book's current page index (includes cover at 0)
        const bookPage = typeof e?.data === "number" ? e.data : null;
        if (bookPage == null) return;
        const pageIndex = bookPage - 1; // -1 because cover is page 0
        if (pageIndex < 0) return;
        onFlipToPageIndex?.(pageIndex);
      }}
    >
      <div className="page" style={{ background: 'transparent' }}>
        <div className="page-">
          <img 
            src={cover} 
            alt="Pokémon Logo" 
            className="pokemon-logo"
          />
        </div>
      </div>

      {(pages ?? []).map((page, idx) => {
        const matchIndexRef = { current: pageMatchBases?.[idx] ?? 0 };
        return (
        <div className="page" key={page.id ?? idx}>
          <div className="page-content page-content--text">
            <div className="text-page">
              <div className="text-page__header">
                <div className="text-page__title">{title}</div>
                <div className="text-page__pageNo">{idx + 1}</div>
              </div>

              <div className="text-page__body">
                {page.blocks.map((block, blockIdx) => {
                  if (block.type === "spacer") {
                    return <div key={blockIdx} className="text-page__spacer" />;
                  }

                  if (block.type === "image") {
                    return (
                      <img
                        key={blockIdx}
                        className="text-page__img"
                        src={block.src}
                        alt={block.alt}
                      />
                    );
                  }

                  if (block.type === "p") {
                    return (
                      <p key={blockIdx}>
                        {block.parts.map((part, partIdx) => {
                          if (part.type === "text") {
                            return (
                              <React.Fragment key={partIdx}>
                                {renderWithSearchHighlight(part.text, searchTerm, matchIndexRef, focusedMatchIndex)}
                              </React.Fragment>
                            );
                          }
                          const isActive = part.id === activeAnnotationId;
                          const className = `text-anno${isActive ? " is-active" : ""}`;

                          const handleClick = (e) => {
                            e.preventDefault();
                            onAnnotationClick?.({ id: part.id, label: part.label, href: part.href });
                          };

                          if (part.href) {
                            return (
                              <a
                                key={partIdx}
                                href={part.href}
                                className={className}
                                onClick={handleClick}
                                data-anno-id={part.id}
                              >
                                {renderWithSearchHighlight(part.label, searchTerm, matchIndexRef, focusedMatchIndex)}
                              </a>
                            );
                          }

                          return (
                            <button
                              key={partIdx}
                              type="button"
                              className={className}
                              onClick={handleClick}
                              data-anno-id={part.id}
                            >
                              {renderWithSearchHighlight(part.label, searchTerm, matchIndexRef, focusedMatchIndex)}
                            </button>
                          );
                        })}
                      </p>
                    );
                  }

                  return null;
                })}
              </div>
            </div>
          </div>
        </div>
      )})}
    </HTMLFlipBook>
  );
}

export default Book