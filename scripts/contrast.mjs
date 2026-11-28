// Mide el contraste WCAG de los pares de tokens de globals.css (OKLCH -> sRGB).
function oklchToRgb(L, C, hDeg) {
  const h = (hDeg * Math.PI) / 180;
  const a = C * Math.cos(h);
  const b = C * Math.sin(h);
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.291485548 * b;
  const [l, m, s] = [l_ ** 3, m_ ** 3, s_ ** 3];
  const lin = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
  return lin.map((v) => {
    const c = Math.min(1, Math.max(0, v));
    return c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055;
  });
}
const toHex = (rgb) => "#" + rgb.map((v) => Math.round(v * 255).toString(16).padStart(2, "0")).join("");
const luminance = (rgb) => {
  const [r, g, b] = rgb.map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
const c = (L, C, h) => oklchToRgb(L, C, h);

/** #rrggbb a componentes sRGB 0-1, el mismo formato que devuelve oklchToRgb. */
const hex = (value) => [1, 3, 5].map((i) => parseInt(value.slice(i, i + 2), 16) / 255);

const olive = hex("#666f3d"), oliveHover = hex("#545b31");
const light = {
  canvas: c(1, 0, 0), surface: c(1, 0, 0), sunken: c(0.973, 0.009, 95), ink: hex("#13150d"), muted: c(0.465, 0.022, 115),
  line: c(0.915, 0.016, 95), edge: c(0.6, 0.025, 110), link: oliveHover, danger: c(0.5, 0.18, 27), focus: olive,
  accent: olive, accentHover: oliveHover, deep: c(0.955, 0.03, 92), deepRaised: c(0.92, 0.055, 90), onDeepMuted: c(0.43, 0.03, 115),
};
const white = c(1, 0, 0);
const onInkMuted = c(0.83, 0.02, 100);
const forest = hex("#3a4022"), forestDeep = hex("#242815");
const gold = c(0.815, 0.115, 85), goldStrong = c(0.74, 0.12, 80), goldSoft = c(0.92, 0.065, 90), goldInk = c(0.49, 0.09, 72);
const blend = (fg, bg, a) => fg.map((v, i) => v * a + bg[i] * (1 - a));

const pairs = [
  ["ink/canvas", light.ink, light.canvas, 4.5], ["ink/sunken", light.ink, light.sunken, 4.5], ["ink/deep", light.ink, light.deep, 4.5],
  ["muted/canvas", light.muted, light.canvas, 4.5], ["muted/sunken", light.muted, light.sunken, 4.5], ["muted/deep", light.onDeepMuted, light.deep, 4.5],
  ["link/canvas", light.link, light.canvas, 4.5], ["link/sunken", light.link, light.sunken, 4.5], ["danger/surface", light.danger, light.surface, 4.5],
  ["focus/canvas (3:1)", light.focus, light.canvas, 3], ["edge/surface (3:1, inputs)", light.edge, light.surface, 3], ["edge/sunken (3:1)", light.edge, light.sunken, 3],
  ["blanco/olivo (chips, botones y flecha de tarjetas)", white, light.accent, 4.5], ["blanco/olivo hover", white, light.accentHover, 4.5],
  ["blanco/ink (boton negro, header y footer)", white, light.ink, 4.5], ["on-ink-muted/ink (footer)", onInkMuted, light.ink, 4.5],
  ["olivo (icono)/sunken (3:1)", light.accent, light.sunken, 3], ["olivo (icono)/deep (3:1)", light.accent, light.deep, 3],
  ["ink/tono mas oscuro del dorado metalizado", light.ink, c(0.74, 0.115, 76), 4.5], ["texto metalizado (tono oscuro)/olivo oscuro (titular grande)", c(0.74, 0.115, 76), forest, 3],
  ["ink/dorado (boton y chips)", light.ink, gold, 4.5], ["ink/dorado fuerte (hover)", light.ink, goldStrong, 4.5],
  ["dorado/ink (header, footer, panel)", gold, light.ink, 4.5], ["dorado/olivo oscuro", gold, forest, 4.5], ["dorado suave/olivo oscuro", goldSoft, forest, 4.5],
  ["dorado texto/blanco", goldInk, white, 4.5], ["dorado texto/sunken", goldInk, light.sunken, 4.5],
  ["blanco/olivo oscuro (portada y paneles)", white, forest, 4.5], ["blanco/olivo profundo", white, forestDeep, 4.5], ["on-ink-muted/olivo oscuro", onInkMuted, forest, 4.5],
  ["ink sobre vidrio 90% sobre olivo oscuro", light.ink, blend(white, forest, 0.9), 4.5], ["muted sobre vidrio 90% sobre olivo oscuro", light.muted, blend(white, forest, 0.9), 4.5],
  ["blanco/whatsapp (boton)", white, c(0.52, 0.13, 150), 4.5], ["blanco/whatsapp-hover", white, c(0.43, 0.115, 155), 4.5],
];

let failed = 0;
for (const [name, fg, bg, min] of pairs) {
  const r = ratio(fg, bg);
  const ok = r >= min;
  if (!ok) failed += 1;
  console.log(`${ok ? "OK  " : "FALLA"} ${r.toFixed(2).padStart(5)}:1  (min ${min})  ${name}`);
}
process.exitCode = failed ? 1 : 0;
