import { describe, expect, it } from "vitest";
import { descriptionToText, parseDescription } from "@/features/properties/utils/parse-description";

describe("parseDescription", () => {
  it("convierte parrafos y listas, y conserva negritas", () => {
    const blocks = parseDescription("<p>Hola <strong>mundo</strong></p><ul>  <li>Uno</li>  <li>Dos</li></ul>");
    expect(blocks).toEqual([
      {
        type: "p",
        children: [
          { text: "Hola ", bold: false, italic: false },
          { text: "mundo", bold: true, italic: false },
        ],
      },
      {
        type: "ul",
        items: [[{ text: "Uno", bold: false, italic: false }], [{ text: "Dos", bold: false, italic: false }]],
      },
    ]);
  });

  it("trata <br> como corte de parrafo y descarta vacios", () => {
    const blocks = parseDescription("<p>A<br><br>B<br></p>");
    expect(blocks.map((b) => b.type)).toEqual(["p", "p"]);
  });

  it("decodifica entidades y no produce etiquetas fuera de la allowlist", () => {
    const blocks = parseDescription("<p>5&nbsp;m&amp;2 <script>alert(1)</script><img src=x onerror=alert(1)></p>");
    const text = descriptionToText(blocks);
    expect(text).toContain("5 m&2");
    expect(JSON.stringify(blocks)).not.toContain("<script");
    expect(JSON.stringify(blocks)).not.toContain("onerror");
  });

  it("devuelve lista vacia para entrada vacia", () => {
    expect(parseDescription("")).toEqual([]);
  });
});

describe("descriptionToText", () => {
  it("corta en limite de palabra con puntos suspensivos", () => {
    const blocks = parseDescription(`<p>${"palabra ".repeat(80)}</p>`);
    const text = descriptionToText(blocks, 50);
    expect(text.length).toBeLessThanOrEqual(53);
    expect(text.endsWith("...")).toBe(true);
  });
});
