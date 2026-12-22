import { FaGlobe, FaMoon, FaSun } from 'react-icons/fa';
import { useLocale } from '../context/useLocale';
import { useColorMode } from '../context/useColorMode';

// #region Floating Global Language & Theme Switcher
/**
 * Always-accessible top-right EN/AM and Light/Dark switcher displayed on
 * opening reveals and templates without their own inline header controls.
 */
export default function FloatingLocaleToggle() {
  const { locale, setLocale } = useLocale();
  const { mode, toggleMode } = useColorMode();
  const enClass =
    locale === 'en'
      ? 'bg-taupe text-accent-contrast shadow-sm'
      : 'text-sand/80 hover:text-cream';
  const amClass =
    locale === 'am'
      ? 'bg-taupe text-accent-contrast shadow-sm'
      : 'text-sand/80 hover:text-cream';
  const modeLabel =
    mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <div className="fixed top-4 right-4 z-[115] inline-flex items-center gap-2">
      <div
        data-locale-toggle="true"
        className="inline-flex items-center gap-0.5 rounded-full border border-taupe/45 bg-espresso/90 p-1 text-cream shadow-[0_10px_30px_rgba(0,0,0,0.3)] backdrop-blur-md"
        role="group"
        aria-label="Language switcher"
      >
        <FaGlobe className="mx-1.5 text-[10px] text-taupe shrink-0" aria-hidden="true" />
        <button
          type="button"
          onClick={() => setLocale('en')}
          aria-pressed={locale === 'en'}
          className={`rounded-full px-2.5 py-1 font-sans text-[10px] font-semibold tracking-[0.14em] uppercase transition-all cursor-pointer ${enClass}`}
        >
          EN
        </button>
        <button
          type="button"
          onClick={() => setLocale('am')}
          aria-pressed={locale === 'am'}
          className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-all cursor-pointer ${amClass}`}
        >
          አማ
        </button>
      </div>

      <button
        type="button"
        onClick={toggleMode}
        aria-label={modeLabel}
        aria-pressed={mode === 'dark'}
        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-taupe/45 bg-espresso/90 text-taupe shadow-[0_10px_30px_rgba(0,0,0,0.3)] backdrop-blur-md transition-transform duration-200 hover:scale-105 cursor-pointer"
      >
        {mode === 'dark' ? (
          <FaSun className="text-xs" />
        ) : (
          <FaMoon className="text-xs" />
        )}
      </button>
    </div>
  );
}
// #endregion
