import { ResilientImage } from './ResilientImage';

interface OptionVisualProps {
  image?: string;
  visualKey?: string;
  alt: string;
  badgeText?: string;
}

function WoodGrainsDefs() {
  return (
    <defs>
      <linearGradient id="teakGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#B88755" />
        <stop offset="55%" stopColor="#8E623D" />
        <stop offset="100%" stopColor="#6D482A" />
      </linearGradient>
      <linearGradient id="walnutGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#755340" />
        <stop offset="55%" stopColor="#5E4232" />
        <stop offset="100%" stopColor="#422C20" />
      </linearGradient>
      <linearGradient id="linenGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#F5F1E8" />
        <stop offset="100%" stopColor="#E4DDD0" />
      </linearGradient>
      <linearGradient id="brassGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#E4CB96" />
        <stop offset="50%" stopColor="#C19E5F" />
        <stop offset="100%" stopColor="#9A7B4F" />
      </linearGradient>
      <linearGradient id="marbleGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FAFAFA" />
        <stop offset="50%" stopColor="#F0EFEA" />
        <stop offset="100%" stopColor="#E5E3DC" />
      </linearGradient>
      <pattern id="caneWeave" width="10" height="10" patternUnits="userSpaceOnUse">
        <rect width="10" height="10" fill="#E3CCA8" />
        <path d="M0 5H10M5 0V10" stroke="#B69362" strokeWidth="1.2" />
        <path d="M0 0L10 10M10 0L0 10" stroke="#C9A875" strokeWidth="0.7" opacity="0.7" />
      </pattern>
    </defs>
  );
}

