// #region Minimalist Graduation SVG Motifs (adapt via currentColor)

interface MotifProps {
  className?: string;
}

/**
 * Crisp academic mortarboard & laurel emblem inspired by honors crests.
 */
export function GradCapCrest({ className = '' }: MotifProps) {
  return (
    <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
      <circle cx="48" cy="48" r="42" stroke="currentColor" strokeWidth="1" opacity="0.35" />
      <circle cx="48" cy="48" r="35" stroke="currentColor" strokeWidth="1.1" strokeDasharray="3 4" opacity="0.5" />
      {/* Mortarboard top */}
      <polygon
        points="48,26 76,39 48,52 20,39"
        stroke="currentColor"
        strokeWidth="1.8"
        fill="currentColor"
        fillOpacity="0.16"
      />
      {/* Cap base */}
      <path
        d="M32 45 V57 C32 62, 64 62, 64 57 V45"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="currentColor"
        fillOpacity="0.1"
      />
      {/* Tassel */}
      <path d="M72 41 V60" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="72" cy="62" r="2.6" fill="currentColor" />
      {/* Center button */}
      <circle cx="48" cy="39" r="2.4" fill="currentColor" />
    </svg>
  );
}

/**
 * Horizontal academic laurel divider with subtle diploma scroll center.
 */
export function DiplomaDivider({ className = '' }: MotifProps) {
  return (
    <svg viewBox="0 0 260 28" fill="none" className={className} aria-hidden="true">
      <line x1="8" y1="14" x2="104" y2="14" stroke="currentColor" strokeWidth="1" opacity="0.45" />
      <line x1="156" y1="14" x2="252" y2="14" stroke="currentColor" strokeWidth="1" opacity="0.45" />
      <rect
        x="114"
        y="9"
        width="32"
        height="10"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="currentColor"
        fillOpacity="0.12"
      />
      <line x1="130" y1="7" x2="130" y2="21" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="130" cy="14" r="2.2" fill="currentColor" />
    </svg>
  );
}
// #endregion
