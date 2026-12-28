import { useState } from 'react';
import type { FormEvent } from 'react';
import { FaCheck, FaLock, FaPaperPlane, FaUnlock } from 'react-icons/fa';
import { tr } from '../../utils/ethiopianCalendar';
import type {
  CulturalCopyPack,
  CulturalSubEvent,
  DemoHousehold,
  LocaleCode,
  ReminderChannel,
} from '../../types/cultural';

interface SmartRsvpSectionProps {
  pack: CulturalCopyPack;
  locale: LocaleCode;
  coupleLabel: string;
  compact?: boolean;
}

const CHANNELS: { id: ReminderChannel; label: string }[] = [
  { id: 'telegram', label: 'Telegram' },
  { id: 'whatsapp', label: 'WhatsApp' },
  { id: 'sms', label: 'SMS' },
  { id: 'email', label: 'Email' },
];

// #region Helper Functions
function findHousehold(
  households: DemoHousehold[],
  rawCode: string
): DemoHousehold | null {
  const normalized = rawCode.trim().toUpperCase();
  if (!normalized) return null;
  return households.find((item) => item.code === normalized) ?? null;
}

function toggleStringItem(list: string[], id: string): string[] {
  return list.includes(id)
    ? list.filter((item) => item !== id)
    : [...list, id];
}
// #endregion

// #region Focused Subcomponents (keeps cognitive complexity low)
function RsvpConfirmationCard({
  locale,
  guestName,
  coupleLabel,
  attending,
  eventCount,
  guestCount,
  channel,
  onEdit,
}: {
  locale: LocaleCode;
  guestName: string;
  coupleLabel: string;
  attending: 'yes' | 'no';
  eventCount: number;
  guestCount: number;
  channel: ReminderChannel;
  onEdit: () => void;
}) {
  const summaryEn =
    attending === 'yes'
      ? `Confirmed for ${eventCount} event(s) and ${guestCount} guest(s) for ${coupleLabel}. Reminders set via ${channel.toUpperCase()}.`
      : 'We received your decline and appreciate your warm wishes.';
  const summaryAm =
    attending === 'yes'
      ? `ለ ${coupleLabel} ሰርግ ${eventCount} መርሐ ግብሮች እና ${guestCount} እንግዳ(ዎች) ተመዝግቧል። ማስታወሻ በ ${channel.toUpperCase()} ይላካል።`
      : 'መገኘት አለመቻልዎን ተቀብለናል፤ መልካም ምኞትዎን እናደንቃለን።';

  return (
    <div className="rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface)] p-7 sm:p-10 text-center">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--c-accent)] text-[var(--c-accent-ink)]">
        <FaCheck />
      </div>
      <h3
        className="text-2xl sm:text-3xl mb-2"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        {tr(locale, `Thank you, ${guestName}`, `እናመሰግናለን፣ ${guestName}`)}
      </h3>
      <p className="font-sans text-sm opacity-80 max-w-md mx-auto mb-5">
        {tr(locale, summaryEn, summaryAm)}
      </p>
      <p className="font-sans text-[10px] tracking-[0.2em] uppercase opacity-60 mb-6">
        {tr(
          locale,
          'Interactive Demo Preview — No data is sent to a server',
          'ይህ የማሳያ RSVP ነው — ውሂቡ አልተላከም'
        )}
      </p>
      <button
        type="button"
        onClick={onEdit}
        className="rounded-full border border-[var(--c-accent)] px-5 py-2 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[var(--c-accent)] hover:bg-[var(--c-accent)] hover:text-[var(--c-accent-ink)] transition-colors cursor-pointer"
      >
        {tr(locale, 'Edit Response', 'ምላሽዎን ያስተካክሉ')}
      </button>
    </div>
  );
}

