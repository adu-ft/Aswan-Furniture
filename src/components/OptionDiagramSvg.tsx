import type { ReactNode } from 'react';

interface OptionDiagramSvgProps {
  optionId: string;
  groupId: string;
  label: string;
  selected?: boolean;
}

interface Palette {
  stroke: string;
  fill: string;
  accent: string;
  cushion: string;
  muted: string;
}

function getPalette(selected: boolean): Palette {
  if (selected) {
    return {
      stroke: '#244237',
      fill: '#DDE8E3',
      accent: '#9A7B4F',
      cushion: '#F4F8F6',
      muted: '#3B6354',
    };
  }
  return {
    stroke: '#3F4642',
    fill: '#EAE6DF',
    accent: '#9A7B4F',
    cushion: '#FAF9F7',
    muted: '#6C736F',
  };
}

/** Shared top-down linear sofa plan with customizable seat count. */
function LinearSofaTopDown({
  x,
  y,
  seats,
  seatWidth = 22,
  depth = 34,
  p,
}: {
  x: number;
  y: number;
  seats: number;
  seatWidth?: number;
  depth?: number;
  p: Palette;
}) {
  const armW = 7;
  const backH = 8;
  const innerW = seats * seatWidth;
  const totalW = innerW + armW * 2;
  const cushionH = depth - backH - 3;

  return (
    <g>
      {/* Backrest */}
      <rect
        x={x}
        y={y}
        width={totalW}
        height={backH}
        rx={2.5}
        fill={p.fill}
        stroke={p.stroke}
        strokeWidth="1.2"
      />
      {/* Left & Right Armrests */}
      <rect
        x={x}
        y={y + 2}
        width={armW}
        height={depth - 2}
        rx={2}
        fill={p.fill}
        stroke={p.stroke}
        strokeWidth="1.2"
      />
      <rect
        x={x + totalW - armW}
        y={y + 2}
        width={armW}
        height={depth - 2}
        rx={2}
        fill={p.fill}
        stroke={p.stroke}
        strokeWidth="1.2"
      />
      {/* Individual Seat Cushions */}
      {Array.from({ length: seats }).map((_, i) => (
        <rect
          key={i}
          x={x + armW + i * seatWidth + 1}
          y={y + backH + 1}
          width={seatWidth - 2}
          height={cushionH}
          rx={2}
          fill={p.cushion}
          stroke={p.stroke}
          strokeWidth="1"
        />
      ))}
    </g>
  );
}

/** Shared single accent armchair in top-down view (can face L/R/Front). */
function ArmchairTopDown({
  x,
  y,
  rotate = 0,
  p,
}: {
  x: number;
  y: number;
  rotate?: number;
  p: Palette;
}) {
  const cx = x + 14;
  const cy = y + 14;
  return (
    <g transform={`rotate(${rotate} ${cx} ${cy})`}>
      <rect
        x={x}
        y={y}
        width={28}
        height={7}
        rx={2}
        fill={p.fill}
        stroke={p.stroke}
        strokeWidth="1.15"
      />
      <rect
        x={x}
        y={y + 2}
        width={5.5}
        height={24}
        rx={1.8}
        fill={p.fill}
        stroke={p.stroke}
        strokeWidth="1.15"
      />
      <rect
        x={x + 22.5}
        y={y + 2}
        width={5.5}
        height={24}
        rx={1.8}
        fill={p.fill}
        stroke={p.stroke}
        strokeWidth="1.15"
      />
      <rect
        x={x + 6}
        y={y + 7.5}
        width={16}
        height={18}
        rx={2}
        fill={p.cushion}
        stroke={p.stroke}
        strokeWidth="1"
      />
    </g>
  );
}

