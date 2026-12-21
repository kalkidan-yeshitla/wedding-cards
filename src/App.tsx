import { useEffect, useRef, useState } from 'react';
import Envelope from './components/Envelope';
import WaxSealReveal from './components/WaxSealReveal';
import CurtainReveal from './components/CurtainReveal';
import TibebGateReveal from './components/TibebGateReveal';
import MusicPlayer from './components/MusicPlayer';
import DemoSwitcher from './components/DemoSwitcher';
import FloatingLocaleToggle from './components/FloatingLocaleToggle';
import ClassicTemplate from './templates/ClassicTemplate';
import GardenTemplate from './templates/GardenTemplate';
import EditorialTemplate from './templates/EditorialTemplate';
import HeritageTemplate from './templates/HeritageTemplate';
import SaveTheDateTemplate from './templates/SaveTheDateTemplate';
import TiletTemplate from './templates/TiletTemplate';
import MeskelBentoTemplate from './templates/MeskelBentoTemplate';
import JebenaEssentialTemplate from './templates/JebenaEssentialTemplate';
import AxumRailTemplate from './templates/AxumRailTemplate';
import ZemaDeckTemplate from './templates/ZemaDeckTemplate';
import LalibelaBroadsheetTemplate from './templates/LalibelaBroadsheetTemplate';
import { elaKalInvitation } from './config/clients/ela-kal';
import { TEMPLATE_MAP, isTemplateId } from './config/templates';
import { THEMES, isThemeId } from './config/themes';
import LocaleProvider from './context/LocaleContext';
import { useLocale } from './context/useLocale';
import ColorModeProvider from './context/ColorModeContext';
import { useColorMode } from './context/useColorMode';
import { localizeInvitationConfig } from './config/locales/invitationTranslations';
import { ambientPlayer } from './utils/ambientAudio';
import {
  applyCustomOverrides,
  decodeCustomFromUrl,
  extractTemplateDefaults,
  getSupportedFeatures,
  sanitizeCustomPayload,
} from './utils/customizerBridge';
import type {
  VowlyReadyMessage,
  WeddingCustomPayload,
} from './utils/customizerBridge';
import type { InvitationConfig, TemplateId, ThemeConfig, ThemeId } from './types/invitation';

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

function getInitialTemplate(): TemplateId {
  const params = new URLSearchParams(window.location.search);
  const queryTemplate = params.get('template');
  if (isTemplateId(queryTemplate)) return queryTemplate;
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
]);

