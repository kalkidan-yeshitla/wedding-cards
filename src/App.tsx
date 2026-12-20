import { useEffect, useRef, useState } from 'react';
import Envelope from './components/Envelope';
import WaxSealReveal from './components/WaxSealReveal';
import CurtainReveal from './components/CurtainReveal';
import MusicPlayer from './components/MusicPlayer';
import DemoSwitcher from './components/DemoSwitcher';
import ClassicTemplate from './templates/ClassicTemplate';
import GardenTemplate from './templates/GardenTemplate';
import EditorialTemplate from './templates/EditorialTemplate';
import HeritageTemplate from './templates/HeritageTemplate';
import SaveTheDateTemplate from './templates/SaveTheDateTemplate';
import { elaKalInvitation } from './config/clients/ela-kal';
import { TEMPLATE_MAP, isTemplateId } from './config/templates';
import { THEMES, isThemeId } from './config/themes';
import { ambientPlayer } from './utils/ambientAudio';
import type { InvitationConfig, TemplateId, ThemeId } from './types/invitation';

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

function shouldShowDemoSwitcher(config: InvitationConfig): boolean {
  const params = new URLSearchParams(window.location.search);
  if (params.get('demo') === 'true') return true;
  if (params.get('demo') === 'false') return false;
  if (isRealElaKalClient()) return false;
  return config.features.showDemoSwitcher;
}

export default function App() {
  const realClientMode = isRealElaKalClient();
  const [templateId, setTemplateId] = useState<TemplateId>(getInitialTemplate);

  const config: InvitationConfig = realClientMode
    ? elaKalInvitation
    : TEMPLATE_MAP[templateId];

  const [overrideTheme, setOverrideTheme] = useState<ThemeId | null>(() => {
    const params = new URLSearchParams(window.location.search);
    const t = params.get('theme');
    return isThemeId(t) ? t : null;
  });

  const activeThemeId: ThemeId = overrideTheme ?? config.defaultTheme;
  const theme = THEMES[activeThemeId];

  const hasOpening =
    config.features.envelope && config.openingStyle !== 'none';

  const [introKey, setIntroKey] = useState(0);
  const [isIntroOpen, setIsIntroOpen] = useState(!hasOpening);
  const [isPlaying, setIsPlaying] = useState(false);
  const [usingAmbient, setUsingAmbient] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const showDemoSwitcher = shouldShowDemoSwitcher(config);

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
      {(!config.id || config.id === 'classic') && (
        <ClassicTemplate config={config} theme={theme} />
      )}
    </>
  );
}