/** Top-down L-Shape Chaise / Corner sectional. `chaiseSide` indicates Left vs Right extension when facing. */
function LShapeTopDown({
  chaiseSide,
  seatsAlongBack = 3,
  isCornerReturn = false,
  includeTable = false,
  includeTwoOttomans = false,
  includeSingleOttoman = false,
  p,
}: {
  chaiseSide: 'left' | 'right';
  seatsAlongBack?: number;
  isCornerReturn?: boolean;
  includeTable?: boolean;
  includeTwoOttomans?: boolean;
  includeSingleOttoman?: boolean;
  p: Palette;
}) {
  const seatW = seatsAlongBack >= 4 ? 19 : 22;
  const armW = 6.5;
  const backH = 7.5;
  const totalW = seatsAlongBack * seatW + armW * 2;
  const startX = Math.round((156 - totalW) / 2);
  const startY = 8;
  const returnW = 28;
  const shortDepth = 28;
  const longDepth = isCornerReturn ? 68 : 60;

  const chaiseX = chaiseSide === 'left' ? startX : startX + totalW - returnW;

  return (
    <g>
      {/* Top horizontal back */}
      <rect
        x={startX}
        y={startY}
        width={totalW}
        height={backH}
        rx={2}
        fill={p.fill}
        stroke={p.stroke}
        strokeWidth="1.15"
      />
      {/* Left arm / return back */}
      <rect
        x={startX}
        y={startY + 2}
        width={armW}
        height={(chaiseSide === 'left' ? longDepth : shortDepth) - 2}
        rx={2}
        fill={p.fill}
        stroke={p.stroke}
        strokeWidth="1.15"
      />
      {/* Right arm / return back */}
      <rect
        x={startX + totalW - armW}
        y={startY + 2}
        width={armW}
        height={(chaiseSide === 'right' ? longDepth : shortDepth) - 2}
        rx={2}
        fill={p.fill}
        stroke={p.stroke}
        strokeWidth="1.15"
      />

      {/* Main row seat cushions */}
      {Array.from({ length: seatsAlongBack }).map((_, i) => {
        const cx = startX + armW + i * seatW + 1;
        const isChaiseIndex =
          (chaiseSide === 'left' && i === 0) ||
          (chaiseSide === 'right' && i === seatsAlongBack - 1);
        const h = isChaiseIndex ? longDepth - backH - 3 : shortDepth - backH - 3;
        return (
          <g key={i}>
            <rect
              x={cx}
              y={startY + backH + 1}
              width={seatW - 2}
              height={h}
              rx={2}
              fill={isChaiseIndex ? p.fill : p.cushion}
              stroke={p.stroke}
              strokeWidth={isChaiseIndex ? '1.15' : '0.95'}
            />
            {isChaiseIndex && isCornerReturn && (
              <line
                x1={cx + 1}
                y1={startY + backH + Math.round(h / 2)}
                x2={cx + seatW - 3}
                y2={startY + backH + Math.round(h / 2)}
                stroke={p.stroke}
                strokeWidth="0.95"
              />
            )}
          </g>
        );
      })}

      {/* Highlight directional badge dot & facing line */}
      <circle
        cx={chaiseX + returnW / 2}
        cy={startY + longDepth - 10}
        r={2.4}
        fill={p.accent}
      />

      {/* Center Coffee Table when full set */}
      {includeTable && (
        <rect
          x={chaiseSide === 'left' ? startX + returnW + 10 : startX + 10}
          y={startY + shortDepth + 9}
          width={36}
          height={20}
          rx={2.5}
          fill={p.cushion}
          stroke={p.accent}
          strokeWidth="1.2"
        />
      )}

      {/* Two cubic ottomans */}
      {includeTwoOttomans && (
        <g>
          <rect
            x={chaiseSide === 'left' ? startX + totalW - 34 : startX + 8}
            y={startY + longDepth - 14}
            width={13}
            height={13}
            rx={2}
            fill={p.fill}
            stroke={p.stroke}
            strokeWidth="1"
          />
          <rect
            x={chaiseSide === 'left' ? startX + totalW - 18 : startX + 24}
            y={startY + longDepth - 14}
            width={13}
            height={13}
            rx={2}
            fill={p.fill}
            stroke={p.stroke}
            strokeWidth="1"
          />
        </g>
      )}

      {/* Single Ottoman island */}
      {includeSingleOttoman && (
        <rect
          x={chaiseSide === 'left' ? startX + totalW - 28 : startX + 10}
          y={startY + shortDepth + 12}
          width={18}
          height={18}
          rx={2.5}
          fill={p.fill}
          stroke={p.accent}
          strokeWidth="1.15"
        />
      )}
    </g>
  );
}