function isEmbedMode(): boolean {
  const params = new URLSearchParams(window.location.search);
  return params.get('embed') === 'true';
}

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
  const embedMode = isEmbedMode();
  const [templateId, setTemplateId] = useState<TemplateId>(getInitialTemplate);
  const [customPayload, setCustomPayload] = useState<WeddingCustomPayload | null>(() =>
    decodeCustomFromUrl(),
  );

  const rawConfig: InvitationConfig = realClientMode
    ? elaKalInvitation
    : TEMPLATE_MAP[templateId];
  const localizedConfig: InvitationConfig = localizeInvitationConfig(
    rawConfig,
    locale,
    realClientMode
  );
  const config: InvitationConfig = applyCustomOverrides(
    localizedConfig,
    customPayload
  );

  const [overrideTheme, setOverrideTheme] = useState<ThemeId | null>(() => {
    const params = new URLSearchParams(window.location.search);
    const t = params.get('theme');
    return isThemeId(t) ? t : null;
  });

  const activeThemeId: ThemeId =
    customPayload?.theme ?? overrideTheme ?? config.defaultTheme;
  const theme = adaptThemeForMode(THEMES[activeThemeId], mode === 'dark');

  const hasOpening =
    config.features.envelope && config.openingStyle !== 'none';

  const [introKey, setIntroKey] = useState(0);
  const [isIntroOpen, setIsIntroOpen] = useState(
    () => !hasOpening || embedMode || Boolean(customPayload?.skipIntro),
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [usingAmbient, setUsingAmbient] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const showDemoSwitcher = shouldShowDemoSwitcher(config);
  const hasInlineLocaleHeader = Boolean(
    config.id && INLINE_CONTROL_TEMPLATES.has(config.id)
  );
  const showFloatingLocale = !hasInlineLocaleHeader || !isIntroOpen;

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', activeThemeId);
  }, [activeThemeId]);

  useEffect(() => {
    document.title = config.meta.title;
  }, [config.meta.title]);

  // Stop any playing audio cleanly when switching templates
  useEffect(() => {
    return () => {
      ambientPlayer.stop();
    };
  }, []);

  // Apply locale/mode encoded in initial ?custom=... URL payload
  useEffect(() => {
    if (customPayload?.locale && customPayload.locale !== locale) {
      setLocale(customPayload.locale);
    }
    if (customPayload?.mode && customPayload.mode !== mode) {
      setMode(customPayload.mode);
    }
    // Only run on mount for URL-provided preferences
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep latest template snapshot in a ref so VOWLY_REQUEST_READY is always fresh
  const readySnapshotRef = useRef({
    templateId,
    localizedConfig,
    locale,
    mode,
  });
  useEffect(() => {
    readySnapshotRef.current = { templateId, localizedConfig, locale, mode };
  });

  // Announce active template capabilities & defaults to Vowly parent studio
  useEffect(() => {
    if (window.parent === window) return;
    const snap = readySnapshotRef.current;
    const message: VowlyReadyMessage = {
      type: 'VOWLY_READY',
      templateId: snap.templateId,
      templateName: snap.localizedConfig.templateName ?? snap.templateId,
      defaultTheme: snap.localizedConfig.defaultTheme,
      openingStyle: snap.localizedConfig.openingStyle ?? 'none',
      supportedFeatures: getSupportedFeatures(snap.localizedConfig),
      defaults: extractTemplateDefaults(
        snap.localizedConfig,
        snap.locale,
        snap.mode,
      ),
    };
    window.parent.postMessage(message, '*');
  }, [templateId, realClientMode]);

  // Listen for live customization updates from Vowly studio iframe host
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      const data = event.data as { type?: string; payload?: unknown } | null;
      if (!data || typeof data !== 'object') return;

      if (data.type === 'VOWLY_CUSTOMIZE') {
        const sanitized = sanitizeCustomPayload(data.payload);
        if (!sanitized) return;
        setCustomPayload(sanitized);
        if (sanitized.locale) setLocale(sanitized.locale);
        if (sanitized.mode) setMode(sanitized.mode);
        if (sanitized.skipIntro) setIsIntroOpen(true);
      }

      if (data.type === 'VOWLY_REQUEST_READY') {
        const snap = readySnapshotRef.current;
        const message: VowlyReadyMessage = {
          type: 'VOWLY_READY',
          templateId: snap.templateId,
          templateName: snap.localizedConfig.templateName ?? snap.templateId,
          defaultTheme: snap.localizedConfig.defaultTheme,
          openingStyle: snap.localizedConfig.openingStyle ?? 'none',
          supportedFeatures: getSupportedFeatures(snap.localizedConfig),
          defaults: extractTemplateDefaults(
            snap.localizedConfig,
            snap.locale,
            snap.mode,
          ),
        };
        window.parent.postMessage(message, '*');
      }

      if (data.type === 'VOWLY_REPLAY_OPENING') {
        const audio = audioRef.current;
        if (audio) {
          audio.pause();
          audio.currentTime = 0;
        }
        ambientPlayer.stop();
        setUsingAmbient(false);
        setIsPlaying(false);
        setIsIntroOpen(false);
        setIntroKey((k) => k + 1);
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [setLocale, setMode]);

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
    url.searchParams.set('template', nextId);
    window.history.replaceState({}, '', url.toString());
  };

  const handleReplayOpening = () => {
    if (!hasOpening) return;
    stopAllAudio();
    setIsIntroOpen(false);
    setIntroKey((k) => k + 1);
    window.scrollTo({ top: 0, behavior: 'auto' });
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
          {config.openingStyle === 'tibeb-gate' && (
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
          {(!config.openingStyle || config.openingStyle === 'envelope') && (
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

      {/* Distinct Layout View per Template */}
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
      {(!config.id || config.id === 'classic') && (
        <ClassicTemplate config={config} theme={theme} />
      )}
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
