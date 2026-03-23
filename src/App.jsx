import React, { useMemo, useState } from 'react';
import Book from './components/Book';
import './App.css';
import { parseDoc } from "./utils/docParser";
import bookText from "./content/bookText.txt?raw";

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function App() {
  const rawText = bookText;

  const [activeAnnotationId, setActiveAnnotationId] = useState(null);
  const [jumpRequest, setJumpRequest] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [focusedMatchIndex, setFocusedMatchIndex] = useState(0);

  const doc = useMemo(() => parseDoc(rawText), [rawText]);

  const searchIndex = useMemo(() => {
    const q = searchTerm.trim();
    if (!q) return { matchLocations: [], pageMatchBases: [] };

    const re = new RegExp(escapeRegExp(q), "gi");
    const matchLocations = [];
    const pageMatchBases = [];
    const pageMatchCounts = [];
    let running = 0;

    doc.pages.forEach((p, pageIndex) => {
      pageMatchBases[pageIndex] = running;
      const text = p.blocks
        .map((b) => {
          if (b.type === "p") {
            return b.parts.map((part) => (part.type === "text" ? part.text : part.label)).join("");
          }
          if (b.type === "image") return b.alt ?? "";
          return "";
        })
        .join("\n");

      const matches = text.match(re) ?? [];
      pageMatchCounts[pageIndex] = matches.length;
      for (let i = 0; i < matches.length; i++) {
        matchLocations.push({ pageIndex });
      }
      running += matches.length;
    });

    return { matchLocations, pageMatchBases, pageMatchCounts };
  }, [doc.pages, searchTerm]);

  const jumpTo = (anno) => {
    setActiveAnnotationId(anno.id);
    setJumpRequest({
      annotationId: anno.id,
      pageIndex: anno.pageIndex,
      ts: Date.now(),
    });
  };

  const totalMatches = searchIndex.matchLocations.length;
  const normalizedFocused =
    totalMatches === 0 ? 0 : ((focusedMatchIndex % totalMatches) + totalMatches) % totalMatches;

  const jumpToMatch = (nextIndex) => {
    if (totalMatches === 0) return;
    const normalized = ((nextIndex % totalMatches) + totalMatches) % totalMatches;
    setFocusedMatchIndex(normalized);
    setActiveAnnotationId(null);
    setJumpRequest({
      annotationId: null,
      pageIndex: searchIndex.matchLocations[normalized].pageIndex,
      ts: Date.now(),
    });
  };

  return (
    <div className="container">
      <div className="reader">
        <div className="bookWrap">
          <Book
            title="Marie de France"
            pages={doc.pages}
            activeAnnotationId={activeAnnotationId}
            jumpRequest={jumpRequest}
            searchTerm={searchTerm}
            focusedMatchIndex={totalMatches === 0 ? -1 : normalizedFocused}
            pageMatchBases={searchIndex.pageMatchBases}
            onFlipToPageIndex={(pageIndex) => {
              const q = searchTerm.trim();
              if (!q) return;
              const count = searchIndex.pageMatchCounts?.[pageIndex] ?? 0;
              if (count <= 0) return;
              const base = searchIndex.pageMatchBases?.[pageIndex] ?? 0;
              setFocusedMatchIndex(base);
            }}
            onAnnotationClick={({ id, href }) => {
              setActiveAnnotationId(id);
              if (href) window.open(href, "_blank", "noopener,noreferrer");
            }}
          />
        </div>

        <div className="toolbar toolbar--bottom">
          <div className="toolbar__group">
            <input
              className="toolbar__search"
              value={searchTerm}
              placeholder="Search…"
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setFocusedMatchIndex(0);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") jumpToMatch(normalizedFocused);
              }}
            />
            <button
              type="button"
              className="toolbar__btn"
              onClick={() => jumpToMatch(normalizedFocused - 1)}
              disabled={totalMatches === 0}
            >
              Prev
            </button>
            <button
              type="button"
              className="toolbar__btn"
              onClick={() => jumpToMatch(normalizedFocused + 1)}
              disabled={totalMatches === 0}
            >
              Next
            </button>
            <div className="toolbar__meta">
              {searchTerm.trim()
                ? `${totalMatches === 0 ? 0 : normalizedFocused + 1}/${totalMatches}`
                : ""}
            </div>
          </div>

          <div className="toolbar__group toolbar__group--wrap">
            {doc.annotations.map((a) => (
              <button
                key={a.id}
                type="button"
                className={`toolbar__chip${a.id === activeAnnotationId ? " is-active" : ""}`}
                onClick={() => jumpTo(a)}
              >
                {a.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
