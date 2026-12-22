import type { ComponentType } from 'react';
import type { OpeningStyle } from '../../types/invitation';
import type { RevealProps } from './useRevealState';
import {
  AxumMonolithReveal,
  EditorialMagazineReveal,
  JebenaSteamReveal,
  LalibelaArchReveal,
  MeskelBloomReveal,
  MidnightIrisReveal,
  ZemaVinylReveal,
} from './WeddingReveals';
import {
  BlueprintFoldReveal,
  CampusPocketSlipReveal,
  EditorialYearWipeReveal,
  HabeshaLaurelGateReveal,
  HonorsDiplomaRibbonReveal,
  TasselTurnReveal,
} from './GraduationReveals';
import {
  ChampagnePopReveal,
  LinenRibbonFoldReveal,
  PetalGridReveal,
  ShemmaCircleBloomReveal,
  SilkKnotPartReveal,
  TeaCupLiftReveal,
} from './BridalShowerReveals';

interface TemplateRevealGateProps extends RevealProps {
  style: OpeningStyle;
}

// Lookup map keeps branching flat (cognitive complexity <= 2)
const REVEAL_COMPONENTS: Partial<Record<OpeningStyle, ComponentType<RevealProps>>> = {
  'editorial-magazine': EditorialMagazineReveal,
  'midnight-iris': MidnightIrisReveal,
  'meskel-bloom': MeskelBloomReveal,
  'jebena-steam': JebenaSteamReveal,
  'axum-monolith': AxumMonolithReveal,
  'zema-vinyl': ZemaVinylReveal,
  'lalibela-arch': LalibelaArchReveal,
  'tassel-turn': TasselTurnReveal,
  'editorial-year-wipe': EditorialYearWipeReveal,
  'habesha-laurel-gate': HabeshaLaurelGateReveal,
  'campus-pocket-slip': CampusPocketSlipReveal,
  'honors-diploma-ribbon': HonorsDiplomaRibbonReveal,
  'blueprint-fold': BlueprintFoldReveal,
  'champagne-pop': ChampagnePopReveal,
  'linen-ribbon-fold': LinenRibbonFoldReveal,
  'shemma-circle-bloom': ShemmaCircleBloomReveal,
  'tea-cup-lift': TeaCupLiftReveal,
  'silk-knot-part': SilkKnotPartReveal,
  'petal-grid-reveal': PetalGridReveal,
};

// #region Dispatcher for the 13 Custom Template Unveiling Animations
export default function TemplateRevealGate({
  style,
  ...props
}: TemplateRevealGateProps) {
  const Component = REVEAL_COMPONENTS[style];
  if (!Component) return null;
  return <Component {...props} />;
}
// #endregion
