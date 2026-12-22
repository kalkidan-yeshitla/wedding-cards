import { FaGlobe, FaMoon, FaSun } from 'react-icons/fa';
import type { ColorMode, LocaleCode } from '../types/cultural';

interface CulturalHeaderControlsProps {
  locale: LocaleCode;
  mode: ColorMode;
  onToggleLocale: (next: LocaleCode) => void;
  onToggleMode: () => void;
  showLocale?: boolean;
  showMode?: boolean;
  className?: string;
}

// #region Bilingual & Theme Mode Switcher
/**
 * Accessible, responsive pill controls for EN/AM localization and Light/Dark mode.
 */
export default function CulturalHeaderControls({
  locale,
  mode,
  onToggleLocale,
  onToggleMode,
  showLocale = true,
  showMode = true,
  className = '',
}: CulturalHeaderControlsProps) {
  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      {showLocale && (
        <div
          data-locale-toggle="true"
          className="inline-flex items-center rounded-full border border-current/25 p-0.5 backdrop-blur-sm"
          role="group"
          aria-label="Language switcher"
        >
          <FaGlobe className="mx-1.5 text-[10px] opacity-65 shrink-0" aria-hidden="true" />
          <button
            type="button"
            onClick={() => onToggleLocale('en')}
            aria-pressed={locale === 'en'}
            className={`rounded-full px-2.5 py-1 font-sans text-[10px] font-semibold tracking-[0.14em] uppercase transition-all cursor-pointer ${
              locale === 'en'
                ? 'bg-[var(--c-accent)] text-[var(--c-accent-ink)] shadow-sm'
                : 'opacity-70 hover:opacity-100'
            }`}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => onToggleLocale('am')}
            aria-pressed={locale === 'am'}
            className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-all cursor-pointer ${
              locale === 'am'
                ? 'bg-[var(--c-accent)] text-[var(--c-accent-ink)] shadow-sm'
                : 'opacity-70 hover:opacity-100'
            }`}
          >
            አማ
          </button>
        </div>
      )}

      {showMode && (
        <button
          type="button"
          onClick={onToggleMode}
          aria-label={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          aria-pressed={mode === 'dark'}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-current/25 backdrop-blur-sm transition-transform duration-200 hover:scale-105 cursor-pointer"
        >
          {mode === 'dark' ? (
            <FaSun className="text-xs text-[var(--c-gold)]" />
          ) : (
            <FaMoon className="text-xs text-[var(--c-accent)]" />
          )}
        </button>
      )}
    </div>
  );
}
// #endregion
