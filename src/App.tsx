import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import Envelope from './components/Envelope';
import WaxSealReveal from './components/WaxSealReveal';
import CurtainReveal from './components/CurtainReveal';
import TibebGateReveal from './components/TibebGateReveal';
import TemplateRevealGate from './components/reveals/TemplateRevealGate';
import EventPackReveal from './components/reveals/EventPackReveal';
import { isCustomRevealStyle } from './components/reveals/useRevealState';
import { EXTRA_EVENT_PACK_MAP } from './data/categories';
import MusicPlayer from './components/MusicPlayer';
import DemoSwitcher from './components/DemoSwitcher';
import FloatingLocaleToggle from './components/FloatingLocaleToggle';
import { elaKalInvitation } from './config/clients/ela-kal';
import { TEMPLATE_MAP, isTemplateId } from './config/templates';
import { THEMES, isThemeId } from './config/themes';
import LocaleProvider from './context/LocaleContext';
import { useLocale } from './context/useLocale';
import ColorModeProvider from './context/ColorModeContext';
import { useColorMode } from './context/useColorMode';
import { localizeInvitationConfig } from './config/locales/invitationTranslations';
import { ambientPlayer } from './utils/ambientAudio';
import { applyCustomPayload } from './utils/vowlyBridge';
import { useVowlyBridge } from './utils/useVowlyBridge';
import type { InvitationConfig, TemplateId, ThemeConfig, ThemeId } from './types/invitation';

// Lazy-load each template chunk so deep-linked visitors only download their chosen design
const ClassicTemplate = lazy(() => import('./templates/ClassicTemplate'));
const GardenTemplate = lazy(() => import('./templates/GardenTemplate'));
const EditorialTemplate = lazy(() => import('./templates/EditorialTemplate'));
const HeritageTemplate = lazy(() => import('./templates/HeritageTemplate'));
const SaveTheDateTemplate = lazy(() => import('./templates/SaveTheDateTemplate'));
const TiletTemplate = lazy(() => import('./templates/TiletTemplate'));
const MeskelBentoTemplate = lazy(() => import('./templates/MeskelBentoTemplate'));
const JebenaEssentialTemplate = lazy(() => import('./templates/JebenaEssentialTemplate'));
const AxumRailTemplate = lazy(() => import('./templates/AxumRailTemplate'));
const ZemaDeckTemplate = lazy(() => import('./templates/ZemaDeckTemplate'));
const LalibelaBroadsheetTemplate = lazy(() => import('./templates/LalibelaBroadsheetTemplate'));
const GradClassicTemplate = lazy(() => import('./templates/graduation/GradClassicTemplate'));
const GradEditorialTemplate = lazy(() => import('./templates/graduation/GradEditorialTemplate'));
const GradHabeshaTemplate = lazy(() => import('./templates/graduation/GradHabeshaTemplate'));
const GradEssentialTemplate = lazy(() => import('./templates/graduation/GradEssentialTemplate'));
const GradPremierTemplate = lazy(() => import('./templates/graduation/GradPremierTemplate'));
const GradBuilderTemplate = lazy(() => import('./templates/graduation/GradBuilderTemplate'));
const BsClassicTemplate = lazy(() => import('./templates/bridal/BsClassicTemplate'));
const BsEditorialTemplate = lazy(() => import('./templates/bridal/BsEditorialTemplate'));
const BsHabeshaTemplate = lazy(() => import('./templates/bridal/BsHabeshaTemplate'));
const BsEssentialTemplate = lazy(() => import('./templates/bridal/BsEssentialTemplate'));
const BsPremierTemplate = lazy(() => import('./templates/bridal/BsPremierTemplate'));
const BsBuilderTemplate = lazy(() => import('./templates/bridal/BsBuilderTemplate'));
const EventShowcaseTemplate = lazy(() => import('./templates/events/EventShowcaseTemplate'));