function HouseholdLookupCard({
  households,
  locale,
  inviteCode,
  unlockedHousehold,
  codeError,
  onCodeChange,
  onQuickPick,
  onUnlock,
}: {
  households: DemoHousehold[];
  locale: LocaleCode;
  inviteCode: string;
  unlockedHousehold: DemoHousehold | null;
  codeError: string;
  onCodeChange: (value: string) => void;
  onQuickPick: (code: string) => void;
  onUnlock: () => void;
}) {
  return (
    <div className="mb-6 rounded-2xl border border-dashed border-[var(--c-border)] bg-[var(--c-surface-alt)] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
        <span className="inline-flex items-center gap-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--c-gold)]">
          {unlockedHousehold ? <FaUnlock /> : <FaLock />}
          {tr(
            locale,
            'Household Guest List Check (Demo)',
            'የተቆለፈ የእንግዶች ዝርዝር (ማሳያ)'
          )}
        </span>
        <div className="flex flex-wrap gap-1.5">
          {households.map((h) => (
            <button
              key={h.code}
              type="button"
              onClick={() => onQuickPick(h.code)}
              className="rounded-full border border-[var(--c-border)] px-2.5 py-0.5 font-sans text-[10px] uppercase tracking-wider opacity-80 hover:opacity-100 hover:border-[var(--c-gold)] cursor-pointer"
            >
              {h.code}
            </button>
          ))}
        </div>
      </div>
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          value={inviteCode}
          onChange={(e) => onCodeChange(e.target.value)}
          placeholder={tr(
            locale,
            'Enter sample household tag (e.g. ABEBE)',
            'የማሳያ ኮድ ያስገቡ (ምሳሌ፡ ABEBE)'
          )}
          className="flex-1 rounded-xl border border-[var(--c-border)] bg-[var(--c-input)] px-3.5 py-2 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[var(--c-accent)]"
        />
        <button
          type="button"
          onClick={onUnlock}
          className="rounded-xl bg-[var(--c-accent)] px-4 py-2 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--c-accent-ink)] hover:opacity-90 transition-opacity cursor-pointer"
        >
          {tr(locale, 'Lookup', 'ክፈት')}
        </button>
      </div>
      {codeError && (
        <p className="mt-2 font-sans text-xs text-[var(--c-accent)]">
          {codeError}
        </p>
      )}
      {unlockedHousehold && (
        <p className="mt-2 font-sans text-xs opacity-80">
          {tr(
            locale,
            `Unlocked: ${unlockedHousehold.householdName.en} • Up to ${unlockedHousehold.maxGuests} guest(s)`,
            `እንኳን ደህና መጡ ${unlockedHousehold.householdName.am} • እስከ ${unlockedHousehold.maxGuests} እንግዶች`
          )}
        </p>
      )}
    </div>
  );
}