/** Top-down proportional bed diagram (`King`, `Queen`, `Single`) with dimension labels. */
function BedSizeTopDown({
  widthPx,
  pillows,
  dimLabel,
  p,
}: {
  widthPx: number;
  pillows: 1 | 2;
  dimLabel: string;
  p: Palette;
}) {
  const x = Math.round((156 - widthPx) / 2);
  const y = 7;
  const h = 58;

  return (
    <g>
      {/* Headboard bar */}
      <rect
        x={x - 2}
        y={y}
        width={widthPx + 4}
        height={6.5}
        rx={2}
        fill={p.stroke}
      />
      {/* Bed platform & mattress */}
      <rect
        x={x}
        y={y + 6.5}
        width={widthPx}
        height={h - 6.5}
        rx={3}
        fill={p.cushion}
        stroke={p.stroke}
        strokeWidth="1.25"
      />
      {/* Pillows */}
      {pillows === 2 ? (
        <>
          <rect
            x={x + 5}
            y={y + 10}
            width={widthPx / 2 - 7.5}
            height={12}
            rx={2.5}
            fill={p.fill}
            stroke={p.stroke}
            strokeWidth="0.95"
          />
          <rect
            x={x + widthPx / 2 + 2.5}
            y={y + 10}
            width={widthPx / 2 - 7.5}
            height={12}
            rx={2.5}
            fill={p.fill}
            stroke={p.stroke}
            strokeWidth="0.95"
          />
        </>
      ) : (
        <rect
          x={x + 6}
          y={y + 10}
          width={widthPx - 12}
          height={12}
          rx={2.5}
          fill={p.fill}
          stroke={p.stroke}
          strokeWidth="0.95"
        />
      )}
      {/* Folded duvet line */}
      <line
        x1={x + 1}
        y1={y + 28}
        x2={x + widthPx - 1}
        y2={y + 28}
        stroke={p.stroke}
        strokeWidth="0.9"
        strokeDasharray="2.5 2"
      />
      <rect
        x={x + 1}
        y={y + 28}
        width={widthPx - 2}
        height={h - 29}
        rx={2}
        fill={p.fill}
        opacity="0.6"
      />
      {/* Width dimension arrow */}
      <line x1={x} y1={y + h + 8} x2={x + widthPx} y2={y + h + 8} stroke={p.accent} strokeWidth="1.1" />
      <line x1={x} y1={y + h + 5} x2={x} y2={y + h + 11} stroke={p.accent} strokeWidth="1.1" />
      <line x1={x + widthPx} y1={y + h + 5} x2={x + widthPx} y2={y + h + 11} stroke={p.accent} strokeWidth="1.1" />
      <text
        x={78}
        y={y + h + 18}
        textAnchor="middle"
        fontSize="8.5"
        fontWeight="600"
        fill={p.muted}
      >
        {dimLabel}
      </text>
    </g>
  );
}

/** Side profile diagram for Bed Storage variants. */
function BedStorageSideProfile({
  kind,
  p,
}: {
  kind: 'platform' | 'box' | 'hydraulic';
  p: Palette;
}) {
  return (
    <g>
      {/* Vertical headboard */}
      <rect x={22} y={14} width={9} height={54} rx={2} fill={p.stroke} />
      {kind === 'platform' && (
        <>
          <rect x={31} y={40} width={100} height={11} rx={2} fill={p.cushion} stroke={p.stroke} strokeWidth="1.15" />
          <rect x={31} y={51} width={102} height={8} rx={1.5} fill={p.fill} stroke={p.stroke} strokeWidth="1.15" />
          <line x1={38} y1={59} x2={36} y2={73} stroke={p.stroke} strokeWidth="3.2" strokeLinecap="round" />
          <line x1={124} y1={59} x2={126} y2={73} stroke={p.stroke} strokeWidth="3.2" strokeLinecap="round" />
          <line x1={48} y1={68} x2={114} y2={68} stroke={p.accent} strokeWidth="1.1" strokeDasharray="3 2.5" />
          <text x={81} y={79} textAnchor="middle" fontSize="8" fontWeight="600" fill={p.muted}>
            OPEN BASE
          </text>
        </>
      )}
      {kind === 'box' && (
        <>
          <rect x={31} y={38} width={100} height={11} rx={2} fill={p.cushion} stroke={p.stroke} strokeWidth="1.15" />
          {/* Two drawer bays */}
          <rect x={31} y={49} width={102} height={24} rx={1.5} fill={p.fill} stroke={p.stroke} strokeWidth="1.15" />
          <line x1={82} y1={49} x2={82} y2={73} stroke={p.stroke} strokeWidth="1" />
          <line x1={50} y1={61} x2={64} y2={61} stroke={p.accent} strokeWidth="2" strokeLinecap="round" />
          <line x1={100} y1={61} x2={114} y2={61} stroke={p.accent} strokeWidth="2" strokeLinecap="round" />
          <text x={81} y={82} textAnchor="middle" fontSize="8" fontWeight="600" fill={p.muted}>
            BOX COMPARTMENTS
          </text>
        </>
      )}
      {kind === 'hydraulic' && (
        <>
          {/* Storage tub */}
          <rect x={31} y={50} width={102} height={22} rx={1.5} fill={p.fill} stroke={p.stroke} strokeWidth="1.15" />
          <line x1={82} y1={50} x2={82} y2={72} stroke={p.stroke} strokeWidth="0.9" opacity="0.6" />
          {/* Twin angled hydraulic struts */}
          <line x1={52} y1={52} x2={68} y2={35} stroke={p.accent} strokeWidth="2.4" strokeLinecap="round" />
          <line x1={96} y1={52} x2={108} y2={42} stroke={p.accent} strokeWidth="2.4" strokeLinecap="round" />
          {/* Lifted angled mattress deck */}
          <g transform="rotate(-17 34 48)">
            <rect x={34} y={41} width={96} height={6} rx={1.5} fill={p.stroke} />
            <rect x={35} y={31} width={94} height={10} rx={2} fill={p.cushion} stroke={p.stroke} strokeWidth="1.1" />
          </g>
          {/* Lift arrow */}
          <path d="M126 30 L126 18 M122 22 L126 17 L130 22" stroke={p.accent} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <text x={81} y={82} textAnchor="middle" fontSize="8" fontWeight="600" fill={p.muted}>
            HYDRAULIC LIFT
          </text>
        </>
      )}
    </g>
  );
}