function TemplateFallback() {
  return (
    <div
      className="min-h-screen flex items-center justify-center bg-espresso text-taupe transition-colors duration-300"
      role="status"
      aria-live="polite"
    >
      <div className="flex flex-col items-center gap-3">
        <span className="h-8 w-8 rounded-full border-2 border-taupe/30 border-t-taupe animate-spin" />
        <span className="font-sans text-[10px] tracking-[0.26em] uppercase opacity-75">
          Vowly Digital
        </span>
      </div>
    </div>
  );
}

function syncThemeColorMeta(): void {
  const computed = window
    .getComputedStyle(document.documentElement)
    .getPropertyValue('--color-espresso')
    .trim();
  if (!computed) return;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', computed);
}

const DARK_MAP_FILTER =
  'invert(92%) hue-rotate(180deg) contrast(106%) sepia(24%) brightness(86%)';
const LIGHT_MAP_FILTER = 'saturate(0.85) contrast(104%) brightness(101%)';

function adaptThemeForMode(base: ThemeConfig, isDark: boolean): ThemeConfig {
  if (isDark === !base.isLight) return base;
  return {
    ...base,
    isLight: !isDark,
    mapFilter: isDark ? DARK_MAP_FILTER : LIGHT_MAP_FILTER,
  };
}

const CATEGORY_DEFAULTS: Record<string, TemplateId> = {
  graduation: 'grad-classic',
  'bridal-shower': 'bs-classic',
  birthday: 'bday-classic',
  'baby-shower': 'baby-classic',
  confession: 'conf-classic',
  proposal: 'prop-classic',
  corporate: 'corp-classic',
};

function getInitialTemplate(): TemplateId {
  const params = new URLSearchParams(window.location.search);
  const queryTemplate = params.get('template');
  if (isTemplateId(queryTemplate)) return queryTemplate;
  const category = params.get('category');
  if (category && category in CATEGORY_DEFAULTS) {
    return CATEGORY_DEFAULTS[category];
  }
  return 'classic';
}

function isRealElaKalClient(): boolean {
  const params = new URLSearchParams(window.location.search);
  return params.get('client') === 'ela-kal';
}

const INLINE_CONTROL_TEMPLATES = new Set<TemplateId>([
  'tilet',
  'meskel',
  'jebena',
  'axum',
  'zema',
  'lalibela',
  'grad-classic',
  'grad-editorial',
  'grad-habesha',
  'grad-essential',
  'grad-premier',
  'grad-builder',
  'bs-classic',
  'bs-editorial',
  'bs-habesha',
  'bs-essential',
  'bs-premier',
  'bs-builder',
]);

function shouldShowDemoSwitcher(config: InvitationConfig): boolean {
  const params = new URLSearchParams(window.location.search);
  if (params.get('demo') === 'true') return true;
  if (params.get('demo') === 'false') return false;
  if (isRealElaKalClient()) return false;
  return config.features.showDemoSwitcher;
}