function renderSchematicSvg(visualKey: string) {
  switch (visualKey) {
    // =========================================================================
    // BEDS: BASE & STORAGE CONFIGURATIONS
    // =========================================================================
    case 'bed-platform':
      return (
        <svg viewBox="0 0 240 140" className="w-full h-full" aria-hidden="true">
          <WoodGrainsDefs />
          {/* Headboard */}
          <rect x="34" y="24" width="14" height="72" rx="2" fill="url(#teakGrad)" />
          <rect x="46" y="28" width="96" height="44" rx="2" fill="url(#teakGrad)" opacity="0.9" />
          {/* Mattress & Linen */}
          <path d="M48 64 L182 72 L198 62 L64 54 Z" fill="url(#linenGrad)" stroke="#D4CCC0" />
          <path d="M48 64 L48 76 L182 84 L182 72 Z" fill="#EAE3D6" />
          {/* Slatted Open Timber Platform */}
          <path d="M42 78 L188 86 L188 94 L42 86 Z" fill="url(#teakGrad)" />
          <path d="M188 86 L204 75 L204 83 L188 94 Z" fill="#6D482A" />
          {/* Clear Airy Under-Bed Legs */}
          <path d="M50 87 L48 112 M176 94 L176 119 M198 83 L198 106" stroke="#6D482A" strokeWidth="5" strokeLinecap="round" />
          <path d="M62 108 H162" stroke="#244237" strokeWidth="1.2" strokeDasharray="3 3" />
          <text x="112" y="122" textAnchor="middle" fontSize="9" fill="#244237" fontWeight="600">
            OPEN CLEARANCE
          </text>
        </svg>
      );

    case 'bed-hydraulic':
      return (
        <svg viewBox="0 0 240 140" className="w-full h-full" aria-hidden="true">
          <WoodGrainsDefs />
          {/* Headboard */}
          <rect x="34" y="24" width="12" height="84" rx="2" fill="url(#walnutGrad)" />
          {/* Deep Storage Box Base */}
          <polygon points="46,80 186,88 186,114 46,106" fill="url(#teakGrad)" />
          <polygon points="186,88 206,74 206,100 186,114" fill="#6D482A" />
          {/* Interior Storage Compartments */}
          <polygon points="52,80 182,87 198,75 72,68" fill="#4E3527" />
          <line x1="120" y1="71" x2="120" y2="85" stroke="#B88755" strokeWidth="2" />
          {/* Hydraulic Gas Struts */}
          <line x1="88" y1="80" x2="108" y2="56" stroke="#244237" strokeWidth="3" strokeLinecap="round" />
          <line x1="150" y1="82" x2="168" y2="62" stroke="#244237" strokeWidth="3" strokeLinecap="round" />
          {/* Lifted Slatted Deck + Mattress */}
          <g transform="rotate(-19 52 74)">
            <rect x="52" y="64" width="138" height="10" rx="2" fill="url(#teakGrad)" />
            <rect x="56" y="48" width="132" height="16" rx="3" fill="url(#linenGrad)" stroke="#CFC6B8" />
          </g>
          {/* Lift Arrow */}
          <path d="M196 58 V36 M196 36 L191 41 M196 36 L201 41" stroke="#244237" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'bed-drawers':
      return (
        <svg viewBox="0 0 240 140" className="w-full h-full" aria-hidden="true">
          <WoodGrainsDefs />
          {/* Headboard */}
          <rect x="34" y="22" width="14" height="86" rx="2" fill="url(#teakGrad)" />
          {/* Solid Platform Frame */}
          <polygon points="48,76 190,84 190,114 48,106" fill="url(#teakGrad)" />
          <polygon points="190,84 208,72 208,102 190,114" fill="#6D482A" />
          {/* Mattress */}
          <polygon points="48,60 190,68 206,56 66,48" fill="url(#linenGrad)" stroke="#D4CCC0" />
          <polygon points="48,60 48,76 190,84 190,68" fill="#EAE3D6" />
          {/* Pulled-Out Drawer 1 */}
          <polygon points="56,88 112,91 102,108 46,105" fill="#F2ECE1" stroke="#8E623D" strokeWidth="1.4" />
          <polygon points="46,105 102,108 102,122 46,119" fill="url(#teakGrad)" />
          <line x1="68" y1="113" x2="80" y2="114" stroke="#E4CB96" strokeWidth="2.4" strokeLinecap="round" />
          {/* Pulled-Out Drawer 2 */}
          <polygon points="122,92 178,95 168,112 112,109" fill="#F2ECE1" stroke="#8E623D" strokeWidth="1.4" />
          <polygon points="112,109 168,112 168,126 112,123" fill="url(#teakGrad)" />
          <line x1="134" y1="117" x2="146" y2="118" stroke="#E4CB96" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );

    // =========================================================================
    // BED SIZES (Top-down footprint scale)
    // =========================================================================
    case 'size-single':
    case 'size-queen':
    case 'size-king':
    case 'size-cal-king': {
      const cfg =
        visualKey === 'size-single'
          ? { w: 46, h: 86, pillows: 1, label: '36" × 75"' }
          : visualKey === 'size-queen'
            ? { w: 72, h: 90, pillows: 2, label: '60" × 78"' }
            : visualKey === 'size-king'
              ? { w: 88, h: 90, pillows: 2, label: '72" × 78"' }
              : { w: 88, h: 98, pillows: 2, label: '72" × 84"' };
      const x = 120 - cfg.w / 2;
      const y = 20;
      return (
        <svg viewBox="0 0 240 140" className="w-full h-full" aria-hidden="true">
          <WoodGrainsDefs />
          {/* Wood Outer Frame */}
          <rect x={x - 5} y={y - 5} width={cfg.w + 10} height={cfg.h + 10} rx="4" fill="url(#teakGrad)" />
          {/* Mattress */}
          <rect x={x} y={y} width={cfg.w} height={cfg.h} rx="2" fill="url(#linenGrad)" stroke="#CFC6B8" />
          {/* Duvet Fold */}
          <rect x={x} y={y + 30} width={cfg.w} height={cfg.h - 30} rx="2" fill="#E3DDD0" />
          <line x1={x} y1={y + 30} x2={x + cfg.w} y2={y + 30} stroke="#C7BEB0" strokeWidth="1.2" />
          {/* Pillows */}
          {cfg.pillows === 1 ? (
            <rect x={x + 8} y={y + 7} width={cfg.w - 16} height="16" rx="3" fill="#FFFFFF" stroke="#CFC6B8" />
          ) : (
            <>
              <rect x={x + 6} y={y + 7} width={cfg.w / 2 - 9} height="16" rx="3" fill="#FFFFFF" stroke="#CFC6B8" />
              <rect x={x + cfg.w / 2 + 3} y={y + 7} width={cfg.w / 2 - 9} height="16" rx="3" fill="#FFFFFF" stroke="#CFC6B8" />
            </>
          )}
          {/* Dimension Guide Line */}
          <line x1={x - 5} y1={y + cfg.h + 14} x2={x + cfg.w + 5} y2={y + cfg.h + 14} stroke="#244237" strokeWidth="1.3" />
          <text x="120" y={y + cfg.h + 25} textAnchor="middle" fontSize="9.5" fill="#244237" fontWeight="700">
            {cfg.label}
          </text>
        </svg>
      );
    }

    // =========================================================================
    // BED DETAILING (Headboard Height & Corner Profile)
    // =========================================================================
    case 'bed-headboard-42':
    case 'bed-headboard-50': {
      const tall = visualKey === 'bed-headboard-50';
      const hbY = tall ? 22 : 42;
      return (
        <svg viewBox="0 0 240 140" className="w-full h-full" aria-hidden="true">
          <WoodGrainsDefs />
          {/* Side Profile Bed */}
          <rect x="46" y={hbY} width="12" height={114 - hbY} rx="2" fill="url(#teakGrad)" />
          <rect x="58" y="88" width="126" height="14" rx="2" fill="url(#teakGrad)" />
          <rect x="58" y="68" width="122" height="20" rx="3" fill="url(#linenGrad)" stroke="#CFC6B8" />
          <rect x="64" y="54" width="26" height="14" rx="4" fill="#FFFFFF" stroke="#CFC6B8" />
          <line x1="68" y1="102" x2="68" y2="116" stroke="#6D482A" strokeWidth="5" strokeLinecap="round" />
          <line x1="174" y1="102" x2="174" y2="116" stroke="#6D482A" strokeWidth="5" strokeLinecap="round" />
          {/* Height Callout */}
          <line x1="30" y1={hbY} x2="30" y2="114" stroke="#244237" strokeWidth="1.5" />
          <line x1="26" y1={hbY} x2="34" y2={hbY} stroke="#244237" strokeWidth="1.5" />
          <line x1="26" y1="114" x2="34" y2="114" stroke="#244237" strokeWidth="1.5" />
          <text x="196" y={hbY + 14} fontSize="10" fill="#244237" fontWeight="700">
            {tall ? '50" TALL' : '42" STD'}
          </text>
        </svg>
      );
    }

    case 'bed-rounded-corner':
      return (
        <svg viewBox="0 0 240 140" className="w-full h-full" aria-hidden="true">
          <WoodGrainsDefs />
          <path d="M52 96 L52 54 Q52 40 66 40 L176 40 L176 96 Z" fill="url(#teakGrad)" />
          <path d="M68 96 L68 56 L176 56" fill="url(#linenGrad)" stroke="#CFC6B8" />
          {/* Radius Arc Highlight */}
          <path d="M46 60 Q46 34 72 34" fill="none" stroke="#244237" strokeWidth="2.2" strokeDasharray="3 3" />
          <text x="120" y="118" textAnchor="middle" fontSize="9.5" fill="#244237" fontWeight="700">
            SMOOTH BULLNOSE RADIUS
          </text>
        </svg>
      );

    // =========================================================================
    // DINING CAPACITIES & EDGE PROFILES
    // =========================================================================
    case 'dining-4':
    case 'dining-6':
    case 'dining-8': {
      const seatsPerSide = visualKey === 'dining-4' ? 2 : visualKey === 'dining-6' ? 3 : 3;
      const hasEnds = visualKey === 'dining-8';
      const tw = visualKey === 'dining-4' ? 84 : 118;
      const x = 120 - tw / 2;
      const chairXs =
        seatsPerSide === 2 ? [x + 14, x + tw - 30] : [x + 10, x + tw / 2 - 8, x + tw - 26];
      return (
        <svg viewBox="0 0 240 140" className="w-full h-full" aria-hidden="true">
          <WoodGrainsDefs />
          {/* Top & Bottom Chairs */}
          {chairXs.map((cx, i) => (
            <g key={i}>
              <rect x={cx} y="24" width="16" height="12" rx="3" fill="#EAE3D6" stroke="#8E623D" strokeWidth="1.4" />
              <rect x={cx} y="100" width="16" height="12" rx="3" fill="#EAE3D6" stroke="#8E623D" strokeWidth="1.4" />
            </g>
          ))}
          {hasEnds && (
            <>
              <rect x={x - 18} y="60" width="12" height="16" rx="3" fill="#EAE3D6" stroke="#8E623D" strokeWidth="1.4" />
              <rect x={x + tw + 6} y="60" width="12" height="16" rx="3" fill="#EAE3D6" stroke="#8E623D" strokeWidth="1.4" />
            </>
          )}
          {/* Solid Timber Table */}
          <rect x={x} y="42" width={tw} height="52" rx="4" fill="url(#teakGrad)" />
          <text x="120" y="71" textAnchor="middle" fontSize="10" fill="#FAF9F7" fontWeight="700">
            {visualKey === 'dining-4' ? '4 SEATS' : visualKey === 'dining-6' ? '6 SEATS' : '8 SEATS'}
          </text>
        </svg>
      );
    }

    case 'edge-chamfer':
      return (
        <svg viewBox="0 0 240 140" className="w-full h-full" aria-hidden="true">
          <WoodGrainsDefs />
          {/* 45-degree Reverse Chamfer Slab Cross-section */}
          <polygon points="44,44 196,44 196,58 172,78 68,78 44,58" fill="url(#teakGrad)" />
          <line x1="44" y1="44" x2="196" y2="44" stroke="#D4AA7D" strokeWidth="2" />
          <path d="M174 82 L198 62" stroke="#244237" strokeWidth="2" strokeDasharray="3 2" />
          <text x="120" y="108" textAnchor="middle" fontSize="9.5" fill="#244237" fontWeight="700">
            45° REVERSE BEVEL PROFILE
          </text>
        </svg>
      );

    case 'edge-bullnose':
      return (
        <svg viewBox="0 0 240 140" className="w-full h-full" aria-hidden="true">
          <WoodGrainsDefs />
          <rect x="44" y="44" width="152" height="32" rx="16" fill="url(#teakGrad)" />
          <path d="M188 40 A20 20 0 0 1 188 80" fill="none" stroke="#244237" strokeWidth="2" strokeDasharray="3 2" />
          <text x="120" y="108" textAnchor="middle" fontSize="9.5" fill="#244237" fontWeight="700">
            ROUNDED BULLNOSE EDGE
          </text>
        </svg>
      );

    case 'edge-matte-seal':
      return (
        <svg viewBox="0 0 240 140" className="w-full h-full" aria-hidden="true">
          <WoodGrainsDefs />
          <rect x="44" y="64" width="152" height="24" rx="3" fill="url(#teakGrad)" />
          {/* Protective Shield Layer */}
          <rect x="44" y="58" width="152" height="6" rx="2" fill="#244237" opacity="0.25" />
          {/* Beaded Water Droplets */}
          <path d="M90 36 C95 44 98 48 90 54 C82 48 85 44 90 36 Z" fill="#244237" opacity="0.75" />
          <path d="M124 30 C130 40 133 46 124 54 C115 46 118 40 124 30 Z" fill="#244237" opacity="0.85" />
          <path d="M156 40 C160 46 162 50 156 54 C150 50 152 46 156 40 Z" fill="#244237" opacity="0.7" />
          <text x="120" y="112" textAnchor="middle" fontSize="9.5" fill="#244237" fontWeight="700">
            SPILL-GUARD MATTE SEALANT
          </text>
        </svg>
      );

    // =========================================================================
    // STORAGE: LAYOUTS, WIDTHS & HARDWARE
    // =========================================================================
    case 'storage-doors-drawers':
      return (
        <svg viewBox="0 0 240 140" className="w-full h-full" aria-hidden="true">
          <WoodGrainsDefs />
          <rect x="34" y="34" width="172" height="62" rx="3" fill="url(#walnutGrad)" />
          {/* Left Cane Door */}
          <rect x="40" y="40" width="46" height="50" rx="2" fill="url(#caneWeave)" stroke="#5E4232" />
          {/* Right Cane Door */}
          <rect x="154" y="40" width="46" height="50" rx="2" fill="url(#caneWeave)" stroke="#5E4232" />
          {/* 3 Center Drawers */}
          <rect x="92" y="40" width="56" height="15" rx="1.5" fill="url(#teakGrad)" />
          <rect x="92" y="57.5" width="56" height="15" rx="1.5" fill="url(#teakGrad)" />
          <rect x="92" y="75" width="56" height="15" rx="1.5" fill="url(#teakGrad)" />
          <line x1="113" y1="47.5" x2="127" y2="47.5" stroke="#E4CB96" strokeWidth="2" strokeLinecap="round" />
          <line x1="113" y1="65" x2="127" y2="65" stroke="#E4CB96" strokeWidth="2" strokeLinecap="round" />
          <line x1="113" y1="82.5" x2="127" y2="82.5" stroke="#E4CB96" strokeWidth="2" strokeLinecap="round" />
          {/* Legs */}
          <line x1="46" y1="96" x2="42" y2="114" stroke="#5E4232" strokeWidth="5" strokeLinecap="round" />
          <line x1="194" y1="96" x2="198" y2="114" stroke="#5E4232" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );

    case 'storage-sliding':
      return (
        <svg viewBox="0 0 240 140" className="w-full h-full" aria-hidden="true">
          <WoodGrainsDefs />
          <rect x="64" y="18" width="112" height="98" rx="3" fill="url(#teakGrad)" />
          <rect x="69" y="23" width="49" height="88" rx="1.5" fill="#9E6E44" stroke="#5E4232" />
          <rect x="122" y="23" width="49" height="88" rx="1.5" fill="#845733" stroke="#5E4232" />
          {/* Sliding Arrows */}
          <path d="M84 66 H104 M104 66 L99 61 M104 66 L99 71" stroke="#FAF9F7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M156 66 H136 M136 66 L141 61 M136 66 L141 71" stroke="#FAF9F7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <text x="120" y="130" textAnchor="middle" fontSize="9" fill="#244237" fontWeight="700">
            GLIDE TRACK DOORS
          </text>
        </svg>
      );

    case 'span-42':
    case 'span-48':
    case 'span-54':
    case 'span-68':
    case 'span-84': {
      const map: Record<string, { w: number; h: number; label: string }> = {
        'span-42': { w: 72, h: 74, label: '42" WIDTH' },
        'span-48': { w: 84, h: 74, label: '48" WIDTH' },
        'span-54': { w: 102, h: 48, label: '54" SPAN' },
        'span-68': { w: 132, h: 48, label: '68" SPAN' },
        'span-84': { w: 162, h: 48, label: '84" WALL SPAN' },
      };
      const c = map[visualKey];
      const x = 120 - c.w / 2;
      const y = 92 - c.h;
      return (
        <svg viewBox="0 0 240 140" className="w-full h-full" aria-hidden="true">
          <WoodGrainsDefs />
          <rect x={x} y={y} width={c.w} height={c.h} rx="3" fill="url(#teakGrad)" />
          <line x1={x + 10} y1="92" x2={x + 8} y2="104" stroke="#6D482A" strokeWidth="4" strokeLinecap="round" />
          <line x1={x + c.w - 10} y1="92" x2={x + c.w - 8} y2="104" stroke="#6D482A" strokeWidth="4" strokeLinecap="round" />
          <line x1={x} y1="114" x2={x + c.w} y2="114" stroke="#244237" strokeWidth="1.5" />
          <text x="120" y="128" textAnchor="middle" fontSize="9.5" fill="#244237" fontWeight="700">
            {c.label}
          </text>
        </svg>
      );
    }

    case 'hw-brass':
    case 'hw-black':
    case 'hw-wood':
      return (
        <svg viewBox="0 0 240 140" className="w-full h-full" aria-hidden="true">
          <WoodGrainsDefs />
          <rect x="34" y="24" width="172" height="92" rx="8" fill={visualKey === 'hw-black' ? 'url(#walnutGrad)' : 'url(#teakGrad)'} />
          <line x1="120" y1="24" x2="120" y2="116" stroke="#3E291D" strokeWidth="2" />
          {visualKey === 'hw-wood' ? (
            <>
              <rect x="96" y="48" width="14" height="44" rx="4" fill="#4E3527" />
              <rect x="130" y="48" width="14" height="44" rx="4" fill="#4E3527" />
            </>
          ) : (
            <>
              <rect
                x="104"
                y="42"
                width="7"
                height="56"
                rx="3.5"
                fill={visualKey === 'hw-brass' ? 'url(#brassGrad)' : '#232625'}
              />
              <rect
                x="129"
                y="42"
                width="7"
                height="56"
                rx="3.5"
                fill={visualKey === 'hw-brass' ? 'url(#brassGrad)' : '#232625'}
              />
            </>
          )}
        </svg>
      );

    // =========================================================================
    // CENTER TABLES: DIAMETERS & MATERIALS
    // =========================================================================
    case 'table-32':
    case 'table-38':
    case 'table-46': {
      const r = visualKey === 'table-32' ? 24 : visualKey === 'table-38' ? 32 : 40;
      const label = visualKey === 'table-32' ? '32" COMPACT' : visualKey === 'table-38' ? '38" STANDARD' : '46" LOUNGE';
      return (
        <svg viewBox="0 0 240 140" className="w-full h-full" aria-hidden="true">
          <WoodGrainsDefs />
          {/* Subtle Sofa Reference Outline Behind */}
          <rect x="44" y="16" width="152" height="22" rx="4" fill="#EAE5DC" stroke="#CFC6B8" />
          <circle cx="120" cy="78" r={r} fill="url(#teakGrad)" />
          <circle cx="120" cy="78" r={r - 6} fill="none" stroke="#D4AA7D" strokeWidth="1" opacity="0.6" />
          <line x1={120 - r} y1="126" x2={120 + r} y2="126" stroke="#244237" strokeWidth="1.5" />
          <text x="120" y="136" textAnchor="middle" fontSize="9.5" fill="#244237" fontWeight="700">
            {label}
          </text>
        </svg>
      );
    }

    case 'top-wood':
      return (
        <svg viewBox="0 0 240 140" className="w-full h-full" aria-hidden="true">
          <WoodGrainsDefs />
          <rect x="34" y="24" width="172" height="92" rx="10" fill="url(#teakGrad)" />
          <path d="M34 48 Q120 42 206 50 M34 74 Q120 80 206 72 M34 98 Q120 92 206 100" stroke="#6D482A" strokeWidth="1.4" fill="none" opacity="0.55" />
        </svg>
      );

    case 'top-travertine':
      return (
        <svg viewBox="0 0 240 140" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="travGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#EBE2D3" />
              <stop offset="50%" stopColor="#DDD0BC" />
              <stop offset="100%" stopColor="#CEC0A9" />
            </linearGradient>
          </defs>
          <rect x="34" y="24" width="172" height="92" rx="10" fill="url(#travGrad)" stroke="#C5B69E" />
          <path d="M44 46 H160 M80 68 H194 M52 92 H178" stroke="#BBA98F" strokeWidth="1.8" strokeDasharray="12 6 4 8" opacity="0.6" />
        </svg>
      );

    case 'top-marble':
      return (
        <svg viewBox="0 0 240 140" className="w-full h-full" aria-hidden="true">
          <WoodGrainsDefs />
          <rect x="34" y="24" width="172" height="92" rx="10" fill="url(#marbleGrad)" stroke="#D8D5CD" />
          <path d="M46 98 Q94 74 134 52 T196 34 M68 110 Q124 88 188 70" stroke="#9EA4A8" strokeWidth="1.6" fill="none" opacity="0.55" />
        </svg>
      );

    // =========================================================================
    // LOUNGE CHAIRS: PAIR, WIDTHS & DETAILS
    // =========================================================================
    case 'chair-pair':
      return (
        <svg viewBox="0 0 240 140" className="w-full h-full" aria-hidden="true">
          <WoodGrainsDefs />
          {[56, 134].map((cx, i) => (
            <g key={i}>
              <rect x={cx} y="34" width="48" height="44" rx="6" fill="url(#linenGrad)" stroke="#8E623D" strokeWidth="3" />
              <rect x={cx + 6} y="42" width="36" height="28" rx="3" fill="#FFFFFF" stroke="#CFC6B8" />
              <line x1={cx + 6} y1="78" x2={cx + 4} y2="96" stroke="#6D482A" strokeWidth="4" strokeLinecap="round" />
              <line x1={cx + 42} y1="78" x2={cx + 44} y2="96" stroke="#6D482A" strokeWidth="4" strokeLinecap="round" />
            </g>
          ))}
          <text x="120" y="118" textAnchor="middle" fontSize="9.5" fill="#244237" fontWeight="700">
            MATCHED TIMBER PAIR (×2)
          </text>
        </svg>
      );

    case 'chair-28':
    case 'chair-31': {
      const w = visualKey === 'chair-28' ? 58 : 76;
      const x = 120 - w / 2;
      return (
        <svg viewBox="0 0 240 140" className="w-full h-full" aria-hidden="true">
          <WoodGrainsDefs />
          <rect x={x} y="30" width={w} height="62" rx="6" fill="url(#linenGrad)" stroke="#8E623D" strokeWidth="4" />
          <rect x={x + 8} y="34" width={w - 16} height="14" rx="3" fill="#EAE3D6" />
          <line x1={x} y1="108" x2={x + w} y2="108" stroke="#244237" strokeWidth="1.5" />
          <text x="120" y="123" textAnchor="middle" fontSize="9.5" fill="#244237" fontWeight="700">
            {visualKey === 'chair-28' ? '28" COMPACT NOOK' : '31" DEEP LOUNGE'}
          </text>
        </svg>
      );
    }

    case 'chair-lumbar':
      return (
        <svg viewBox="0 0 240 140" className="w-full h-full" aria-hidden="true">
          <WoodGrainsDefs />
          <rect x="64" y="28" width="112" height="72" rx="8" fill="url(#linenGrad)" stroke="#8E623D" strokeWidth="3" />
          <rect x="78" y="62" width="84" height="28" rx="10" fill="#244237" />
          <text x="120" y="118" textAnchor="middle" fontSize="9.5" fill="#244237" fontWeight="700">
            INCLUDED LUMBAR BOLSTER
          </text>
        </svg>
      );

    case 'chair-cane-panel':
      return (
        <svg viewBox="0 0 240 140" className="w-full h-full" aria-hidden="true">
          <WoodGrainsDefs />
          <rect x="44" y="24" width="152" height="92" rx="8" fill="url(#caneWeave)" stroke="#8E623D" strokeWidth="6" />
        </svg>
      );

    case 'chair-swivel':
      return (
        <svg viewBox="0 0 240 140" className="w-full h-full" aria-hidden="true">
          <WoodGrainsDefs />
          <ellipse cx="120" cy="56" rx="46" ry="22" fill="url(#teakGrad)" />
          <rect x="112" y="72" width="16" height="16" fill="#2C302E" />
          <ellipse cx="120" cy="94" rx="40" ry="12" fill="none" stroke="#244237" strokeWidth="2.2" strokeDasharray="6 4" />
          <path d="M154 90 L162 94 L154 98" fill="none" stroke="#244237" strokeWidth="2" strokeLinecap="round" />
          <text x="120" y="122" textAnchor="middle" fontSize="9.5" fill="#244237" fontWeight="700">
            360° CONCEALED SWIVEL
          </text>
        </svg>
      );

    default:
      return null;
  }
}

export function OptionVisual({ image, visualKey, alt, badgeText }: OptionVisualProps) {
  if (image) {
    const isLifestyleScene =
      image.endsWith('.jpg') ||
      image.includes('/assets/images/') ||
      image.includes('/images/');
    return (
      <div className="relative h-24 sm:h-auto sm:aspect-[16/10] w-full rounded-xl bg-white overflow-hidden flex items-center justify-center mb-2 sm:mb-3">
        <ResilientImage
          src={image}
          alt={alt}
          className={`w-full h-full ${
            isLifestyleScene ? 'object-cover object-center' : 'object-contain'
          } transition-transform duration-300 group-hover:scale-[1.03]`}
        />
        {badgeText && (
          <span className="absolute bottom-1.5 left-1.5 sm:bottom-2 sm:left-2 px-2 sm:px-2.5 py-0.5 rounded-full bg-white/92 backdrop-blur-xs border border-[#E6E2DA] text-[9.5px] sm:text-[10.5px] font-semibold text-[#244237] shadow-2xs">
            {badgeText}
          </span>
        )}
      </div>
    );
  }

  if (visualKey) {
    return (
      <div className="relative h-24 sm:h-auto sm:aspect-[16/10] w-full rounded-xl bg-[#FAF9F7] border border-[#EFECE6] overflow-hidden flex items-center justify-center p-1.5 sm:p-2 mb-2 sm:mb-3">
        {renderSchematicSvg(visualKey)}
      </div>
    );
  }

  return null;
}
