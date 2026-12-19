/**
 * Ilustracion propia de la pestana Staff: una casa de tejuelas con su corredor junto al agua, un plano aprobado con
 * sello que baja sobre ella y las redes de agua y alcantarillado bajo el terreno. Misma paleta y mismos movimientos
 * que `SurveyArt` (se asienta una vez al aparecer, menos de 5 s). Sin atributos `style` (CSP).
 */
export default function RegularizationArt({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 960 420" preserveAspectRatio="xMidYMax slice" role="img" className="size-full">
      <title>{label}</title>

      {/* Cerros lejanos */}
      <path d="M0 214 C90 190 164 202 250 192 C340 182 396 206 488 198 C580 190 650 176 742 184 C826 192 892 180 960 188 V236 H0 Z" className="fill-on-ink/10" />

      {/* Mar */}
      <path d="M0 226 H960 V290 H0 Z" className="fill-forest-deep" />
      <path d="M60 244 H128 M196 258 H244 M580 246 H662 M728 262 H786 M850 244 H910 M120 276 H170" className="stroke-gold/35" strokeWidth="2" strokeLinecap="round" />

      {/* Lomajes */}
      <path d="M0 292 C130 254 236 266 340 272 C462 280 540 250 660 254 C780 258 868 240 960 250 V420 H0 Z" className="fill-forest" />
      <path d="M0 336 C150 310 292 296 430 304 C572 312 704 290 826 296 C886 298 934 306 960 310 V420 H0 Z" className="fill-olive" />

      {/* Redes bajo el terreno: agua potable y alcantarillado */}
      <g className="fill-none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M110 390 H430 V352 M430 390 H820" className="stroke-gold/60" strokeWidth="5" strokeDasharray="2 10" />
        <path d="M150 408 H520 V356 M520 408 H860" className="stroke-on-ink/35" strokeWidth="5" strokeDasharray="2 10" />
      </g>
      <g className="hx-stake [animation-delay:350ms]">
        <path d="M110 390 V366" className="stroke-gold" strokeWidth="3" strokeLinecap="round" />
        <path d="M110 344 C104 354 100 360 100 366 a10 10 0 0 0 20 0 C120 360 116 354 110 344 Z" className="fill-gold stroke-ink" strokeWidth="2" />
      </g>
      <g className="hx-stake [animation-delay:650ms]">
        <path d="M860 408 V380" className="stroke-on-ink/70" strokeWidth="3" strokeLinecap="round" />
        <circle cx="860" cy="372" r="11" className="fill-ink stroke-on-ink/70" strokeWidth="3" />
        <path d="M854 372 H866 M860 366 V378" className="stroke-on-ink/70" strokeWidth="2" />
      </g>

      {/* Cerco */}
      <path d="M690 336 C750 332 806 328 862 328 M690 348 C750 344 806 340 862 340" className="fill-none stroke-on-ink/35" strokeWidth="1.5" />
      <path d="M694 354 V320 M750 350 V316 M806 346 V312 M860 344 V310" className="stroke-ink/70" strokeWidth="6" strokeLinecap="round" />

      {/* Casa, humo, plano y luna van mas bajos y chicos (anclados al suelo): en pantallas anchas el marco recorta la parte alta del dibujo. */}
      <g transform="translate(120 95) scale(0.75)">
        <circle cx="800" cy="150" r="40" className="fill-gold/15" />
        <circle cx="800" cy="150" r="19" className="fill-gold/50" />
        {/* Casa de tejuelas con corredor y chimenea */}
        <path d="M240 316 V276 H420 V316 Z" className="fill-ink" />
        <path d="M228 278 L330 220 L432 278" className="fill-ink stroke-gold" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M392 232 V204 H408 V244" className="fill-ink stroke-gold/70" strokeWidth="3" strokeLinejoin="round" />
        <path d="M258 290 H282 M258 300 H282 M258 310 H282 M290 290 H314 M290 300 H314 M290 310 H314" className="stroke-on-ink/12" strokeWidth="3" strokeLinecap="round" />
        <rect x="262" y="284" width="46" height="30" rx="3" className="fill-gold/30 stroke-gold" strokeWidth="2.5" />
        <path d="M285 284 V314 M262 299 H308" className="stroke-gold/70" strokeWidth="2" />
        <rect x="338" y="288" width="22" height="28" rx="3" className="fill-gold" />
        <path d="M372 316 V292 H448 V316" className="fill-none stroke-gold/80" strokeWidth="3" strokeLinejoin="round" />
        <path d="M374 296 V316 M410 296 V316 M446 296 V316" className="stroke-gold/80" strokeWidth="4" strokeLinecap="round" />
        <path d="M236 318 H460" className="stroke-on-ink/25" strokeWidth="3" strokeLinecap="round" />

        {/* Humo */}
        <path d="M400 196 C392 184 410 176 402 164 C396 154 410 148 406 138" className="fill-none stroke-on-ink/30" strokeWidth="4" strokeLinecap="round" />

        {/* Plano aprobado con sello */}
        <g className="hx-settle">
          <g className="fill-none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M556 132 H684 V256 H556 Z" className="fill-on-ink stroke-gold" strokeWidth="3" />
            <path d="M570 150 H620 M570 164 H660" className="stroke-ink/55" strokeWidth="4" />
            <path d="M572 214 V186 L598 170 L624 186 V214 Z M584 214 V198 H612 V214" className="stroke-ink/70" strokeWidth="3" />
            <path d="M636 200 H670 M636 212 H664 M636 224 H670" className="stroke-ink/30" strokeWidth="3" />
            <path d="M570 238 H670" className="stroke-gold-strong" strokeWidth="3" strokeDasharray="6 6" />
          </g>
          <circle cx="662" cy="248" r="26" className="fill-gold stroke-ink" strokeWidth="3" />
          <path d="M650 248 L659 257 L676 238" className="fill-none stroke-ink" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* Haz entre el plano y la casa */}
        <g className="hx-beam">
          <path d="M556 196 C500 214 450 232 408 250" className="fill-none stroke-gold" strokeWidth="2" strokeDasharray="8 6" />
        </g>
      </g>
    </svg>
  );
}
