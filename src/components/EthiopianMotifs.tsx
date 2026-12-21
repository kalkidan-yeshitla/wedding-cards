// #region Geometric Ethiopian Cultural Motifs (all adapt via currentColor)

interface MotifProps {
  className?: string;
}

/**
 * Horizontal woven Tilet border inspired by traditional Habesha kemis bands.
 * Uses CSS repeating SVG pattern so it stays razor-sharp at any viewport width.
 */
export function TiletBorder({
  className = '',
  accentClass = 'text-current',
}: {
  className?: string;
  accentClass?: string;
}) {
  return (
    <div
      className={`w-full overflow-hidden flex items-center justify-center ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 600 28"
        preserveAspectRatio="xMidYMid slice"
        className={`w-full h-7 ${accentClass}`}
        fill="none"
      >
        {/* Outer fine woven lines */}
        <line x1="0" y1="3" x2="600" y2="3" stroke="currentColor" strokeWidth="1" opacity="0.55" />
        <line x1="0" y1="25" x2="600" y2="25" stroke="currentColor" strokeWidth="1" opacity="0.55" />
        {/* Repeating diamond-chevron Tilet weave */}
        {Array.from({ length: 15 }).map((_, idx) => {
          const x = idx * 40;
          return (
            <g key={x} transform={`translate(${x}, 0)`}>
              <polygon
                points="20,6 32,14 20,22 8,14"
                stroke="currentColor"
                strokeWidth="1.2"
                fill="currentColor"
                fillOpacity="0.14"
              />
              <polygon
                points="20,10 25,14 20,18 15,14"
                fill="currentColor"
                opacity="0.82"
              />
              <line x1="0" y1="14" x2="8" y2="14" stroke="currentColor" strokeWidth="1" opacity="0.6" />
              <line x1="32" y1="14" x2="40" y2="14" stroke="currentColor" strokeWidth="1" opacity="0.6" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/**
 * Vertical woven Tilet ribbon for split-screen architectural framing.
 */
export function TiletVerticalRibbon({ className = '' }: MotifProps) {
  return (
    <svg
      viewBox="0 0 28 360"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <line x1="3" y1="0" x2="3" y2="360" stroke="currentColor" strokeWidth="1" opacity="0.5" />
      <line x1="25" y1="0" x2="25" y2="360" stroke="currentColor" strokeWidth="1" opacity="0.5" />
      {Array.from({ length: 9 }).map((_, idx) => {
        const y = idx * 40;
        return (
          <g key={y} transform={`translate(0, ${y})`}>
            <polygon
              points="14,8 22,20 14,32 6,20"
              stroke="currentColor"
              strokeWidth="1.2"
              fill="currentColor"
              fillOpacity="0.14"
            />
            <polygon
              points="14,14 18,20 14,26 10,20"
              fill="currentColor"
              opacity="0.8"
            />
            <circle cx="14" cy="4" r="1.4" fill="currentColor" opacity="0.6" />
          </g>
        );
      })}
    </svg>
  );
}

/**
 * Minimal architectural rosette medallion inspired by Lalibela cross symmetry.
 */
export function LalibelaCrossMedallion({ className = '' }: MotifProps) {
  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="48" cy="48" r="42" stroke="currentColor" strokeWidth="1" opacity="0.35" />
      <circle cx="48" cy="48" r="35" stroke="currentColor" strokeWidth="1.2" opacity="0.6" />
      {[0, 90, 180, 270].map((angle) => (
        <g key={angle} transform={`rotate(${angle} 48 48)`}>
          <path
            d="M48 15 L56 26 L52 29 L52 40 L44 40 L44 29 L40 26 Z"
            stroke="currentColor"
            strokeWidth="1.3"
            fill="currentColor"
            fillOpacity="0.18"
          />
          <circle cx="48" cy="21" r="1.8" fill="currentColor" />
        </g>
      ))}
      <rect
        x="40"
        y="40"
        width="16"
        height="16"
        transform="rotate(45 48 48)"
        stroke="currentColor"
        strokeWidth="1.4"
        fill="currentColor"
        fillOpacity="0.22"
      />
      <circle cx="48" cy="48" r="4" fill="currentColor" />
    </svg>
  );
}

/**
 * Geometric Adey Abeba (Ethiopian Meskel daisy) emblem.
 */
export function AdeyAbebaBloom({ className = '' }: MotifProps) {
  const petalAngles = [0, 36, 72, 108, 144, 180, 216, 252, 288, 324];
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {petalAngles.map((deg) => (
        <ellipse
          key={deg}
          cx="60"
          cy="28"
          rx="8.5"
          ry="20"
          transform={`rotate(${deg} 60 60)`}
          stroke="currentColor"
          strokeWidth="1.4"
          fill="currentColor"
          fillOpacity="0.18"
        />
      ))}
      <circle cx="60" cy="60" r="14" stroke="currentColor" strokeWidth="1.4" fill="currentColor" fillOpacity="0.32" />
      <circle cx="60" cy="60" r="6" fill="currentColor" />
    </svg>
  );
}

/**
 * Concentric geometric ring inspired by handwoven Ethiopian Sefied baskets.
 */
export function SefiedWovenRing({ className = '' }: MotifProps) {
  const spokes = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];
  return (
    <svg
      viewBox="0 0 160 160"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="80" cy="80" r="74" stroke="currentColor" strokeWidth="1" opacity="0.3" />
      <circle cx="80" cy="80" r="62" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 6" opacity="0.6" />
      <circle cx="80" cy="80" r="46" stroke="currentColor" strokeWidth="1" opacity="0.45" />
      {spokes.map((angle) => (
        <g key={angle} transform={`rotate(${angle} 80 80)`}>
          <polygon
            points="80,14 86,28 80,42 74,28"
            stroke="currentColor"
            strokeWidth="1"
            fill="currentColor"
            fillOpacity="0.15"
          />
        </g>
      ))}
      <circle cx="80" cy="80" r="24" stroke="currentColor" strokeWidth="1.2" fill="currentColor" fillOpacity="0.08" />
    </svg>
  );
}

/**
 * Minimalist fine-line Jebena (Ethiopian ceremonial coffee pot) silhouette.
 */
export function JebenaIcon({ className = '' }: MotifProps) {
  return (
    <svg
      viewBox="0 0 80 100"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Lid finial */}
      <path d="M35 12 C35 7, 45 7, 45 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M31 15 H49" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      {/* Slender neck */}
      <path
        d="M34 16 C34 26, 33 36, 30 46"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M46 16 C46 26, 47 36, 50 46"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Iconic handle */}
      <path
        d="M47 26 C64 26, 68 48, 56 58"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Classic pouring spout */}
      <path
        d="M27 52 C17 44, 15 32, 18 24"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Clay round base */}
      <circle cx="40" cy="66" r="20" stroke="currentColor" strokeWidth="1.6" fill="currentColor" fillOpacity="0.1" />
      {/* Woven ring collar */}
      <path d="M30 48 H50" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M24 66 H56" stroke="currentColor" strokeWidth="0.9" strokeDasharray="3 3" opacity="0.55" />
      {/* Base ring stand */}
      <path d="M29 88 C33 93, 47 93, 51 88" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Minimal architectural silhouette inspired by the carved Axum stele motifs.
 */
export function AxumSteleMotif({ className = '' }: MotifProps) {
  return (
    <svg viewBox="0 0 64 120" fill="none" className={className} aria-hidden="true">
      <path
        d="M22 114 L24 18 C24 10, 40 10, 40 18 L42 114 Z"
        stroke="currentColor"
        strokeWidth="1.3"
        fill="currentColor"
        fillOpacity="0.08"
      />
      {[28, 42, 56, 70, 84, 98].map((y) => (
        <g key={y}>
          <rect
            x="27"
            y={y}
            width="10"
            height="8"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.7"
          />
          <line x1="23" y1={y + 11} x2="41" y2={y + 11} stroke="currentColor" strokeWidth="0.9" opacity="0.45" />
        </g>
      ))}
      <circle cx="32" cy="18" r="2.2" fill="currentColor" opacity="0.8" />
    </svg>
  );
}

/**
 * Delicate horizontal harmonic string divider inspired by Begena & Krar cadence lines.
 */
export function ZemaCadenceLines({ className = '' }: MotifProps) {
  return (
    <svg viewBox="0 0 280 28" fill="none" className={className} aria-hidden="true">
      {[8, 14, 20].map((y, idx) => (
        <path
          key={y}
          d={`M6 ${y} Q 70 ${y + (idx - 1) * 5}, 140 ${y} T 274 ${y}`}
          stroke="currentColor"
          strokeWidth={idx === 1 ? '1.2' : '0.8'}
          opacity={idx === 1 ? '0.8' : '0.45'}
        />
      ))}
      <circle cx="140" cy="14" r="3" fill="currentColor" />
    </svg>
  );
}
// #endregion

// #region Deterministic Decorative QR Preview (Zero Math.random / Zero Regex)
function getFinderPixel(r: number, c: number, size: number): boolean | null {
  const inTopLeft = r < 5 && c < 5;
  const inTopRight = r < 5 && c >= size - 5;
  const inBottomLeft = r >= size - 5 && c < 5;
  if (!inTopLeft && !inTopRight && !inBottomLeft) {
    return null;
  }
  const localR = r >= size - 5 ? r - (size - 5) : r;
  const localC = c >= size - 5 ? c - (size - 5) : c;
  const isBorder = localR === 0 || localR === 4 || localC === 0 || localC === 4;
  return isBorder || (localR === 2 && localC === 2);
}

function buildQrMatrix(seed: string, size = 15): boolean[][] {
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619) >>> 0;
  }

  const grid: boolean[][] = [];
  for (let r = 0; r < size; r++) {
    const row: boolean[] = [];
    for (let c = 0; c < size; c++) {
      const finder = getFinderPixel(r, c, size);
      if (finder !== null) {
        row.push(finder);
      } else {
        const bit = ((hash + r * 31 + c * 17 + r * c * 7) >>> ((r + c) % 8)) & 1;
        row.push(bit === 1);
      }
    }
    grid.push(row);
  }
  return grid;
}

/**
 * Generates a crisp branded decorative QR preview card without external services or randomness.
 */
export function DecorativeQrCard({
  seed,
  label,
  sublabel,
  className = '',
}: {
  seed: string;
  label: string;
  sublabel: string;
  className?: string;
}) {
  const size = 15;
  const matrix = buildQrMatrix(seed, size);

  return (
    <div
      className={`inline-flex flex-col items-center rounded-2xl border border-current/20 p-5 ${className}`}
    >
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="w-32 h-32 text-current rounded-lg bg-current/5 p-2"
        role="img"
        aria-label={label}
      >
        {matrix.map((row, r) =>
          row.map((filled, c) =>
            filled ? (
              <rect
                key={`${r}-${c}`}
                x={c + 0.08}
                y={r + 0.08}
                width={0.84}
                height={0.84}
                rx={0.14}
                fill="currentColor"
              />
            ) : null
          )
        )}
      </svg>
      <p className="mt-3 font-sans text-[11px] font-semibold tracking-[0.16em] uppercase">
        {label}
      </p>
      <p className="mt-0.5 font-sans text-[10px] opacity-70">{sublabel}</p>
    </div>
  );
}
// #endregion
