import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { ColorMode, LocaleCode } from '../types/cultural';
import type { InvitationConfig, TemplateId, ThemeId } from '../types/invitation';
import { isThemeId } from '../config/themes';
import {
  buildReadyMessage,
  isEmbedMode,
  isTrustedParentOrigin,
  readInitialCustomPayload,
  resolveAllowedParentOrigin,
} from './vowlyBridge';
import type { VowlyCustomPayload } from './vowlyBridge';

interface UseVowlyBridgeOptions {
  templateId: TemplateId;
  baseConfig: InvitationConfig;
  setLocale: (locale: LocaleCode) => void;
  setMode: (mode: ColorMode) => void;
  setOverrideTheme: (theme: ThemeId | null) => void;
  onSkipIntro: () => void;
  onReplayOpening: () => void;
}

interface BridgeCommandHandlers {
  allowedOriginRef: { current: string | null };
  onReadyRequest: (origin: string) => void;
  onReplay: () => void;
  onCustomize: (payload: VowlyCustomPayload) => void;
}

function dispatchBridgeEvent(
  event: MessageEvent,
  handlers: BridgeCommandHandlers
): void {
  if (event.source !== window.parent) return;
  if (!isTrustedParentOrigin(event.origin, handlers.allowedOriginRef.current)) return;

  const data = event.data as { type?: unknown; payload?: unknown } | null;
  if (!data || typeof data !== 'object') return;

  if (data.type === 'VOWLY_REQUEST_READY') {
    handlers.allowedOriginRef.current = event.origin;
    handlers.onReadyRequest(event.origin);
    return;
  }
  if (data.type === 'VOWLY_REPLAY_OPENING') {
    handlers.onReplay();
    return;
  }
  if (data.type === 'VOWLY_CUSTOMIZE' && data.payload && typeof data.payload === 'object') {
    handlers.onCustomize(data.payload as VowlyCustomPayload);
  }
}

// #region Vowly Live Bridge Hook
/**
 * Handles both `?custom=` share-link hydration and bidirectional iframe
 * postMessage sync (`VOWLY_READY`, `VOWLY_CUSTOMIZE`, `VOWLY_REQUEST_READY`,
 * `VOWLY_REPLAY_OPENING`) when mounted inside the Vowly Self-Service editor.
 */
export function useVowlyBridge({
  templateId,
  baseConfig,
  setLocale,
  setMode,
  setOverrideTheme,
  onSkipIntro,
  onReplayOpening,
}: UseVowlyBridgeOptions) {
  const [customPayload, setCustomPayload] = useState<VowlyCustomPayload | null>(
    () => readInitialCustomPayload()
  );
  const embedMode = useMemo(() => isEmbedMode(), []);
  const allowedOriginRef = useRef<string | null>(resolveAllowedParentOrigin());
  const baseConfigRef = useRef<InvitationConfig>(baseConfig);
  const onReplayRef = useRef(onReplayOpening);
  const onSkipRef = useRef(onSkipIntro);

  baseConfigRef.current = baseConfig;
  onReplayRef.current = onReplayOpening;
  onSkipRef.current = onSkipIntro;

  const applyPreferences = useCallback(
    (payload: VowlyCustomPayload) => {
      if (payload.theme && isThemeId(payload.theme)) {
        setOverrideTheme(payload.theme);
      }
      if (payload.languageMode === 'en' || payload.languageMode === 'am') {
        setLocale(payload.languageMode);
      } else if (payload.locale === 'en' || payload.locale === 'am') {
        setLocale(payload.locale);
      }
      if (payload.mode === 'light' || payload.mode === 'dark') {
        setMode(payload.mode);
      }
      if (payload.skipIntro) {
        onSkipRef.current();
      }
    },
    [setLocale, setMode, setOverrideTheme]
  );

  // Sync guest language-switcher lock state onto <html> so every template respects it
  useEffect(() => {
    const locked =
      customPayload?.languageMode === 'en' ||
      customPayload?.languageMode === 'am';
    if (locked) {
      document.documentElement.setAttribute('data-locale-locked', 'true');
    } else {
      document.documentElement.removeAttribute('data-locale-locked');
    }
    return () => {
      document.documentElement.removeAttribute('data-locale-locked');
    };
  }, [customPayload?.languageMode]);

  // Hydrate initial theme, locale, and mode from `?custom=` share link on mount
  useEffect(() => {
    if (!customPayload) return;
    applyPreferences(customPayload);
    // Run only once for initial URL payload
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const postReady = useCallback(
    (targetOrigin?: string) => {
      if (!embedMode || window.parent === window) return;
      const origin = targetOrigin ?? allowedOriginRef.current ?? window.location.origin;
      const message = buildReadyMessage(templateId, baseConfigRef.current);
      window.parent.postMessage(message, origin);
    },
    [embedMode, templateId]
  );

  // Emit VOWLY_READY whenever embed mode boots or the template changes
  useEffect(() => {
    postReady();
  }, [postReady]);

  // Listen for live editor commands only from trusted parent origins
  useEffect(() => {
    if (!embedMode) return;
    const handleMessage = (event: MessageEvent) =>
      dispatchBridgeEvent(event, {
        allowedOriginRef,
        onReadyRequest: (origin) => postReady(origin),
        onReplay: () => onReplayRef.current(),
        onCustomize: (nextPayload) => {
          setCustomPayload(nextPayload);
          applyPreferences(nextPayload);
        },
      });

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [embedMode, postReady, applyPreferences]);

  return {
    customPayload,
    clearCustomPayload: () => setCustomPayload(null),
  };
}
// #endregion