function AppContent() {
  const { locale, setLocale } = useLocale();
  const { mode, setMode } = useColorMode();
  const realClientMode = isRealElaKalClient();
  const [templateId, setTemplateId] = useState<TemplateId>(getInitialTemplate);

  const rawConfig: InvitationConfig = realClientMode
    ? elaKalInvitation
    : TEMPLATE_MAP[templateId];
  const localizedConfig: InvitationConfig = localizeInvitationConfig(
    rawConfig,
    locale,
    realClientMode
  );

  const [overrideTheme, setOverrideTheme] = useState<ThemeId | null>(() => {
    const params = new URLSearchParams(window.location.search);
    const t = params.get('theme');
    return isThemeId(t) ? t : null;
  });

  const [introKey, setIntroKey] = useState(0);
  const [isIntroOpen, setIsIntroOpen] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('embed') === 'true') return true;
    const base = TEMPLATE_MAP[getInitialTemplate()];
    return !(base.features.envelope && base.openingStyle !== 'none');
  });
  const [isPlaying, setIsPlaying] = useState(false);
  const [usingAmbient, setUsingAmbient] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const stopAllAudio = () => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
    ambientPlayer.stop();
    setUsingAmbient(false);
    setIsPlaying(false);
  };

  const handleReplayOpening = () => {
    stopAllAudio();
    setIsIntroOpen(false);
    setIntroKey((k) => k + 1);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const { customPayload, clearCustomPayload } = useVowlyBridge({
    templateId,
    baseConfig: localizedConfig,
    setLocale,
    setMode,
    setOverrideTheme,
    onSkipIntro: () => setIsIntroOpen(true),
    onReplayOpening: handleReplayOpening,
  });

  const config: InvitationConfig = applyCustomPayload(
    localizedConfig,
    customPayload
  );

  const activeThemeId: ThemeId = overrideTheme ?? config.defaultTheme;
  const theme = adaptThemeForMode(THEMES[activeThemeId], mode === 'dark');

  const hasOpening =
    config.features.envelope && config.openingStyle !== 'none';

  const showDemoSwitcher = shouldShowDemoSwitcher(config);
  const hasInlineLocaleHeader = Boolean(
    config.id && (INLINE_CONTROL_TEMPLATES.has(config.id) || Boolean(EXTRA_EVENT_PACK_MAP[config.id]))
  );
  const showFloatingLocale = !hasInlineLocaleHeader || !isIntroOpen;
  const extraPack = !realClientMode ? EXTRA_EVENT_PACK_MAP[templateId] : undefined;

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', activeThemeId);
    if (activeThemeId !== config.defaultTheme) {
      root.setAttribute('data-custom-theme', 'true');
    } else {
      root.removeAttribute('data-custom-theme');
    }

    const dynamicVarNames = [
      '--color-espresso',
      '--color-blush',
      '--color-cream',
      '--color-sand',
      '--color-mocha',
      '--color-taupe',
      '--color-brown',
      '--color-accent-contrast',
      '--color-footer-bg',
      '--color-footer-text',
      '--color-footer-accent',
      '--color-input-bg',
    ];
    const themePack = (EXTRA_EVENT_PACK_MAP as Record<string, (typeof EXTRA_EVENT_PACK_MAP)[keyof typeof EXTRA_EVENT_PACK_MAP]>)[activeThemeId];
    if (themePack) {
      const p = themePack.palette;
      const isDark = mode === 'dark';
      const bg = isDark ? p.bgDark : p.bgLight;
      const surface = isDark ? p.surfaceDark : p.surfaceLight;
      const ink = isDark ? p.inkDark : p.inkLight;
      const accent = isDark ? p.accentDark : p.accentLight;
      const accentInk = isDark ? p.accentInkDark : p.accentInkLight;
      const gold = isDark ? p.goldDark : p.goldLight;
      root.style.setProperty('--color-espresso', bg);
      root.style.setProperty('--color-blush', surface);
      root.style.setProperty('--color-cream', ink);
      root.style.setProperty('--color-sand', `color-mix(in srgb, ${ink} 78%, ${bg})`);
      root.style.setProperty('--color-mocha', `color-mix(in srgb, ${ink} 58%, ${bg})`);
      root.style.setProperty('--color-taupe', accent);
      root.style.setProperty('--color-brown', isDark ? p.surfaceAltDark : p.inkLight);
      root.style.setProperty('--color-accent-contrast', accentInk);
      root.style.setProperty('--color-footer-bg', isDark ? p.bgDark : p.inkLight);
      root.style.setProperty('--color-footer-text', isDark ? p.inkDark : p.bgLight);
      root.style.setProperty('--color-footer-accent', gold);
      root.style.setProperty(
        '--color-input-bg',
        isDark ? 'rgba(255, 255, 255, 0.05)' : '#ffffff',
      );
    } else {
      for (const name of dynamicVarNames) {
        root.style.removeProperty(name);
      }
    }

    // Wait one frame so CSS custom properties reflect the active theme + mode
    const raf = window.requestAnimationFrame(syncThemeColorMeta);
    return () => window.cancelAnimationFrame(raf);
  }, [activeThemeId, config.defaultTheme, mode]);

  useEffect(() => {
    document.title = config.meta.title;
  }, [config.meta.title]);

  // Stop any playing audio cleanly when switching templates
  useEffect(() => {
    return () => {
      ambientPlayer.stop();
    };
  }, []);

  const startMusic = () => {
    if (!config.features.music) return;
    const audio = audioRef.current;
    if (audio && config.music.src) {
      audio.volume = config.music.volume ?? 0.45;
      audio
        .play()
        .then(() => {
          ambientPlayer.stop();
          setUsingAmbient(false);
          setIsPlaying(true);
        })
        .catch(() => {
          // Graceful synthesized royalty-free fallback when no MP3 is placed yet
          ambientPlayer.start(
            config.music.ambientMood || 'romantic',
            config.music.volume ?? 0.4
          );
          setUsingAmbient(true);
          setIsPlaying(true);
        });
    } else {
      ambientPlayer.start(
        config.music.ambientMood || 'romantic',
        config.music.volume ?? 0.4
      );
      setUsingAmbient(true);
      setIsPlaying(true);
    }
  };

  const toggleMusic = () => {
    if (isPlaying) {
      if (usingAmbient) {
        ambientPlayer.stop();
      } else {
        audioRef.current?.pause();
      }
      setIsPlaying(false);
    } else {
      startMusic();
    }
  };

  const handleSelectTemplate = (nextId: TemplateId) => {
    stopAllAudio();
    clearCustomPayload();
    setOverrideTheme(null);
    setTemplateId(nextId);
    const nextConfig = TEMPLATE_MAP[nextId];
    const nextHasOpening =
      nextConfig.features.envelope && nextConfig.openingStyle !== 'none';
    setIsIntroOpen(!nextHasOpening);
    setIntroKey((k) => k + 1);
    window.scrollTo({ top: 0, behavior: 'auto' });

    const url = new URL(window.location.href);
    url.searchParams.delete('client');
    url.searchParams.delete('theme');
    url.searchParams.delete('custom');
    url.searchParams.set('template', nextId);
    url.searchParams.set(
      'category',
      nextConfig.category || 'wedding'
    );
    window.history.replaceState({}, '', url.toString());
  };

  return (
    <>
      {config.features.music && config.music.src && (
        <audio
          key={config.music.src}
          ref={audioRef}
          src={config.music.src}
          loop
          preload="none"
        />
      )}

      {/* Template-Specific Opening Experience */}
      {hasOpening && !isIntroOpen && (
        <>
          {config.openingStyle === 'wax-seal' && (
            <WaxSealReveal
              key={`wax-${introKey}-${templateId}`}
              coupleLabel={config.coupleLabel}
              monogram={config.monogram}
              greeting={config.envelope.greeting}
              hint={config.envelope.hint}
              onOpen={() => setIsIntroOpen(true)}
              onStartPlay={startMusic}
            />
          )}
          {config.openingStyle === 'curtain' && (
            <CurtainReveal
              key={`curtain-${introKey}-${templateId}`}
              coupleLabel={config.coupleLabel}
              monogram={config.monogram}
              greeting={config.envelope.greeting}
              hint={config.envelope.hint}
              onOpen={() => setIsIntroOpen(true)}
              onStartPlay={startMusic}
            />
          )}
          {extraPack && (
            <EventPackReveal
              key={`extra-reveal-${introKey}-${templateId}`}
              pack={extraPack}
              onOpen={() => setIsIntroOpen(true)}
              onStartPlay={startMusic}
            />
          )}
          {!extraPack && config.openingStyle === 'tibeb-gate' && (
            <TibebGateReveal
              key={`tibeb-${introKey}-${templateId}`}
              coupleLabel={config.coupleLabel}
              monogram={config.monogram}
              greeting={config.envelope.greeting}
              hint={config.envelope.hint}
              onOpen={() => setIsIntroOpen(true)}
              onStartPlay={startMusic}
            />
          )}
          {!extraPack && config.openingStyle && isCustomRevealStyle(config.openingStyle) && (
            <TemplateRevealGate
              key={`reveal-${introKey}-${templateId}`}
              style={config.openingStyle}
              coupleLabel={config.coupleLabel}
              monogram={config.monogram}
              greeting={config.envelope.greeting}
              hint={config.envelope.hint}
              onOpen={() => setIsIntroOpen(true)}
              onStartPlay={startMusic}
            />
          )}
          {!extraPack && (!config.openingStyle || config.openingStyle === 'envelope') && (
            <Envelope
              key={`env-${introKey}-${templateId}`}
              theme={theme}
              hint={config.envelope.hint}
              onOpen={() => setIsIntroOpen(true)}
              onStartPlay={startMusic}
            />
          )}
        </>
      )}

      {/* Music Control (hidden on templates without music like Editorial) */}
      {config.features.music && isIntroOpen && (
        <MusicPlayer
          isPlaying={isPlaying}
          onToggle={toggleMusic}
          songTitle={config.music.title}
        />
      )}

      {/* Global Language Switcher (shown on opening gates and templates without header toggle) */}
      {showFloatingLocale && <FloatingLocaleToggle />}

      {/* Business Showcase Template Switcher */}
      {showDemoSwitcher && (
        <DemoSwitcher
          activeTemplate={templateId}
          onSelectTemplate={handleSelectTemplate}
          onReplayOpening={handleReplayOpening}
          hasOpening={hasOpening}
        />
      )}

      {/* Distinct Layout View per Template (code-split via React.lazy) */}
      <Suspense fallback={<TemplateFallback />}>
        {config.id === 'garden' && <GardenTemplate config={config} />}
        {config.id === 'editorial' && (
          <EditorialTemplate config={config} theme={theme} />
        )}
        {config.id === 'heritage' && (
          <HeritageTemplate config={config} theme={theme} />
        )}
        {config.id === 'savethedate' && <SaveTheDateTemplate config={config} />}
        {config.id === 'tilet' && <TiletTemplate config={config} />}
        {config.id === 'meskel' && <MeskelBentoTemplate config={config} />}
        {config.id === 'jebena' && <JebenaEssentialTemplate config={config} />}
        {config.id === 'axum' && <AxumRailTemplate config={config} theme={theme} />}
        {config.id === 'zema' && <ZemaDeckTemplate config={config} theme={theme} />}
        {config.id === 'lalibela' && (
          <LalibelaBroadsheetTemplate config={config} theme={theme} />
        )}
        {config.id === 'grad-classic' && (
          <GradClassicTemplate config={config} theme={theme} />
        )}
        {config.id === 'grad-editorial' && (
          <GradEditorialTemplate config={config} theme={theme} />
        )}
        {config.id === 'grad-habesha' && (
          <GradHabeshaTemplate config={config} theme={theme} />
        )}
        {config.id === 'grad-essential' && (
          <GradEssentialTemplate config={config} theme={theme} />
        )}
        {config.id === 'grad-premier' && (
          <GradPremierTemplate config={config} theme={theme} />
        )}
        {config.id === 'grad-builder' && (
          <GradBuilderTemplate config={config} theme={theme} />
        )}
        {config.id === 'bs-classic' && (
          <BsClassicTemplate config={config} theme={theme} />
        )}
        {config.id === 'bs-editorial' && (
          <BsEditorialTemplate config={config} theme={theme} />
        )}
        {config.id === 'bs-habesha' && (
          <BsHabeshaTemplate config={config} theme={theme} />
        )}
        {config.id === 'bs-essential' && (
          <BsEssentialTemplate config={config} theme={theme} />
        )}
        {config.id === 'bs-premier' && (
          <BsPremierTemplate config={config} theme={theme} />
        )}
        {config.id === 'bs-builder' && (
          <BsBuilderTemplate config={config} theme={theme} />
        )}
        {extraPack && (
          <EventShowcaseTemplate pack={extraPack} config={config} theme={theme} />
        )}
        {!extraPack && (!config.id || config.id === 'classic') && (
          <ClassicTemplate config={config} theme={theme} />
        )}
      </Suspense>
    </>
  );
}

export default function App() {
  return (
    <ColorModeProvider>
      <LocaleProvider>
        <AppContent />
      </LocaleProvider>
    </ColorModeProvider>
  );
}