function renderDiagramContent(
  optionId: string,
  groupId: string,
  label: string,
  p: Palette
): ReactNode {
  const id = optionId.toLowerCase();
  const text = `${id} ${label.toLowerCase()}`;

  // 1. Bed Sizes
  if (text.includes('king') || text.includes('72')) {
    return <BedSizeTopDown widthPx={74} pillows={2} dimLabel='72" × 78" King' p={p} />;
  }
  if (text.includes('queen') || text.includes('60')) {
    return <BedSizeTopDown widthPx={60} pillows={2} dimLabel='60" × 78" Queen' p={p} />;
  }
  if (text.includes('single') || text.includes('36')) {
    return <BedSizeTopDown widthPx={40} pillows={1} dimLabel='36" × 78" Single' p={p} />;
  }

  // 2. Bed Storage Types
  if (groupId === 'storage' || text.includes('storage') || text.includes('platform')) {
    if (text.includes('hydraulic')) {
      return <BedStorageSideProfile kind="hydraulic" p={p} />;
    }
    if (text.includes('box')) {
      return <BedStorageSideProfile kind="box" p={p} />;
    }
    return <BedStorageSideProfile kind="platform" p={p} />;
  }

  // 3. Corner Sofa + Table + Ottomans / Return Corner / Chaise Alignments
  if (text.includes('full-corner-table-ottomans') || text.includes('2 ottomans')) {
    return (
      <LShapeTopDown
        chaiseSide="left"
        seatsAlongBack={3}
        isCornerReturn
        includeTable
        includeTwoOttomans
        p={p}
      />
    );
  }
  if (text.includes('corner-plus-ottoman')) {
    return (
      <LShapeTopDown
        chaiseSide="right"
        seatsAlongBack={3}
        isCornerReturn
        includeSingleOttoman
        p={p}
      />
    );
  }
  if (text.includes('corner-sofa-only')) {
    return <LShapeTopDown chaiseSide="left" seatsAlongBack={3} isCornerReturn p={p} />;
  }
  if (text.includes('left-return')) {
    return <LShapeTopDown chaiseSide="left" seatsAlongBack={3} isCornerReturn p={p} />;
  }
  if (text.includes('right-return')) {
    return <LShapeTopDown chaiseSide="right" seatsAlongBack={3} isCornerReturn p={p} />;
  }
  if (text.includes('left-chaise-6s') || text.includes('6-seater l-shape')) {
    return <LShapeTopDown chaiseSide="left" seatsAlongBack={4} p={p} />;
  }
  if (text.includes('left')) {
    return <LShapeTopDown chaiseSide="left" seatsAlongBack={3} p={p} />;
  }
  if (text.includes('right')) {
    return <LShapeTopDown chaiseSide="right" seatsAlongBack={3} p={p} />;
  }

  // 4. Multi-Piece Lounge Sets (3+1+1, 3+2, 3+1, Pair of Armchairs)
  if (text.includes('3-1-1-with-table') || (text.includes('3+1+1') && text.includes('table'))) {
    return (
      <g>
        <LinearSofaTopDown x={38} y={6} seats={3} seatWidth={22} depth={26} p={p} />
        <ArmchairTopDown x={16} y={44} rotate={90} p={p} />
        <rect
          x={58}
          y={48}
          width={40}
          height={22}
          rx={3}
          fill={p.cushion}
          stroke={p.accent}
          strokeWidth="1.2"
        />
        <ArmchairTopDown x={112} y={44} rotate={-90} p={p} />
      </g>
    );
  }
  if (text.includes('3-1-1') || text.includes('3+1+1')) {
    return (
      <g>
        <LinearSofaTopDown x={38} y={8} seats={3} seatWidth={22} depth={26} p={p} />
        <ArmchairTopDown x={24} y={46} rotate={35} p={p} />
        <ArmchairTopDown x={104} y={46} rotate={-35} p={p} />
      </g>
    );
  }
  if (text.includes('3-plus-2') || text.includes('3 + 2')) {
    return (
      <g>
        <LinearSofaTopDown x={38} y={8} seats={3} seatWidth={22} depth={26} p={p} />
        <g transform="rotate(90 100 58)">
          <LinearSofaTopDown x={80} y={44} seats={2} seatWidth={20} depth={24} p={p} />
        </g>
        <rect x={44} y={46} width={34} height={24} rx={2.5} fill={p.cushion} stroke={p.accent} strokeWidth="1" opacity="0.7" />
      </g>
    );
  }
  if (text.includes('3-plus-1') || text.includes('3 + 1')) {
    return (
      <g>
        <LinearSofaTopDown x={22} y={12} seats={3} seatWidth={22} depth={28} p={p} />
        <ArmchairTopDown x={104} y={44} rotate={-35} p={p} />
      </g>
    );
  }
  if (text.includes('pair') || text.includes('armchairs')) {
    return (
      <g>
        <ArmchairTopDown x={40} y={24} p={p} />
        <ArmchairTopDown x={88} y={24} p={p} />
      </g>
    );
  }
  if (id === '1-seater' || (text.includes('1-seater') && !text.includes('3'))) {
    return (
      <g>
        <ArmchairTopDown x={64} y={20} p={p} />
        <text x={78} y={66} textAnchor="middle" fontSize="8.5" fontWeight="600" fill={p.muted}>
          1-Seat Lounge
        </text>
      </g>
    );
  }

  // 5. Individual Linear Sofa Widths (4-Seater, 3-Seater, 2-Seater)
  if (text.includes('4-seater') || text.includes('104"')) {
    return (
      <g>
        <LinearSofaTopDown x={28} y={18} seats={4} seatWidth={21} depth={34} p={p} />
        <text x={78} y={69} textAnchor="middle" fontSize="8.5" fontWeight="600" fill={p.muted}>
          4-Seat Width (104&quot;)
        </text>
      </g>
    );
  }
  if (text.includes('2-seater') || text.includes('loveseat') || text.includes('62"') || text.includes('66"')) {
    return (
      <g>
        <LinearSofaTopDown x={46} y={18} seats={2} seatWidth={24} depth={34} p={p} />
        <text x={78} y={69} textAnchor="middle" fontSize="8.5" fontWeight="600" fill={p.muted}>
          2-Seat Compact
        </text>
      </g>
    );
  }

  // Default 3-seater top-down linear layout
  return (
    <g>
      <LinearSofaTopDown x={38} y={18} seats={3} seatWidth={22} depth={34} p={p} />
      <text x={78} y={69} textAnchor="middle" fontSize="8.5" fontWeight="600" fill={p.muted}>
        3-Seat Linear
      </text>
    </g>
  );
}

export function OptionDiagramSvg({
  optionId,
  groupId,
  label,
  selected = false,
}: OptionDiagramSvgProps) {
  const palette = getPalette(selected);
  return (
    <svg
      viewBox="0 0 156 88"
      className="w-full h-full"
      role="img"
      aria-label={`${label} layout diagram`}
    >
      {renderDiagramContent(optionId, groupId, label, palette)}
    </svg>
  );
}
