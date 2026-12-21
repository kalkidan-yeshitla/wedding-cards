import { BIRTHDAY_PACKS } from './birthdays';
import { BABY_SHOWER_PACKS } from './babyShowers';
import { CONFESSION_PACKS } from './confessions';
import { PROPOSAL_PACKS } from './proposals';
import { CORPORATE_PACKS } from './corporate';
import type { EventTemplatePack } from '../../types/eventPacks';
import type { TemplateId } from '../../types/invitation';

export const ALL_EXTRA_EVENT_PACKS: EventTemplatePack[] = [
  ...BIRTHDAY_PACKS,
  ...BABY_SHOWER_PACKS,
  ...CONFESSION_PACKS,
  ...PROPOSAL_PACKS,
  ...CORPORATE_PACKS,
];

export const EXTRA_EVENT_PACK_MAP: Partial<Record<TemplateId, EventTemplatePack>> =
  Object.fromEntries(ALL_EXTRA_EVENT_PACKS.map((p) => [p.id, p]));
