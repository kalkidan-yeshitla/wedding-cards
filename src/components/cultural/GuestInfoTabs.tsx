import { useState } from 'react';
import {
  FaCheck,
  FaChevronDown,
  FaCopy,
  FaGift,
  FaHeart,
  FaHotel,
  FaQuestionCircle,
} from 'react-icons/fa';
import { tr } from '../../utils/ethiopianCalendar';
import type {
  CulturalCopyPack,
  GiftRegion,
  LocaleCode,
} from '../../types/cultural';

type InfoTabId = 'story' | 'travel' | 'gifts' | 'faq';

interface GuestInfoTabsProps {
  pack: CulturalCopyPack;
  locale: LocaleCode;
}

// #region Focused Tab Panels (keeps cognitive complexity low)
function StoryPartyTab({
  pack,
  locale,
}: {
  pack: CulturalCopyPack;
  locale: LocaleCode;
}) {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {pack.story.map((entry) => (
          <article
            key={entry.year}
            className="overflow-hidden rounded-2xl border border-[var(--c-border)] bg-[var(--c-surface-alt)] flex flex-col"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={entry.image}
                alt={entry.title[locale]}
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                loading="lazy"
              />
            </div>
            <div className="p-4 flex-1 flex flex-col">
              <span className="font-sans text-[10px] font-semibold tracking-[0.22em] uppercase text-[var(--c-gold)]">
                {entry.year}
              </span>
              <h4
                className="text-xl mt-1 mb-1.5"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {entry.title[locale]}
              </h4>
              <p className="font-sans text-xs leading-relaxed opacity-80">
                {entry.description[locale]}
              </p>
            </div>
          </article>
        ))}
      </div>

      <div className="pt-6 border-t border-[var(--c-border)]">
        <h4 className="font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--c-gold)] mb-4">
          {tr(locale, 'Wedding Party & Family Hosts', 'ሚዜዎች እና አዘጋጅ ቤተሰቦች')}
        </h4>
        <div className="flex flex-wrap gap-2.5">
          {pack.weddingParty.map((person) => (
            <div
              key={person.name.en}
              className="rounded-2xl border border-[var(--c-border)] bg-[var(--c-surface-alt)] px-4 py-2.5"
            >
              <p className="font-sans text-xs font-semibold">
                {person.name[locale]}
              </p>
              <p className="font-sans text-[10px] opacity-70 uppercase tracking-wider">
                {person.role[locale]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TravelTab({
  pack,
  locale,
  copiedId,
  onCopy,
}: {
  pack: CulturalCopyPack;
  locale: LocaleCode;
  copiedId: string | null;
  onCopy: (text: string, id: string) => void;
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      {pack.travelBlocks.map((block) => {
        const promo = block.promoCode ?? '';
        const isCopied = copiedId === promo;
        return (
          <div
            key={block.name.en}
            className="rounded-2xl border border-[var(--c-border)] bg-[var(--c-surface-alt)] p-5 flex flex-col justify-between gap-4"
          >
            <div>
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--c-gold)] mb-1">
                {block.category[locale]}
              </p>
              <h4
                className="text-2xl mb-1"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {block.name[locale]}
              </h4>
              <p className="font-sans text-xs opacity-75 mb-3">
                {block.distanceNote[locale]} • {block.priceNote[locale]}
              </p>
              <p className="font-sans text-xs leading-relaxed opacity-85">
                {block.tip[locale]}
              </p>
            </div>

            {block.promoCode && (
              <div className="flex items-center justify-between gap-3 rounded-xl border border-dashed border-[var(--c-gold)]/55 px-3.5 py-2.5">
                <div>
                  <p className="font-sans text-[9px] uppercase tracking-[0.2em] opacity-65">
                    {tr(locale, 'Group Code', 'የቅናሽ ኮድ')}
                  </p>
                  <p className="font-sans text-xs font-bold tracking-wider">
                    {promo}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onCopy(promo, promo)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--c-border)] px-3 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-wider hover:border-[var(--c-gold)] cursor-pointer"
                >
                  {isCopied ? <FaCheck /> : <FaCopy />}
                  <span>
                    {isCopied
                      ? tr(locale, 'Copied', 'ተቀድቷል')
                      : tr(locale, 'Copy', 'ቅዳ')}
                  </span>
                </button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function GiftsTab({
  pack,
  locale,
  giftRegion,
  copiedId,
  onRegionChange,
  onCopy,
}: {
  pack: CulturalCopyPack;
  locale: LocaleCode;
  giftRegion: GiftRegion;
  copiedId: string | null;
  onRegionChange: (region: GiftRegion) => void;
  onCopy: (text: string, id: string) => void;
}) {
  const filteredGifts = pack.gifts.filter((item) => item.region === giftRegion);
  const localClass =
    giftRegion === 'local'
      ? 'bg-[var(--c-accent)] text-[var(--c-accent-ink)]'
      : 'opacity-75 hover:opacity-100';
  const intlClass =
    giftRegion === 'international'
      ? 'bg-[var(--c-accent)] text-[var(--c-accent-ink)]'
      : 'opacity-75 hover:opacity-100';

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-sans text-xs opacity-80 max-w-md">
          {tr(
            locale,
            'Region-aware options so local and international guests can contribute effortlessly:',
            'እንግዶች እንደሚኖሩበት አካባቢ ቀላል የሆነውን የስጦታ አማራጭ እንዲመርጡ፡'
          )}
        </p>
        <div className="inline-flex rounded-full border border-[var(--c-border)] p-1 bg-[var(--c-surface-alt)]">
          <button
            type="button"
            onClick={() => onRegionChange('local')}
            aria-pressed={giftRegion === 'local'}
            className={`rounded-full px-3.5 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-wider cursor-pointer transition-colors ${localClass}`}
          >
            {tr(locale, 'Local (ETB)', 'ኢትዮጵያ (ETB)')}
          </button>
          <button
            type="button"
            onClick={() => onRegionChange('international')}
            aria-pressed={giftRegion === 'international'}
            className={`rounded-full px-3.5 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-wider cursor-pointer transition-colors ${intlClass}`}
          >
            {tr(locale, 'International', 'ዲያስፖራ (USD/EUR)')}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredGifts.map((gift) => {
          const isCopied = copiedId === gift.id;
          return (
            <div
              key={gift.id}
              className="rounded-2xl border border-[var(--c-border)] bg-[var(--c-surface-alt)] p-5 flex items-center justify-between gap-4"
            >
              <div>
                <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--c-gold)]">
                  {gift.label[locale]} • {gift.currency}
                </span>
                <p className="font-sans text-base font-semibold mt-1 tracking-wide">
                  {gift.accountValue}
                </p>
                <p className="font-sans text-xs opacity-70 mt-0.5">
                  {gift.accountName} — {gift.note[locale]}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onCopy(gift.accountValue, gift.id)}
                className="shrink-0 inline-flex items-center gap-1.5 rounded-xl border border-[var(--c-border)] px-3 py-2 font-sans text-[10px] font-semibold uppercase tracking-wider hover:border-[var(--c-gold)] cursor-pointer"
              >
                {isCopied ? <FaCheck /> : <FaCopy />}
                <span>
                  {isCopied
                    ? tr(locale, 'Copied', 'ተቀድቷል')
                    : tr(locale, 'Copy', 'ቅዳ')}
                </span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function FaqTab({
  pack,
  locale,
  openFaqId,
  onToggle,
}: {
  pack: CulturalCopyPack;
  locale: LocaleCode;
  openFaqId: string | null;
  onToggle: (id: string) => void;
}) {
  return (
    <div className="divide-y divide-[var(--c-border)]">
      {pack.faqs.map((faq) => {
        const isOpen = openFaqId === faq.id;
        return (
          <div key={faq.id} className="py-4 first:pt-0 last:pb-0">
            <button
              type="button"
              onClick={() => onToggle(faq.id)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 text-left font-sans text-sm font-semibold cursor-pointer"
            >
              <span>{faq.question[locale]}</span>
              <FaChevronDown
                className={`text-xs shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-[var(--c-gold)]' : 'opacity-60'
                }`}
              />
            </button>
            {isOpen && (
              <p className="mt-2.5 font-sans text-xs sm:text-sm leading-relaxed opacity-80">
                {faq.answer[locale]}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
// #endregion

// #region Tabbed Guest Hospitality Hub
/**
 * Clean tabbed guest information suite covering Our Story & Wedding Party,
 * Travel & Hotels, Region-Aware Localized Gifts, and Accordion FAQ.
 */
export default function GuestInfoTabs({ pack, locale }: GuestInfoTabsProps) {
  const [activeTab, setActiveTab] = useState<InfoTabId>('story');
  const [giftRegion, setGiftRegion] = useState<GiftRegion>('local');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    pack.faqs[0]?.id ?? null
  );

  const handleCopy = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  const tabs: { id: InfoTabId; label: string; icon: typeof FaHeart }[] = [
    { id: 'story', label: tr(locale, 'Story & Party', 'ታሪካችን እና ቤተሰብ'), icon: FaHeart },
    { id: 'travel', label: tr(locale, 'Travel', 'ሆቴል እና ጉዞ'), icon: FaHotel },
    { id: 'gifts', label: tr(locale, 'Gifts', 'ስጦታዎች'), icon: FaGift },
    { id: 'faq', label: tr(locale, 'FAQ', 'ጥያቄዎች'), icon: FaQuestionCircle },
  ];

  return (
    <div className="space-y-6">
      <div
        className="flex flex-wrap justify-center gap-2"
        role="tablist"
        aria-label={pack.guestInfoTitle[locale]}
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-sans text-xs font-semibold tracking-[0.12em] uppercase transition-all cursor-pointer ${
                isActive
                  ? 'border-[var(--c-accent)] bg-[var(--c-accent)] text-[var(--c-accent-ink)] shadow-sm'
                  : 'border-[var(--c-border)] bg-[var(--c-surface)] opacity-80 hover:opacity-100'
              }`}
            >
              <Icon className="text-[11px]" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      <div className="rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface)] p-6 sm:p-9">
        {activeTab === 'story' && <StoryPartyTab pack={pack} locale={locale} />}
        {activeTab === 'travel' && (
          <TravelTab
            pack={pack}
            locale={locale}
            copiedId={copiedId}
            onCopy={handleCopy}
          />
        )}
        {activeTab === 'gifts' && (
          <GiftsTab
            pack={pack}
            locale={locale}
            giftRegion={giftRegion}
            copiedId={copiedId}
            onRegionChange={setGiftRegion}
            onCopy={handleCopy}
          />
        )}
        {activeTab === 'faq' && (
          <FaqTab
            pack={pack}
            locale={locale}
            openFaqId={openFaqId}
            onToggle={(id) => setOpenFaqId((prev) => (prev === id ? null : id))}
          />
        )}
      </div>
    </div>
  );
}
// #endregion
