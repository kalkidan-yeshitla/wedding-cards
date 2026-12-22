import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { FaCalendarPlus, FaMapMarkerAlt, FaSlidersH } from 'react-icons/fa';
import CulturalHeaderControls from '../components/CulturalHeaderControls';
import {
  JebenaIcon,
  SefiedWovenRing,
  TiletBorder,
} from '../components/EthiopianMotifs';
import GuestInfoTabs from '../components/cultural/GuestInfoTabs';
import PackageBuilderPanel from '../components/cultural/PackageBuilderPanel';
import PostWeddingShowcase from '../components/cultural/PostWeddingShowcase';
import SmartRsvpSection from '../components/cultural/SmartRsvpSection';
import Footer from '../components/Footer';
import { BUILDER_SECTIONS } from '../config/culturalTemplates';
import { getCopyPack } from '../config/culturalPacks';
import { buildGoogleCalendarUrl } from '../utils/calendar';
import { useLocale } from '../context/useLocale';
import { useColorMode } from '../context/useColorMode';
import {
  formatDualDateLabel,
  getCountdownParts,
  tr,
} from '../utils/ethiopianCalendar';
import type {
  LocaleCode,
  PackageTierId,
} from '../types/cultural';
import type { InvitationConfig } from '../types/invitation';

interface JebenaEssentialTemplateProps {
  config: InvitationConfig;
}

function getSectionsForTier(tier: PackageTierId): string[] {
  return BUILDER_SECTIONS.filter((sec) => sec.includedIn.includes(tier)).map(
    (sec) => sec.id
  );
}

// #region Focused Live Preview Sections
function SelectedSectionsPreview({
  config,
  locale,
  activeTier,
  selectedSections,
  googleCalUrl,
}: {
  config: InvitationConfig;
  locale: LocaleCode;
  activeTier: PackageTierId;
  selectedSections: string[];
  googleCalUrl: string;
}) {
  const pack = getCopyPack(config.id);
  const has = (id: string) => selectedSections.includes(id);
  const showInfoTabs = has('story') || has('gifts') || has('faq');

  return (
    <div className="space-y-8">
      <div className="text-center">
        <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.26em] text-[var(--c-gold)]">
          {tr(locale, 'Live Selected Sections', 'የቀጥታ ቅድመ እይታ')}
        </p>
        <p className="font-sans text-xs opacity-70 mt-1">
          {tr(
            locale,
            `Showing ${selectedSections.length} active section(s) from your selection`,
            `${selectedSections.length} ክፍሎች ተመርጠዋል`
          )}
        </p>
      </div>

      {has('schedule') && (
        <section className="rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface)] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--c-gold)] mb-1">
              {pack.eventsTitle[locale]}
            </p>
            <h3
              className="text-2xl sm:text-3xl mb-1"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {config.eventsSection.map.venueName}
            </h3>
            <p className="font-sans text-xs opacity-75">
              {config.eventsSection.map.address} • {config.countdown.eventReminder}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={config.eventsSection.map.directionsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--c-accent)] px-4 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-wider text-[var(--c-accent-ink)]"
            >
              <FaMapMarkerAlt className="text-[11px]" />
              <span>{tr(locale, 'Directions', 'ካርታ')}</span>
            </a>
            {has('faq') && config.calendarEvent && (
              <a
                href={googleCalUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--c-border)] px-4 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-wider hover:border-[var(--c-gold)]"
              >
                <FaCalendarPlus className="text-[var(--c-gold)]" />
                <span>{tr(locale, 'Calendar', 'ካሌንደር')}</span>
              </a>
            )}
          </div>
        </section>
      )}

      {has('dressCode') && (
        <section className="rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface)] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3
              className="text-2xl mb-1"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {pack.dressCodeTitle[locale]}
            </h3>
            <p className="font-sans text-xs opacity-75 max-w-md">
              {pack.dressCodeNote[locale]}
            </p>
          </div>
          <div className="flex gap-2.5">
            {pack.dressSwatches.map((sw) => (
              <span
                key={sw.name.en}
                title={sw.name[locale]}
                className="w-10 h-10 rounded-full border border-current/20"
                style={{ backgroundColor: sw.hex }}
              />
            ))}
          </div>
        </section>
      )}

      {has('etiquette') && (
        <section className="rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface)] p-6 sm:p-8 space-y-4">
          <h3
            className="text-2xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {pack.etiquetteTitle[locale]}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {pack.subEvents.slice(0, 2).map((ev) => (
              <div
                key={ev.id}
                className="rounded-2xl border border-[var(--c-border)] bg-[var(--c-surface-alt)] p-4"
              >
                <p className="font-sans text-xs font-semibold text-[var(--c-accent)] mb-1">
                  {ev.title[locale]}
                </p>
                <p className="font-sans text-xs leading-relaxed opacity-80">
                  {ev.etiquetteNote[locale]}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {has('rsvp') && (
        <SmartRsvpSection
          pack={pack}
          locale={locale}
          coupleLabel={config.coupleLabel}
          compact={activeTier !== 'premier'}
        />
      )}

      {showInfoTabs && <GuestInfoTabs pack={pack} locale={locale} />}

      {has('guestbook') && (
        <PostWeddingShowcase
          pack={pack}
          locale={locale}
          coupleLabel={config.coupleLabel}
        />
      )}
    </div>
  );
}
// #endregion

