// #region Minimalist Bridal Shower  SVG Motifs (adapt via currentColor)

interface MotifProps {
  className?: string;
}

/**
 * Delicate celebration coupe crest framed by fine circular rings.
 */
export function ChampagneGlassCrest({ className = '' }: MotifProps) {
  return (
    <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
      <circle cx="48" cy="48" r="42" stroke="currentColor" strokeWidth="1" opacity="0.35" />
      <circle cx="48" cy="48" r="35" stroke="currentColor" strokeWidth="1" strokeDasharray="2 4" opacity="0.5" />
      <path
        d="M30 34 C30 48, 40 52, 48 52 C56 52, 66 48, 66 34 Z"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="currentColor"
        fillOpacity="0.14"
      />
      <line x1="48" y1="52" x2="48" y2="70" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="38" y1="70" x2="58" y2="70" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="43" cy="28" r="1.8" fill="currentColor" opacity="0.7" />
      <circle cx="52" cy="23" r="2.2" fill="currentColor" opacity="0.85" />
      <circle cx="57" cy="30" r="1.4" fill="currentColor" opacity="0.6" />
    </svg>
  );
}

/**
 * Stylized songbird & olive sprig inspired by Ethiopian tradition.
 */
export function AterWefBirdMotif({ className = '' }: MotifProps) {
  return (
    <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
      <circle cx="48" cy="48" r="41" stroke="currentColor" strokeWidth="1" opacity="0.35" />
      <path
        d="M28 54 C36 46, 46 38, 60 36 C64 35, 67 37, 69 40 C65 43, 62 47, 56 53 C49 60, 38 62, 24 62 C27 59, 28 56, 28 54 Z"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="currentColor"
        fillOpacity="0.16"
      />
      <path
        d="M36 52 C42 44, 48 40, 56 41"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path d="M69 40 L74 39 L70 43" fill="currentColor" />
      <circle cx="63" cy="39.5" r="1.3" fill="currentColor" />
      <path
        d="M24 67 Q48 76 72 67"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.55"
      />
      <circle cx="48" cy="71.5" r="2.1" fill="currentColor" opacity="0.8" />
    </svg>
  );
}

/**
 * Airy floral sprig horizontal divider with center diamond bud.
 */
export function FloralSprigDivider({ className = '' }: MotifProps) {
  return (
    <svg viewBox="0 0 260 28" fill="none" className={className} aria-hidden="true">
      <line x1="8" y1="14" x2="108" y2="14" stroke="currentColor" strokeWidth="1" opacity="0.45" />
      <line x1="152" y1="14" x2="252" y2="14" stroke="currentColor" strokeWidth="1" opacity="0.45" />
      <path
        d="M130 6 L138 14 L130 22 L122 14 Z"
        stroke="currentColor"
        strokeWidth="1.3"
        fill="currentColor"
        fillOpacity="0.18"
      />
      <circle cx="114" cy="14" r="2" fill="currentColor" opacity="0.65" />
      <circle cx="146" cy="14" r="2" fill="currentColor" opacity="0.65" />
    </svg>
  );
}
// #endregion
