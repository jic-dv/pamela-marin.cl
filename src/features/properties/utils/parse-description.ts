import type { DescriptionBlock, Inline } from "@/features/properties/schemas/property";

const ENTITIES: Record<string, string> = { nbsp: " ", amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };

function decode(text: string): string {
  return text.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (match, code: string) => {
    if (code.startsWith("#")) {
      const point = code[1]?.toLowerCase() === "x" ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
      return Number.isFinite(point) && point > 0 && point < 0x110000 ? String.fromCodePoint(point) : match;
    }
    return ENTITIES[code.toLowerCase()] ?? match;
  });
}

const TOKEN = /<\/?([a-z0-9]+)[^>]*>|[^<]+|</gi;

/**
 * Convierte el HTML de la descripcion en bloques tipados con una allowlist (p, br, ul, li, strong, b, em, i).
 * Cualquier otra etiqueta se descarta y su texto se conserva. No se produce HTML: la UI renderiza elementos
 * React, por lo que no hace falta `dangerouslySetInnerHTML` y no hay vector de XSS.
 */
export function parseDescription(html: string): DescriptionBlock[] {
  const blocks: DescriptionBlock[] = [];
  let paragraph: Inline[] | null = null;
  let list: Inline[][] | null = null;
  let item: Inline[] | null = null;
  let bold = 0;
  let italic = 0;

  const clean = (inlines: Inline[]): Inline[] => {
    const merged = inlines.map((part) => ({ ...part, text: part.text.replace(/\s+/g, " ") }));
    const first = merged[0];
    const last = merged[merged.length - 1];
    if (first) first.text = first.text.trimStart();
    if (last) last.text = last.text.trimEnd();
    return merged.filter((part) => part.text.length > 0);
  };

  const flushParagraph = () => {
    if (paragraph) {
      const children = clean(paragraph);
      if (children.length > 0) blocks.push({ type: "p", children });
    }
    paragraph = null;
  };

  for (const match of html.matchAll(TOKEN)) {
    const [raw, tagName] = match;
    if (tagName === undefined) {
      if (raw === "<") continue;
      const inline: Inline = { text: decode(raw), bold: bold > 0, italic: italic > 0 };
      if (item) item.push(inline);
      else (paragraph ??= []).push(inline);
      continue;
    }
    const tag = tagName.toLowerCase();
    const closing = raw.startsWith("</");
    switch (tag) {
      case "p":
        flushParagraph();
        if (!closing) paragraph = [];
        break;
      case "br":
        if (item) item.push({ text: " ", bold: false, italic: false });
        else {
          flushParagraph();
          paragraph = [];
        }
        break;
      case "ul":
        flushParagraph();
        if (closing) {
          if (list && list.length > 0) blocks.push({ type: "ul", items: list });
          list = null;
        } else list = [];
        break;
      case "li":
        if (closing) {
          if (item && list) {
            const cleaned = clean(item);
            if (cleaned.length > 0) list.push(cleaned);
          }
          item = null;
        } else if (list) item = [];
        break;
      case "strong":
      case "b":
        bold = Math.max(0, bold + (closing ? -1 : 1));
        break;
      case "em":
      case "i":
        italic = Math.max(0, italic + (closing ? -1 : 1));
        break;
      default:
        break;
    }
  }
  flushParagraph();
  return blocks;
}

/** Texto plano de los primeros parrafos, para meta description y JSON-LD. */
export function descriptionToText(blocks: DescriptionBlock[], maxLength = 300): string {
  const text = blocks
    .filter((block): block is Extract<DescriptionBlock, { type: "p" }> => block.type === "p")
    .map((block) => block.children.map((part) => part.text).join(""))
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength - 1).replace(/\s+\S*$/, "")}...`;
}
