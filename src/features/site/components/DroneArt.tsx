/** Brazo, motor y helice. La helice se ve de canto: al girar se estrecha a lo ancho (`hx-rotor`). */
function Rotor({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 7} y={y} width="14" height="20" rx="5" className="fill-gold" />
      <ellipse cx={x} cy={y - 3} rx="46" ry="4.5" className="hx-rotor fill-on-ink/75" />
      <circle cx={x} cy={y - 3} r="4" className="fill-gold" />
    </g>
  );
}

/**
 * Ilustracion propia: un drone que encuadra una casa junto al agua. SVG sin atributos `style` (lo exige la CSP);
 * los colores salen de los tokens.
 */
export default function DroneArt({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 480 360" role="img" className="h-auto w-full">
      <title>{label}</title>

      <circle cx="402" cy="62" r="26" className="fill-gold/25" />
      <circle cx="402" cy="62" r="13" className="fill-gold/60" />

      {/* Cerros, terreno y orilla */}
      <path d="M0 292 C70 238 128 262 190 248 C262 232 306 268 372 244 C422 226 456 246 480 238 V360 H0 Z" className="fill-forest/70" />
      <path d="M0 316 C96 286 186 322 276 304 C368 286 422 314 480 298 V360 H0 Z" className="fill-forest" />
      <path d="M40 344 H150 M196 350 H262 M330 340 H438" className="stroke-on-ink/25" strokeWidth="2" strokeLinecap="round" />

      {/* Vista de la camara */}
      <g className="hx-beam">
        <path d="M240 168 L168 292 H312 Z" className="fill-gold/15" />
        <path d="M240 168 L168 292 M240 168 L312 292" className="stroke-gold/50" strokeWidth="1.5" strokeDasharray="5 6" />
      </g>

      {/* Casa y arboles */}
      <path d="M214 272 L240 250 L266 272 V296 H214 Z" className="fill-ink" />
      <path d="M208 274 L240 247 L272 274" className="fill-none stroke-gold" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="233" y="278" width="14" height="18" rx="2" className="fill-gold" />
      <path d="M112 300 L128 262 L144 300 Z M140 304 L152 276 L164 304 Z M338 298 L356 256 L374 298 Z" className="fill-ink/80" />

      {/* Esquinas del encuadre */}
      <path
        d="M182 252 V236 H198 M282 236 H298 V252 M298 296 V312 H282 M198 312 H182 V296"
        className="fill-none stroke-on-ink/80"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Drone */}
      <g className="hx-flight">
        <path d="M205 118 L104 86 M275 118 L376 86 M212 132 L150 126 M268 132 L330 126" className="stroke-on-ink" strokeWidth="9" strokeLinecap="round" />
        <Rotor x={104} y={74} />
        <Rotor x={376} y={74} />
        <Rotor x={150} y={112} />
        <Rotor x={330} y={112} />
        <path d="M208 146 L192 170 M272 146 L288 170 M184 171 H202 M278 171 H296" className="stroke-on-ink" strokeWidth="5" strokeLinecap="round" />
        <rect x="190" y="102" width="100" height="48" rx="24" className="fill-on-ink" />
        <path d="M208 112 C224 100 256 100 272 112" className="fill-none stroke-gold" strokeWidth="5" strokeLinecap="round" />
        <circle cx="270" cy="128" r="4" className="fill-gold" />
        <rect x="226" y="146" width="28" height="12" rx="4" className="fill-gold" />
        <circle cx="240" cy="167" r="14" className="fill-ink stroke-gold" strokeWidth="3" />
        <circle cx="240" cy="167" r="5" className="fill-gold" />
        <circle cx="237" cy="164" r="1.6" className="fill-on-ink" />
      </g>
    </svg>
  );
}
