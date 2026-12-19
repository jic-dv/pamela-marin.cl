/** Estaca de vertice del lote: poste corto con cabeza dorada. Aparece clavandose al revelar la seccion (`hx-stake`). */
function Stake({ x, y, delay }: { x: number; y: number; delay: string }) {
  return (
    <g className={`hx-stake ${delay}`}>
      <path d={`M${x} ${y} V${y - 18}`} className="stroke-ink" strokeWidth="3" strokeLinecap="round" />
      <circle cx={x} cy={y - 20} r="5.5" className="fill-gold stroke-ink" strokeWidth="2" />
    </g>
  );
}

/**
 * Ilustracion propia de la seccion de tasacion y topografia: un teodolito mide un terreno loteado con una casa
 * tasada, frente al mar y las islas de Chiloe, con curvas de nivel en el suelo. Sin atributos `style` (CSP); los
 * colores salen de los tokens. La medicion se anima una sola vez al aparecer (menos de 5 s, WCAG 2.2.2).
 */
export default function SurveyArt({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 960 420" preserveAspectRatio="xMidYMax slice" role="img" className="size-full">
      <title>{label}</title>

      {/* Sol y cordillera lejana */}
      <circle cx="176" cy="96" r="42" className="fill-gold/15" />
      <circle cx="176" cy="96" r="20" className="fill-gold/50" />
      <path d="M0 214 C80 188 150 198 232 190 C318 182 372 204 462 196 C552 188 628 172 716 182 C804 192 884 178 960 186 V236 H0 Z" className="fill-on-ink/10" />

      {/* Mar con reflejos e islas */}
      <path d="M0 226 H960 V292 H0 Z" className="fill-forest-deep" />
      <path d="M48 244 H118 M188 256 H236 M566 248 H648 M712 262 H770 M842 244 H904 M110 274 H160" className="stroke-gold/35" strokeWidth="2" strokeLinecap="round" />
      <path d="M286 240 C318 222 372 216 430 222 C474 226 502 236 520 244 C452 250 352 252 286 240 Z" className="fill-forest" />
      <path d="M612 236 C632 226 664 224 690 230 C676 238 640 240 612 236 Z" className="fill-forest" />

      {/* Lomajes */}
      <path d="M0 292 C120 252 222 264 330 272 C452 282 522 248 642 252 C762 256 862 238 960 248 V420 H0 Z" className="fill-forest" />
      <path d="M0 340 C140 312 282 296 420 306 C562 316 700 292 822 298 C882 300 932 308 960 312 V420 H0 Z" className="fill-olive" />

      {/* Curvas de nivel */}
      <g className="fill-none stroke-gold/30" strokeWidth="1.5" strokeDasharray="2 7" strokeLinecap="round">
        <path d="M0 368 C152 340 292 326 432 336 C572 346 702 324 960 340" />
        <path d="M0 394 C162 370 302 358 442 366 C582 374 722 354 960 370" />
        <path d="M0 418 C172 398 312 388 452 394 C592 400 732 384 960 398" />
      </g>

      {/* Cerco */}
      <path d="M552 334 C612 330 668 326 724 326" className="fill-none stroke-on-ink/35" strokeWidth="1.5" />
      <path d="M552 346 C612 342 668 338 724 338" className="fill-none stroke-on-ink/35" strokeWidth="1.5" />
      <path d="M556 352 V318 M612 348 V314 M668 344 V310 M722 342 V308" className="stroke-ink/70" strokeWidth="6" strokeLinecap="round" />

      {/* Lote subdividido: deslinde punteado y linea de subdivision */}
      <path d="M236 330 L440 306 L486 362 L262 384 Z" className="fill-gold/15 stroke-gold" strokeWidth="2.5" strokeDasharray="9 7" strokeLinejoin="round" />
      <path d="M338 318 L374 373" className="stroke-gold/80" strokeWidth="2" strokeDasharray="5 6" />

      {/* Casa tasada con su etiqueta */}
      <path d="M270 356 L294 336 L318 356 V376 H270 Z" className="fill-ink" />
      <path d="M264 358 L294 332 L324 358" className="fill-none stroke-gold" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="288" y="362" width="12" height="14" rx="2" className="fill-gold" />
      <path d="M309 338 L332 316" className="stroke-on-ink/70" strokeWidth="1.5" />
      <rect x="322" y="300" width="46" height="24" rx="12" className="fill-gold" />
      <path d="M334 312 L341 318 L355 306" className="fill-none stroke-ink" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

      <Stake x={236} y={330} delay="[animation-delay:300ms]" />
      <Stake x={440} y={306} delay="[animation-delay:550ms]" />
      <Stake x={486} y={362} delay="[animation-delay:800ms]" />
      <Stake x={262} y={384} delay="[animation-delay:1050ms]" />

      {/* Jalon con prisma en el vertice medido */}
      <path d="M440 306 V246" className="stroke-on-ink" strokeWidth="4" strokeLinecap="round" />
      <path d="M440 262 V274 M440 286 V298" className="stroke-danger" strokeWidth="4" />
      <circle cx="440" cy="240" r="10" className="fill-gold-soft stroke-gold-strong" strokeWidth="3" />

      {/* Haz de medicion */}
      <g className="hx-beam">
        <path d="M764 196 L450 238 L450 244 Z" className="fill-gold/20" />
        <path d="M764 196 L450 240" className="stroke-gold" strokeWidth="2" strokeDasharray="8 6" />
        <circle cx="440" cy="240" r="18" className="fill-none stroke-gold/60" strokeWidth="2" />
      </g>

      {/* Teodolito sobre tripode */}
      <g className="hx-settle">
        <path d="M780 252 L732 412 M780 252 L784 418 M780 252 L834 410" className="stroke-gold-strong" strokeWidth="9" strokeLinecap="round" />
        <path d="M748 340 L760 344 M778 340 L790 340 M806 340 L818 336" className="stroke-ink" strokeWidth="10" />
        <rect x="748" y="240" width="64" height="14" rx="5" className="fill-ink" />
        <path d="M762 170 V154 H798 V170" className="fill-none stroke-gold-strong" strokeWidth="6" strokeLinejoin="round" />
        <rect x="754" y="166" width="52" height="76" rx="9" className="fill-gold" />
        <circle cx="780" cy="194" r="16" className="fill-ink stroke-on-ink/80" strokeWidth="3" />
        <circle cx="780" cy="194" r="6" className="fill-gold-soft" />
        <rect x="762" y="216" width="36" height="18" rx="3" className="fill-ink" />
        <path d="M767 222 H785 M767 228 H779" className="stroke-gold/70" strokeWidth="2" strokeLinecap="round" />
      </g>
    </svg>
  );
}