// #region Bunna & Linen Studio Template (Essential Card + Live Package Builder)
export default function JebenaEssentialTemplate({
  config,
}: JebenaEssentialTemplateProps) {
  const { locale, setLocale } = useLocale();
  const { mode, toggleMode } = useColorMode();
  const [activeTier, setActiveTier] = useState<PackageTierId>('essential');
  const [selectedSections, setSelectedSections] = useState<string[]>(() =>
    getSectionsForTier('essential')
  );
  const [timeLeft, setTimeLeft] = useState(() =>
    getCountdownParts(config.countdown.targetDate)
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(getCountdownParts(config.countdown.targetDate));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [config.countdown.targetDate]);

  const handleLocale = (next: LocaleCode) => {
    setLocale(next);
  };

  const handleMode = () => {
    toggleMode();
  };

  const handleTierChange = (tier: PackageTierId) => {
    setActiveTier(tier);
    setSelectedSections(getSectionsForTier(tier));
  };

  const handleToggleSection = (sectionId: string) => {
    setSelectedSections((prev) =>
      prev.includes(sectionId)
        ? prev.filter((id) => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  const dualDate = useMemo(
    () => formatDualDateLabel(config.countdown.targetDate, locale),
    [config.countdown.targetDate, locale]
  );

  const cal = config.calendarEvent;
  const googleCalUrl = useMemo(
    () => (cal ? buildGoogleCalendarUrl(cal) : '#'),
    [cal]
  );

  return (
    <div
      className="cultural-theme-jebena min-h-screen bg-[var(--c-bg)] text-[var(--c-ink)] transition-colors duration-300"
      data-mode={mode}
      lang={locale}
    >
      <header className="sticky top-0 z-40 border-b border-[var(--c-border)] bg-[var(--c-bg)]/92 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-15 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <JebenaIcon className="w-6 h-7 text-[var(--c-accent)]" />
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em]">
              {tr(locale, 'Bunna & Package Studio', 'ቡና እና ጥቅል መምረጫ')}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="#package-builder"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[var(--c-accent)] px-3.5 py-1.5 font-sans text-[10px] font-semibold uppercase tracking-wider text-[var(--c-accent-ink)]"
            >
              <FaSlidersH className="text-[10px]" />
              <span>{tr(locale, 'Customize', 'ጥቅል ምረጥ')}</span>
            </a>
            <CulturalHeaderControls
              locale={locale}
              mode={mode}
              onToggleLocale={handleLocale}
              onToggleMode={handleMode}
            />
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-12">
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75 }}
          className="rounded-[2rem] border border-[var(--c-border)] bg-[var(--c-surface)] overflow-hidden shadow-lg grid grid-cols-1 md:grid-cols-12"
        >
          <div className="md:col-span-5 relative min-h-[280px] sm:min-h-[340px]">
            <img
              src={config.backgroundImage}
              alt={config.coupleLabel}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="md:col-span-7 p-7 sm:p-11 flex flex-col justify-between gap-6 relative overflow-hidden">
            <SefiedWovenRing className="pointer-events-none absolute -bottom-16 -right-16 w-52 h-52 text-[var(--c-gold)]/18" />
            <div className="relative z-10 space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--c-gold)]/40 bg-[var(--c-gold)]/10 px-3 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--c-gold)]">
                <span>{tr(locale, `${activeTier.toUpperCase()} PREVIEW`, `${activeTier.toUpperCase()} ቅድመ እይታ`)}</span>
              </div>
              <h1
                className="text-4xl sm:text-6xl leading-[1.02]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {config.hero.signature}
              </h1>
              <p className="font-sans text-xs font-semibold text-[var(--c-accent)]">
                {dualDate.ethiopian} • {dualDate.gregorian}
              </p>
              <p className="font-sans text-sm leading-relaxed opacity-80 max-w-md">
                {tr(
                  locale,
                  'An Ethiopian coffee-ceremony inspired digital card where couples can switch between Essential, Signature, and Premier packages live.',
                  'ከቀላል ዲጂታል ካርድ እስከ ሙሉ ባለብዙ ባህል የሰርግ ድር ገጽ — ደንበኞች የሚፈልጉትን ብቻ እንዲመርጡ የተዘጋጀ ቀጥታ ማሳያ።'
                )}
              </p>
            </div>

            {selectedSections.includes('cover') && (
              <div className="relative z-10 grid grid-cols-4 gap-2 max-w-sm text-center pt-3 border-t border-[var(--c-border)]">
                {[
                  { label: tr(locale, 'Days', 'ቀን'), val: timeLeft.days },
                  { label: tr(locale, 'Hrs', 'ሰዓት'), val: timeLeft.hours },
                  { label: tr(locale, 'Min', 'ደቂቃ'), val: timeLeft.minutes },
                  { label: tr(locale, 'Sec', 'ሰከንድ'), val: timeLeft.seconds },
                ].map((u) => (
                  <div key={u.label}>
                    <div
                      className="text-2xl text-[var(--c-accent)]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {String(u.val).padStart(2, '0')}
                    </div>
                    <div className="font-sans text-[9px] uppercase tracking-widest opacity-65">
                      {u.label}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </motion.section>

        <section id="package-builder" className="scroll-mt-20">
          <PackageBuilderPanel
            locale={locale}
            activeTier={activeTier}
            selectedSections={selectedSections}
            onChangeTier={handleTierChange}
            onToggleSection={handleToggleSection}
          />
        </section>

        <TiletBorder accentClass="text-[var(--c-gold)]" className="opacity-65" />

        <SelectedSectionsPreview
          config={config}
          locale={locale}
          activeTier={activeTier}
          selectedSections={selectedSections}
          googleCalUrl={googleCalUrl}
        />
      </main>

      <Footer
        message={config.footer.message}
        tagline={config.footer.tagline}
        brandName={config.footer.brandName}
        brandUrl={config.footer.brandUrl}
      />
    </div>
  );
}
// #endregion