function SubEventsSelector({
  events,
  selectedEvents,
  locale,
  onToggle,
}: {
  events: CulturalSubEvent[];
  selectedEvents: string[];
  locale: LocaleCode;
  onToggle: (id: string) => void;
}) {
  return (
    <div>
      <span className="block font-sans text-[10px] font-semibold uppercase tracking-[0.2em] opacity-75 mb-2">
        {tr(locale, 'Select Events', 'የሚገኙባቸው መርሐ ግብሮች')}
      </span>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {events.map((ev) => {
          const checked = selectedEvents.includes(ev.id);
          const btnClass = checked
            ? 'border-[var(--c-accent)] bg-[var(--c-accent)]/12 font-semibold'
            : 'border-[var(--c-border)] opacity-75 hover:opacity-100';
          const boxClass = checked
            ? 'border-[var(--c-accent)] bg-[var(--c-accent)] text-[var(--c-accent-ink)]'
            : 'border-current/35';
          return (
            <button
              key={ev.id}
              type="button"
              onClick={() => onToggle(ev.id)}
              aria-pressed={checked}
              className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left font-sans text-xs transition-colors cursor-pointer ${btnClass}`}
            >
              <span>{ev.title[locale]}</span>
              <span
                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${boxClass}`}
              >
                {checked && <FaCheck className="text-[9px]" />}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function AttendingDetailsFields({
  pack,
  locale,
  visibleEvents,
  selectedEvents,
  maxGuests,
  guestCount,
  mealId,
  dietaryIds,
  channel,
  songRequest,
  shuttleNeeded,
  compact,
  onToggleEvent,
  onGuestCount,
  onMealChange,
  onToggleDietary,
  onChannelChange,
  onSongChange,
  onShuttleChange,
}: {
  pack: CulturalCopyPack;
  locale: LocaleCode;
  visibleEvents: CulturalSubEvent[];
  selectedEvents: string[];
  maxGuests: number;
  guestCount: number;
  mealId: string;
  dietaryIds: string[];
  channel: ReminderChannel;
  songRequest: string;
  shuttleNeeded: boolean;
  compact: boolean;
  onToggleEvent: (id: string) => void;
  onGuestCount: (count: number) => void;
  onMealChange: (id: string) => void;
  onToggleDietary: (id: string) => void;
  onChannelChange: (channel: ReminderChannel) => void;
  onSongChange: (value: string) => void;
  onShuttleChange: (checked: boolean) => void;
}) {
  return (
    <>
      <SubEventsSelector
        events={visibleEvents}
        selectedEvents={selectedEvents}
        locale={locale}
        onToggle={onToggleEvent}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="block font-sans text-[10px] font-semibold uppercase tracking-[0.2em] opacity-75 mb-1.5">
            {tr(locale, 'Guests', 'የእንግዳ ብዛት')}
          </span>
          <select
            value={guestCount}
            onChange={(e) => onGuestCount(Number(e.target.value))}
            className="w-full rounded-xl border border-[var(--c-border)] bg-[var(--c-input)] px-3.5 py-2.5 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[var(--c-accent)]"
          >
            {Array.from({ length: maxGuests }).map((_, idx) => {
              const count = idx + 1;
              return (
                <option key={count} value={count}>
                  {tr(locale, `${count} Guest(s)`, `${count} እንግዳ`)}
                </option>
              );
            })}
          </select>
        </label>

        <label className="block">
          <span className="block font-sans text-[10px] font-semibold uppercase tracking-[0.2em] opacity-75 mb-1.5">
            {tr(locale, 'Meal Preference', 'የምግብ ምርጫ')}
          </span>
          <select
            value={mealId}
            onChange={(e) => onMealChange(e.target.value)}
            className="w-full rounded-xl border border-[var(--c-border)] bg-[var(--c-input)] px-3.5 py-2.5 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[var(--c-accent)]"
          >
            {pack.mealOptions.map((meal) => (
              <option key={meal.id} value={meal.id}>
                {meal.label[locale]}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div>
        <span className="block font-sans text-[10px] font-semibold uppercase tracking-[0.2em] opacity-75 mb-2">
          {tr(locale, 'Dietary Needs', 'ልዩ የምግብ ፍላጎት')}
        </span>
        <div className="flex flex-wrap gap-2">
          {pack.dietaryTags.map((tag) => {
            const active = dietaryIds.includes(tag.id);
            const tagClass = active
              ? 'border-[var(--c-gold)] bg-[var(--c-gold)] text-[#1a1410] font-semibold'
              : 'border-[var(--c-border)] opacity-80 hover:opacity-100';
            return (
              <button
                key={tag.id}
                type="button"
                onClick={() => onToggleDietary(tag.id)}
                aria-pressed={active}
                className={`rounded-full border px-3 py-1 font-sans text-[11px] transition-colors cursor-pointer ${tagClass}`}
              >
                {tag.label[locale]}
              </button>
            );
          })}
        </div>
      </div>

      {!compact && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
          <label className="block">
            <span className="block font-sans text-[10px] font-semibold uppercase tracking-[0.2em] opacity-75 mb-1.5">
              {tr(locale, 'Song Request for DJ', 'የDJ ዘፈን ጥያቄ')}
            </span>
            <input
              type="text"
              value={songRequest}
              onChange={(e) => onSongChange(e.target.value)}
              placeholder={tr(locale, 'Track or artist name...', 'የሚወዱትን ዘፈን ይጻፉ...')}
              className="w-full rounded-xl border border-[var(--c-border)] bg-[var(--c-input)] px-3.5 py-2.5 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[var(--c-accent)]"
            />
          </label>

          <label className="flex items-center gap-3 rounded-xl border border-[var(--c-border)] bg-[var(--c-surface-alt)] px-4 py-3 cursor-pointer">
            <input
              type="checkbox"
              checked={shuttleNeeded}
              onChange={(e) => onShuttleChange(e.target.checked)}
              className="h-4 w-4 accent-[var(--c-accent)]"
            />
            <span className="font-sans text-xs">
              {tr(
                locale,
                'Reserve hotel shuttle seat',
                'ከሆቴሉ የትራንስፖርት አገልግሎት እፈልጋለሁ'
              )}
            </span>
          </label>
        </div>
      )}

      <div>
        <span className="block font-sans text-[10px] font-semibold uppercase tracking-[0.2em] opacity-75 mb-2">
          {tr(locale, 'Preferred Reminder Channel', 'ማስታወሻ በምን ይላክልዎት?')}
        </span>
        <div className="flex flex-wrap gap-2">
          {CHANNELS.map((ch) => {
            const chClass =
              channel === ch.id
                ? 'border-[var(--c-accent)] bg-[var(--c-accent)] text-[var(--c-accent-ink)]'
                : 'border-[var(--c-border)] opacity-75 hover:opacity-100';
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => onChannelChange(ch.id)}
                aria-pressed={channel === ch.id}
                className={`rounded-full border px-3.5 py-1.5 font-sans text-[11px] font-medium transition-colors cursor-pointer ${chClass}`}
              >
                {ch.label}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}
// #endregion

// #region Interactive Smart RSVP Component
/**
 * Full-package interactive RSVP supporting locked demo households, sub-event
 * acceptance, meal/dietary selections, song requests, and reminder channels.
 */
export default function SmartRsvpSection({
  pack,
  locale,
  coupleLabel,
  compact = false,
}: SmartRsvpSectionProps) {
  const [inviteCode, setInviteCode] = useState('');
  const [unlockedHousehold, setUnlockedHousehold] =
    useState<DemoHousehold | null>(null);
  const [codeError, setCodeError] = useState('');
  const [guestName, setGuestName] = useState('');
  const [selectedEvents, setSelectedEvents] = useState<string[]>(() =>
    pack.subEvents.map((ev) => ev.id)
  );
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [guestCount, setGuestCount] = useState(1);
  const [mealId, setMealId] = useState(pack.mealOptions[0]?.id ?? '');
  const [dietaryIds, setDietaryIds] = useState<string[]>([]);
  const [channel, setChannel] = useState<ReminderChannel>('telegram');
  const [shuttleNeeded, setShuttleNeeded] = useState(false);
  const [songRequest, setSongRequest] = useState('');
  const [note, setNote] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const maxGuests = unlockedHousehold?.maxGuests ?? 4;

  const handleUnlock = () => {
    const match = findHousehold(pack.demoHouseholds, inviteCode);
    if (!match) {
      setCodeError(
        tr(
          locale,
          'Code not found. Try one of the sample household tags below.',
          'ኮዱ አልተገኘም። ከታች ካሉት ማሳያ ኮዶች አንዱን ይሞክሩ።'
        )
      );
      return;
    }
    setUnlockedHousehold(match);
    setGuestName(match.householdName[locale]);
    setSelectedEvents(match.allowedEventIds);
    setGuestCount(1);
    setCodeError('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) return;
    setSubmitted(true);
  };

  const visibleEvents = unlockedHousehold
    ? pack.subEvents.filter((ev) =>
        unlockedHousehold.allowedEventIds.includes(ev.id)
      )
    : pack.subEvents;

  if (submitted) {
    return (
      <RsvpConfirmationCard
        locale={locale}
        guestName={guestName}
        coupleLabel={coupleLabel}
        attending={attending}
        eventCount={selectedEvents.length}
        guestCount={guestCount}
        channel={channel}
        onEdit={() => setSubmitted(false)}
      />
    );
  }

  return (
    <div className="rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface)] p-6 sm:p-9 shadow-sm">
      <HouseholdLookupCard
        households={pack.demoHouseholds}
        locale={locale}
        inviteCode={inviteCode}
        unlockedHousehold={unlockedHousehold}
        codeError={codeError}
        onCodeChange={setInviteCode}
        onQuickPick={(code) => {
          setInviteCode(code);
          setCodeError('');
        }}
        onUnlock={handleUnlock}
      />

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="block">
            <span className="block font-sans text-[10px] font-semibold uppercase tracking-[0.2em] opacity-75 mb-1.5">
              {tr(locale, 'Full Name *', 'ሙሉ ስም *')}
            </span>
            <input
              type="text"
              required
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder={tr(locale, 'Your full name', 'ስምዎን ያስገቡ')}
              className="w-full rounded-xl border border-[var(--c-border)] bg-[var(--c-input)] px-3.5 py-2.5 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[var(--c-accent)]"
            />
          </label>

          <div>
            <span className="block font-sans text-[10px] font-semibold uppercase tracking-[0.2em] opacity-75 mb-1.5">
              {tr(locale, 'Attendance', 'ምላሽ')}
            </span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setAttending('yes')}
                className={`rounded-xl border py-2.5 font-sans text-xs font-semibold transition-colors cursor-pointer ${
                  attending === 'yes'
                    ? 'border-[var(--c-accent)] bg-[var(--c-accent)] text-[var(--c-accent-ink)]'
                    : 'border-[var(--c-border)] hover:border-[var(--c-accent)]'
                }`}
              >
                {tr(locale, 'Attending', 'እገኛለሁ')}
              </button>
              <button
                type="button"
                onClick={() => setAttending('no')}
                className={`rounded-xl border py-2.5 font-sans text-xs font-semibold transition-colors cursor-pointer ${
                  attending === 'no'
                    ? 'border-[var(--c-ink)] bg-[var(--c-ink)] text-[var(--c-bg)]'
                    : 'border-[var(--c-border)] hover:border-[var(--c-ink)]'
                }`}
              >
                {tr(locale, 'Decline', 'አልችልም')}
              </button>
            </div>
          </div>
        </div>

        {attending === 'yes' && (
          <AttendingDetailsFields
            pack={pack}
            locale={locale}
            visibleEvents={visibleEvents}
            selectedEvents={selectedEvents}
            maxGuests={maxGuests}
            guestCount={guestCount}
            mealId={mealId}
            dietaryIds={dietaryIds}
            channel={channel}
            songRequest={songRequest}
            shuttleNeeded={shuttleNeeded}
            compact={compact}
            onToggleEvent={(id) =>
              setSelectedEvents((prev) => toggleStringItem(prev, id))
            }
            onGuestCount={setGuestCount}
            onMealChange={setMealId}
            onToggleDietary={(id) =>
              setDietaryIds((prev) => toggleStringItem(prev, id))
            }
            onChannelChange={setChannel}
            onSongChange={setSongRequest}
            onShuttleChange={setShuttleNeeded}
          />
        )}

        <label className="block">
          <span className="block font-sans text-[10px] font-semibold uppercase tracking-[0.2em] opacity-75 mb-1.5">
            {tr(locale, 'Note to Couple (Optional)', 'መልዕክት ለሙሽሮቹ (አማራጭ)')}
          </span>
          <textarea
            rows={2}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={tr(
              locale,
              'Share a warm wish or special note...',
              'መልካም ምኞትዎን ወይም ልዩ ማስታወሻ ይጻፉ...'
            )}
            className="w-full rounded-xl border border-[var(--c-border)] bg-[var(--c-input)] px-3.5 py-2.5 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[var(--c-accent)] resize-none"
          />
        </label>

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--c-accent)] py-3.5 font-sans text-xs font-semibold uppercase tracking-[0.22em] text-[var(--c-accent-ink)] hover:opacity-92 transition-opacity cursor-pointer"
        >
          <FaPaperPlane className="text-xs" />
          <span>{tr(locale, 'Confirm RSVP', 'ምላሽዎን ያረጋግጡ')}</span>
        </button>
      </form>
    </div>
  );
}
// #endregion
