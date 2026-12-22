import { useState } from 'react';
import type { FormEvent } from 'react';
import { FaCheck, FaPaperPlane } from 'react-icons/fa';
import { tr } from '../../utils/ethiopianCalendar';
import type { LocaleCode } from '../../types/cultural';
import type { GradDataPack } from '../../config/graduationTemplates';

interface GradRsvpAndWishesProps {
  data: GradDataPack;
  locale: LocaleCode;
  graduateName: string;
  showWishes?: boolean;
}

// #region Focused Subcomponents
function GradConfirmation({
  locale,
  name,
  attending,
  onReset,
}: {
  locale: LocaleCode;
  name: string;
  attending: 'yes' | 'no';
  onReset: () => void;
}) {
  const noteEn =
    attending === 'yes'
      ? 'We cannot wait to celebrate this milestone with you!'
      : 'Thank you for letting us know — your warm wishes mean so much.';
  const noteAm =
    attending === 'yes'
      ? 'ይህን ታላቅ ቀን አብረን ለማክበር በጉጉት እንጠብቃለን!'
      : 'መልዕክትዎን ተቀብለናል — መልካም ምኞትዎ ትልቅ ትርጉም አለው።';

  return (
    <div className="rounded-2xl border border-[var(--c-border)] bg-[var(--c-surface-alt)] p-7 text-center">
      <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-[var(--c-accent)] text-[var(--c-accent-ink)]">
        <FaCheck />
      </div>
      <h4 className="text-2xl mb-1.5" style={{ fontFamily: 'var(--font-display)' }}>
        {tr(locale, `Thank you, ${name}`, `እናመሰግናለን፣ ${name}`)}
      </h4>
      <p className="font-sans text-xs opacity-80 mb-4">{tr(locale, noteEn, noteAm)}</p>
      <button
        type="button"
        onClick={onReset}
        className="rounded-full border border-[var(--c-accent)] px-4 py-1.5 font-sans text-[11px] font-semibold uppercase tracking-wider text-[var(--c-accent)] cursor-pointer"
      >
        {tr(locale, 'Update RSVP', 'ምላሽዎን ያስተካክሉ')}
      </button>
    </div>
  );
}
// #endregion

// #region Reusable Graduation RSVP & Wishes Card
export default function GradRsvpAndWishes({
  data,
  locale,
  graduateName,
  showWishes = true,
}: GradRsvpAndWishesProps) {
  const [name, setName] = useState('');
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [guests, setGuests] = useState('1');
  const [note, setNote] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [wishes, setWishes] = useState(data.wishes);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    if (note.trim()) {
      setWishes((prev) => [
        {
          id: `local-${Date.now()}`,
          author: name.trim(),
          message: { en: note.trim(), am: note.trim() },
        },
        ...prev,
      ]);
    }
    setSubmitted(true);
  };

  const yesClass =
    attending === 'yes'
      ? 'border-[var(--c-accent)] bg-[var(--c-accent)] text-[var(--c-accent-ink)]'
      : 'border-[var(--c-border)] opacity-75';
  const noClass =
    attending === 'no'
      ? 'border-[var(--c-ink)] bg-[var(--c-ink)] text-[var(--c-bg)]'
      : 'border-[var(--c-border)] opacity-75';

  return (
    <div className="rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface)] p-6 sm:p-8 space-y-6">
      <div className="text-center">
        <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.26em] text-[var(--c-gold)] mb-1">
          {tr(locale, 'RSVP & Congratulations', 'RSVP እና የእንኳን ደስ አለህ/ሽ መልዕክት')}
        </p>
        <h3 className="text-3xl sm:text-4xl" style={{ fontFamily: 'var(--font-display)' }}>
          {tr(locale, `Celebrate With ${graduateName}`, `ከ${graduateName} ጋር ያክብሩ`)}
        </h3>
      </div>

      {submitted ? (
        <GradConfirmation
          locale={locale}
          name={name}
          attending={attending}
          onReset={() => setSubmitted(false)}
        />
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={tr(locale, 'Your full name *', 'ሙሉ ስምዎ *')}
              className="rounded-xl border border-[var(--c-border)] bg-[var(--c-input)] px-3.5 py-2.5 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[var(--c-accent)]"
            />
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setAttending('yes')}
                className={`rounded-xl border py-2.5 font-sans text-xs font-semibold cursor-pointer ${yesClass}`}
              >
                {tr(locale, 'Attending', 'እገኛለሁ')}
              </button>
              <button
                type="button"
                onClick={() => setAttending('no')}
                className={`rounded-xl border py-2.5 font-sans text-xs font-semibold cursor-pointer ${noClass}`}
              >
                {tr(locale, 'Cannot Make It', 'አልችልም')}
              </button>
            </div>
          </div>

          {attending === 'yes' && (
            <select
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="w-full sm:w-48 rounded-xl border border-[var(--c-border)] bg-[var(--c-input)] px-3.5 py-2.5 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[var(--c-accent)]"
            >
              <option value="1">{tr(locale, '1 Guest', '1 እንግዳ')}</option>
              <option value="2">{tr(locale, '2 Guests', '2 እንግዶች')}</option>
              <option value="3">{tr(locale, '3 Guests', '3 እንግዶች')}</option>
              <option value="4">{tr(locale, '4 Guests', '4 እንግዶች')}</option>
            </select>
          )}

          <textarea
            rows={2}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={tr(
              locale,
              'Leave a congratulatory note (optional)...',
              'የእንኳን ደስ አለህ/ሽ መልዕክት ይተዉ (አማራጭ)...'
            )}
            className="w-full rounded-xl border border-[var(--c-border)] bg-[var(--c-input)] px-3.5 py-2.5 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[var(--c-accent)] resize-none"
          />

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--c-accent)] py-3 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[var(--c-accent-ink)] cursor-pointer hover:opacity-92"
          >
            <FaPaperPlane className="text-xs" />
            <span>{tr(locale, 'Send RSVP & Wish', 'ምላሽ እና ምኞት ላክ')}</span>
          </button>
        </form>
      )}

      {showWishes && wishes.length > 0 && (
        <div className="pt-5 border-t border-[var(--c-border)] space-y-2.5">
          <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--c-gold)]">
            {tr(locale, 'Congratulations Wall', 'የምርቃት እና ምኞት ግድግዳ')}
          </p>
          {wishes.map((w) => (
            <div
              key={w.id}
              className="rounded-xl border border-[var(--c-border)] bg-[var(--c-surface-alt)] px-4 py-3"
            >
              <p className="font-sans text-xs font-semibold mb-0.5">{w.author}</p>
              <p className="font-sans text-xs opacity-80 leading-relaxed">{w.message[locale]}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
// #endregion
