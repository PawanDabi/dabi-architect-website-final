/**
 * "SHEET 01" — preloader drafting sheet.
 * Plan: the ORIGINAL 2BHK courtyard bungalow (16.8 × 10.8 m, 1 m = 40 px)
 * — the older plan, restored per client request — with proper drafting
 * conventions: poché walls (230/115), true quarter-arc door swings,
 * parallel-line windows, glazed court walls, sliding door, stair with break
 * line + UP arrow, furniture symbols, two-level dimension chains, grid
 * bubbles 1-3 / A-C, room labels with areas, north arrow, scale bar,
 * title block, paper grain.
 * Reveal: the T-square beam "prints" the drawing via clip-rect
 * (orchestrated in Preloader.jsx) — line-work is never fragmented.
 */
export default function PreloaderPlan() {
  const BONE = '#ECE8E1'
  const BRASS = '#B08D57'
  const MONO = "'JetBrains Mono', ui-monospace, monospace"

  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <pattern id="pl-grid-s" width="25" height="25" patternUnits="userSpaceOnUse">
          <path d="M25 0H0V25" fill="none" stroke={BONE} strokeOpacity="0.08" strokeWidth="1" />
        </pattern>
        <pattern id="pl-grid-l" width="125" height="125" patternUnits="userSpaceOnUse" patternTransform="translate(12.5,12.5)">
          <path d="M125 0H0V125" fill="none" stroke={BONE} strokeOpacity="0.14" strokeWidth="1" />
        </pattern>
        <filter id="pl-noise" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0.93  0 0 0 0 0.91  0 0 0 0 0.88  0 0 0 0.05 0"
          />
        </filter>
        <clipPath id="pl-reveal">
          <rect id="pl-reveal-rect" x="0" y="0" width="1600" height="0" />
        </clipPath>
      </defs>

      {/* ---------- cutting-mat grid + paper grain ---------- */}
      <g className="pl-fade" data-g="grid" data-o="0.9">
        <rect width="1600" height="900" fill="url(#pl-grid-s)" />
        <rect width="1600" height="900" fill="url(#pl-grid-l)" />
        <rect width="1600" height="900" fill={BONE} opacity="0.012" />
        <rect width="1600" height="900" filter="url(#pl-noise)" opacity="0.7" />
      </g>

      {/* ---------- everything the beam "prints" ---------- */}
      <g clipPath="url(#pl-reveal)">
        {/* sheet border */}
        <path
          d="M24 24H1576V876H24Z"
          fill="none"
          stroke={BONE}
          strokeOpacity="0.35"
          strokeWidth="1.25"
        />
        <path d="M1560 40V860" fill="none" stroke={BONE} strokeOpacity="0.3" strokeWidth="1" />

        {/* margin grid refs */}
        <g fill={BONE} fillOpacity="0.3" fontFamily={MONO} fontSize="8" textAnchor="middle">
          <text x="121" y="36">1</text>
          <text x="315" y="36">2</text>
          <text x="509" y="36">3</text>
          <text x="703" y="36">4</text>
          <text x="897" y="36">5</text>
          <text x="1091" y="36">6</text>
          <text x="1285" y="36">7</text>
          <text x="1479" y="36">8</text>
          <text x="34" y="112">A</text>
          <text x="34" y="282">B</text>
          <text x="34" y="453">C</text>
          <text x="34" y="623">D</text>
          <text x="34" y="793">E</text>
        </g>
        <path
          d="M218 24V32M412 24V32M606 24V32M800 24V32M994 24V32M1188 24V32M1382 24V32M24 194H32M24 365H32M24 535H32M24 705H32"
          stroke={BONE}
          strokeOpacity="0.25"
          strokeWidth="1"
        />

        {/* faint construction diagonals */}
        <path d="M180 800L700 260" fill="none" stroke={BONE} strokeOpacity="0.12" strokeWidth="1" />
        <path d="M1600 130L1180 550" fill="none" stroke={BONE} strokeOpacity="0.12" strokeWidth="1" />

        {/* ghost tracing-paper copy */}
        <g className="pl-fade" data-g="ghost" data-o="0.07">
          <g className="pl-ghost" transform="translate(65 22) rotate(1.2 380 210)">
            <use href="#pl-walls" />
          </g>
        </g>

        {/* ============ THE PLAN — 2BHK courtyard bungalow ============ */}
        <g id="pl-walls" transform="translate(430 200)">
          {/* exterior walls, 230 poché */}
          <g fill="none" stroke={BONE} strokeOpacity="0.75" strokeWidth="9" strokeLinejoin="round">
            <path d="M4.5 4.5H60" />
            <path d="M156 4.5H300" />
            <path d="M420 4.5H490" />
            <path d="M570 4.5H667.5" />
            <path d="M4.5 4.5V60" />
            <path d="M4.5 144V210" />
            <path d="M4.5 280V427.5" />
            <path d="M4.5 427.5H80" />
            <path d="M120 427.5H160" />
            <path d="M250 427.5H300" />
            <path d="M396 427.5H667.5" />
            <path d="M667.5 4.5V60" />
            <path d="M667.5 140V300" />
            <path d="M667.5 380V427.5" />
          </g>

          {/* window symbols — parallel lines */}
          <g fill="none" stroke={BONE} strokeOpacity="0.55" strokeWidth="1">
            <path d="M60 0H156M60 9H156M60 4.5H156" />
            <path d="M300 0H420M300 9H420M300 4.5H420" />
            <path d="M490 0H570M490 9H570M490 4.5H570" />
            <path d="M0 60H9M0 144H9M0 102H9" />
            <path d="M0 210H9M0 280H9M0 245H9" />
            <path d="M160 423H250M160 432H250M160 427.5H250" />
            <path d="M300 423H396M300 432H396M300 427.5H396" />
            <path d="M658 60H667.5M658 140H667.5M658 100H667.5" />
            <path d="M658 300H667.5M658 380H667.5M658 340H667.5" />
          </g>

          {/* interior walls, 115 */}
          <g fill="none" stroke={BONE} strokeOpacity="0.68" strokeWidth="6" strokeLinejoin="round">
            <path d="M264 195.5V264" />
            <path d="M264 360V429.5" />
            <path d="M456 195.5V220" />
            <path d="M456 256V429.5" />
            <path d="M579 96H600" />
            <path d="M628 96H664.5" />
            <path d="M459 360H480" />
            <path d="M508 360H590" />
            <path d="M618 360H664.5" />
            <path d="M552 363V424.5" />
            <path d="M267 192H300" />
            <path d="M396 192H453" />
          </g>

          {/* court glazed walls */}
          <g fill="none" stroke={BONE} strokeOpacity="0.5" strokeWidth="1">
            <path d="M261 7.5V187.5M267 7.5V187.5M264 7.5V187.5" />
            <path d="M261 52.5H267M261 97.5H267M261 142.5H267" />
            <path d="M453 7.5V187.5M459 7.5V187.5M456 7.5V187.5" />
            <path d="M453 52.5H459M453 97.5H459M453 142.5H459" />
          </g>

          {/* sliding door dining ↔ court */}
          <g fill="none" stroke={BONE} strokeOpacity="0.6" strokeWidth="1.2">
            <path d="M300 188H348V192H300" />
            <path d="M348 192H396V196H348" />
          </g>

          {/* furniture & fittings */}
          <g fill="none" stroke={BONE} strokeOpacity="0.5" strokeWidth="1">
            {/* bed 01 + side tables + wardrobe */}
            <path d="M60 16H132V96H60ZM96 20V38M60 38H132M60 52H132" />
            <path d="M36 16H60V40H36ZM132 16H156V40H132Z" />
            <path d="M9 150H33V286H9ZM21 150V286M9 196H33M9 242H33" />
            {/* bed 02 + side tables + wardrobe */}
            <path d="M500 16H572V96H500ZM536 20V38M500 38H572M500 52H572" />
            <path d="M476 16H500V40H476ZM572 16H596V40H572Z" />
            <path d="M640 110H664V180H640ZM652 110V180M640 145H664" />
            {/* bath: shower + wc + basin */}
            <path d="M620 8H660V48H620ZM620 8L660 48M660 8L620 48" />
            <path d="M576 48H586V72H576Z" />
            <path d="M595 47C601 47 604 53 604 60C604 67 600 73 595 73C590 73 586 67 586 60C586 53 589 47 595 47Z" />
            <path d="M601 16A7 7 0 1 0 615 16A7 7 0 1 0 601 16" />
            {/* living: sofa + coffee table + rug + tv console */}
            <path d="M166 395H260V419H166ZM197 395V419M228 395V419" />
            <path d="M166 330H190V395H166ZM166 362H190" />
            <path d="M205 340H250V372H205Z" />
            <path d="M160 325H264V385H160Z" strokeDasharray="4 3" />
            <path d="M150 200H230V212H150ZM150 214.5H230" />
            {/* dining: table + 6 chairs + sideboard */}
            <path d="M300 268H420V352H300Z" />
            <path d="M308 246H336V266H308ZM344 246H372V266H344ZM380 246H408V266H380Z" />
            <path d="M308 354H336V374H308ZM344 354H372V374H344ZM380 354H408V374H380Z" />
            <path d="M300 400H396V415H300Z" />
            {/* kitchen: L counter + hob + sink + fridge */}
            <path d="M459 195H664V211H459ZM648 195V290" />
            <path d="M595 199A4 4 0 1 0 603 199A4 4 0 1 0 595 199M607 199A4 4 0 1 0 615 199A4 4 0 1 0 607 199" />
            <path d="M500 197H524V209H500ZM526 197H550V209H526Z" />
            <path d="M636 318H664V348H636Z" />
            {/* wc + store fittings */}
            <path d="M480 416H500V424H480Z" />
            <path d="M490 391C495 391 498 396 498 402C498 408 494 413 490 413C486 413 482 408 482 402C482 396 485 391 490 391Z" />
            <path d="M525 375A7 7 0 1 0 539 375A7 7 0 1 0 525 375" />
            <path d="M640 368H664V424H640ZM640 386H664M640 404H664" />
            {/* court: tree + planter + stepping stones */}
            <path d="M388 96A28 28 0 1 0 332 96A28 28 0 1 0 388 96M379 96A19 19 0 1 0 341 96A19 19 0 1 0 379 96" />
            <path d="M270 8H330V30H270Z" strokeDasharray="4 3" />
            <path d="M281 15A4 4 0 1 0 289 15A4 4 0 1 0 281 15M296 15A4 4 0 1 0 304 15A4 4 0 1 0 296 15M311 15A4 4 0 1 0 319 15A4 4 0 1 0 311 15" />
            <path d="M330 144H342V156H330ZM359 129H371V141H359ZM394 114H406V126H394Z" strokeDasharray="3 3" />
            {/* stair: treads + break line */}
            <path d="M12 288V423M108 288V423" />
            <path d="M12 288H108M12 299H108M12 310H108M12 321H108M12 332H108M12 343H108M12 354H108M12 365H108M12 376H108M12 387H108M12 398H108M12 409H108M12 420H108" />
            <path d="M6 352L114 364" />
          </g>

          {/* stair direction arrow (brass) */}
          <path
            d="M60 414V322M55 330L60 322L65 330"
            fill="none"
            stroke={BRASS}
            strokeOpacity="0.9"
            strokeWidth="1.2"
          />
        </g>

        {/* door swings — quarter arcs (brass) */}
        <g fill="none" stroke={BRASS} strokeOpacity="0.9" strokeWidth="1.3" transform="translate(430 200)">
          <path d="M80 423V383" />
          <path d="M80 383A40 40 0 0 1 120 423" />
          <path d="M188 192V156" />
          <path d="M188 156A36 36 0 0 1 224 192" />
          <path d="M459 176H495" />
          <path d="M495 176A36 36 0 0 0 459 140" />
          <path d="M459 220H495" />
          <path d="M495 220A36 36 0 0 1 459 256" />
          <path d="M600 93V65" />
          <path d="M600 65A28 28 0 0 1 628 93" />
          <path d="M480 363V391" />
          <path d="M480 391A28 28 0 0 0 508 363" />
          <path d="M618 363V391" />
          <path d="M618 391A28 28 0 0 1 590 363" />
        </g>

        {/* dimension chains — segments then overall */}
        <g transform="translate(430 200)">
          <g fill="none" stroke={BONE} strokeOpacity="0.5" strokeWidth="0.75">
            <path d="M0 436V478M264 436V478M456 436V478M672 436V478" />
            <path d="M0 470H672" />
            <path d="M0 478V506M672 478V506" />
            <path d="M0 498H672" />
            <path d="M676 0H718M676 192H718M676 432H718" />
            <path d="M708 0V432" />
            <path d="M718 0H744M718 432H744" />
            <path d="M736 0V432" />
          </g>
          <g fill="none" stroke={BRASS} strokeOpacity="0.9" strokeWidth="1.2">
            <path d="M-6 476L6 464M258 476L270 464M450 476L462 464M666 476L678 464" />
            <path d="M-6 504L6 492M666 504L678 492" />
            <path d="M702 -6L714 6M702 186L714 198M702 426L714 438" />
            <path d="M730 -6L742 6M730 426L742 438" />
          </g>
        </g>
      </g>

      {/* ---------- annotations (fade in after the sweep) ---------- */}
      <g className="pl-fade" data-g="annot" data-o="0.66">
        <g transform="translate(430 200)">
          <g fill={BRASS} fillOpacity="0.85" fontFamily={MONO} fontSize="9.5" textAnchor="middle" letterSpacing="1">
            <text x="132" y="462">6 600</text>
            <text x="360" y="462">4 800</text>
            <text x="564" y="462">5 400</text>
            <text x="336" y="690" fontSize="10.5">16 800</text>
            <text x="702" y="296" transform="rotate(-90 702 296)">4 800</text>
            <text x="702" y="512" transform="rotate(-90 702 512)">6 000</text>
            <text x="730" y="416" fontSize="10.5" transform="rotate(-90 730 416)">10 800</text>
          </g>

          {/* grid bubbles */}
          <g fill="none" stroke={BONE} strokeOpacity="0.42" strokeWidth="1">
            <circle cx="0" cy="-26" r="12" />
            <circle cx="264" cy="-26" r="12" />
            <circle cx="672" cy="-26" r="12" />
            <circle cx="-26" cy="0" r="12" />
            <circle cx="-26" cy="192" r="12" />
            <circle cx="-26" cy="432" r="12" />
          </g>
          <g fill={BRASS} fillOpacity="0.85" fontFamily={MONO} fontSize="10" textAnchor="middle">
            <text x="0" y="-22">1</text>
            <text x="264" y="-22">2</text>
            <text x="672" y="-22">3</text>
            <text x="-26" y="4">A</text>
            <text x="-26" y="196">B</text>
            <text x="-26" y="436">C</text>
          </g>

          {/* room labels + areas */}
          <g fill={BONE} fillOpacity="0.55" fontFamily={MONO} fontSize="11" letterSpacing="2.5" textAnchor="middle">
            <text x="132" y="120">BED 01</text>
            <text x="536" y="150">BED 02</text>
            <text x="150" y="250">LIVING</text>
            <text x="360" y="398">DINING</text>
            <text x="560" y="332">KITCHEN</text>
            <text x="360" y="72">COURT</text>
          </g>
          <g fill={BONE} fillOpacity="0.36" fontFamily={MONO} fontSize="8.5" letterSpacing="1.5" textAnchor="middle">
            <text x="132" y="136">29.4 M²</text>
            <text x="536" y="166">24.7 M²</text>
            <text x="150" y="266">37.8 M²</text>
            <text x="360" y="414">27.1 M²</text>
            <text x="560" y="348">21.6 M²</text>
          </g>
          <g fill={BONE} fillOpacity="0.4" fontFamily={MONO} fontSize="8" letterSpacing="1.5" textAnchor="middle">
            <text x="624" y="66">BATH</text>
            <text x="490" y="398">WC</text>
            <text x="606" y="398">STORE</text>
            <text x="60" y="358">STAIR</text>
            <text x="74" y="404">UP</text>
          </g>
        </g>

        {/* north arrow */}
        <circle cx="1450" cy="150" r="26" fill="none" stroke={BONE} strokeOpacity="0.42" strokeWidth="1" />
        <path
          d="M1450 126L1450 174M1441 141L1450 126L1459 141"
          fill="none"
          stroke={BRASS}
          strokeOpacity="0.9"
          strokeWidth="1.2"
        />
        <text x="1450" y="112" textAnchor="middle" fill={BRASS} fillOpacity="0.9" fontFamily={MONO} fontSize="11">
          N
        </text>
      </g>

      {/* ---------- graphic scale bar ---------- */}
      <g className="pl-fade" data-g="scalebar" data-o="0.6">
        <path
          d="M60 820H104V828H60ZM148 820H192V828H148ZM236 820H280V828H236Z"
          fill={BONE}
          fillOpacity="0.3"
        />
        <path
          d="M60 820H280V828H60ZM104 820V828M148 820V828M192 820V828M236 820V828"
          fill="none"
          stroke={BONE}
          strokeOpacity="0.5"
          strokeWidth="1"
        />
        <g fill={BONE} fillOpacity="0.5" fontFamily={MONO} fontSize="9" textAnchor="middle">
          <text x="60" y="812">0</text>
          <text x="148" y="812">2</text>
          <text x="236" y="812">4</text>
          <text x="292" y="812">m</text>
        </g>
      </g>

      {/* ---------- title block ---------- */}
      <g className="pl-fade" data-g="tblock" data-o="0.72">
        <path
          d="M1150 812H1560V876H1150Z"
          fill="none"
          stroke={BONE}
          strokeOpacity="0.35"
          strokeWidth="1"
        />
        <path d="M1370 812V876" stroke={BONE} strokeOpacity="0.3" strokeWidth="1" />
        <text x="1166" y="838" fill={BONE} fillOpacity="0.58" fontFamily={MONO} fontSize="12" letterSpacing="3">
          DABI ARCHITECTS
        </text>
        <text x="1166" y="858" fill={BONE} fillOpacity="0.42" fontFamily={MONO} fontSize="9" letterSpacing="1.5">
          COURTYARD VILLA
        </text>
        <text x="1386" y="838" fill={BRASS} fillOpacity="0.85" fontFamily={MONO} fontSize="9" letterSpacing="1.5">
          SCALE 1 : 100
        </text>
        <text x="1386" y="858" fill={BONE} fillOpacity="0.42" fontFamily={MONO} fontSize="9" letterSpacing="1.5">
          SHEET 01 — 2026
        </text>
      </g>
    </svg>
  )
}
