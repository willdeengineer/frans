function parseInline(text) {
  // Tag syntax:
  // [[id|label]] or [[id|label|href]]
  const parts = [];
  const re = /\[\[([^\]|]+)\|([^\]|]+)(?:\|([^\]]+))?\]\]/g;

  let last = 0;
  let match;
  while ((match = re.exec(text)) !== null) {
    if (match.index > last) {
      parts.push({ type: "text", text: text.slice(last, match.index) });
    }
    const id = match[1].trim();
    const label = match[2];
    const href = match[3]?.trim();
    parts.push({ type: "anno", id, label, href: href || null });
    last = match.index + match[0].length;
  }
  if (last < text.length) {
    parts.push({ type: "text", text: text.slice(last) });
  }
  return parts;
}

function parsePage(pageText) {
  const lines = pageText.split("\n");
  const blocks = [];

  for (const rawLine of lines) {
    const line = rawLine.replace(/\r$/, "");
    const trimmed = line.trim();

    if (trimmed.length === 0) {
      blocks.push({ type: "spacer" });
      continue;
    }

    // Image line: ![alt](src)
    const imgMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)\s*$/);
    if (imgMatch) {
      blocks.push({
        type: "image",
        alt: imgMatch[1] || "Image",
        src: imgMatch[2],
      });
      continue;
    }

    blocks.push({ type: "p", parts: parseInline(line) });
  }

  return blocks;
}

function estimateBlockSize(block) {
  if (block.type === "spacer") return 30;
  if (block.type === "image") return 520;
  if (block.type === "p") {
    let len = 0;
    for (const part of block.parts) {
      if (part.type === "text") len += part.text.length;
      else if (part.type === "anno") len += part.label.length + 4;
    }
    return Math.max(60, len);
  }
  return 100;
}

function mergeTextTokens(tokens) {
  const parts = [];

  for (const token of tokens) {
    if (token.type === "text") {
      if (parts.length > 0 && parts[parts.length - 1].type === "text") {
        parts[parts.length - 1].text += token.text;
      } else {
        parts.push({ type: "text", text: token.text });
      }
      continue;
    }

    parts.push({
      type: "anno",
      id: token.id,
      label: token.label,
      href: token.href ?? null,
    });
  }

  return parts;
}

function tokenizeParagraphParts(parts) {
  const tokens = [];

  for (const part of parts) {
    if (part.type === "text") {
      const pieces = part.text.split(/(\s+)/).filter(Boolean);
      pieces.forEach((piece) => {
        tokens.push({ type: "text", text: piece });
      });
      continue;
    }

    tokens.push({
      type: "anno",
      id: part.id,
      label: part.label,
      href: part.href ?? null,
    });
  }

  return tokens;
}

function toParagraphBlock(tokens, { trimStart = false, trimEnd = false } = {}) {
  const parts = mergeTextTokens(tokens);
  if (parts.length === 0) return null;

  if (trimStart && parts[0].type === "text") {
    parts[0].text = parts[0].text.trimStart();
  }

  const last = parts[parts.length - 1];
  if (trimEnd && last?.type === "text") {
    last.text = last.text.trimEnd();
  }

  const hasContent = parts.some(
    (part) => (part.type === "text" && part.text.length > 0) || part.type === "anno"
  );

  if (!hasContent) return null;
  return { type: "p", parts };
}

function takeParagraphChunk(block, targetSize) {
  if (block.type !== "p") return [block];

  const tokens = tokenizeParagraphParts(block.parts);
  if (tokens.length === 0) return [block, null];

  let size = 0;
  let cut = 0;

  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];
    const tokenSize = token.type === "text" ? token.text.length : token.label.length + 4;

    if (cut > 0 && size + tokenSize > targetSize) {
      break;
    }

    size += tokenSize;
    cut = i + 1;

    if (size >= targetSize) {
      break;
    }
  }

  const headTokens = tokens.slice(0, cut);
  const tailTokens = tokens.slice(cut);

  const head = toParagraphBlock(headTokens, { trimStart: true, trimEnd: true });
  const tail = toParagraphBlock(tailTokens, { trimStart: true, trimEnd: true });

  return [head || block, tail];
}

function splitParagraphBlock(block, targetSize) {
  if (block.type !== "p") return [block];

  const totalSize = estimateBlockSize(block);
  if (totalSize <= targetSize) return [block];

  const chunks = [];
  let remaining = block;

  while (remaining) {
    const [head, tail] = takeParagraphChunk(remaining, targetSize);
    if (head) chunks.push(head);

    if (!tail || tail === remaining) {
      break;
    }

    remaining = tail;
  }

  return chunks.length > 0 ? chunks : [block];
}

function splitBlocksIntoPages(blocks, budget) {
  const pages = [];
  let cur = [];
  let curSize = 0;
  const minUsefulRemainder = 180;

  const pushPage = () => {
    if (cur.length === 0) return;
    pages.push(cur);
    cur = [];
    curSize = 0;
  };

  for (const block of blocks) {
    let currentBlock = block;

    while (currentBlock) {
      const size = estimateBlockSize(currentBlock);
      const remaining = budget - curSize;

      if (size <= remaining) {
        cur.push(currentBlock);
        curSize += size;
        currentBlock = null;
        continue;
      }

      if (currentBlock.type === "p") {
        if (cur.length > 0 && remaining < minUsefulRemainder) {
          pushPage();
          continue;
        }

        const target = Math.max(minUsefulRemainder, Math.min(remaining, budget));
        const [head, tail] = takeParagraphChunk(currentBlock, target);

        if (head) {
          cur.push(head);
          curSize += estimateBlockSize(head);
        }

        if (tail) {
          currentBlock = tail;
          if (budget - curSize < minUsefulRemainder) {
            pushPage();
          }
        } else {
          currentBlock = null;
        }

        continue;
      }

      if (cur.length === 0) {
        pages.push([currentBlock]);
        currentBlock = null;
      } else {
        pushPage();
      }
    }
  }

  if (cur.length > 0) {
    pushPage();
  }

  return pages;
}

export function parseDoc(rawText) {
  const normalized = (rawText ?? "").replace(/\r\n/g, "\n");
  const pageStrings = normalized
    .split(/\n\s*---PAGE---\s*\n|\f/g)
    .map((s) => s.trim())
    .filter(Boolean);

  // Fixed flipbook size (500x700) + padding means we can fit a limited amount.
  // We split long pages into multiple flip pages automatically.
  const BUDGET = 1400;
  const pages = [];
  let pageCounter = 0;

  pageStrings.forEach((pageText) => {
    const blocks = parsePage(pageText);
    const split = splitBlocksIntoPages(blocks, BUDGET);
    split.forEach((pageBlocks) => {
      pageCounter += 1;
      pages.push({ id: `p${pageCounter}`, blocks: pageBlocks });
    });
  });

  const annotations = new Map();
  pages.forEach((p, pageIndex) => {
    p.blocks.forEach((b) => {
      if (b.type !== "p") return;
      b.parts.forEach((part) => {
        if (part.type !== "anno") return;
        if (!annotations.has(part.id)) {
          annotations.set(part.id, {
            id: part.id,
            label: part.label,
            href: part.href,
            pageIndex,
          });
        }
      });
    });
  });

  return {
    pages,
    annotations: Array.from(annotations.values()),
  };
}

