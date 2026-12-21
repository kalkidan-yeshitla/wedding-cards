import { useState } from 'react';
import type { FormEvent } from 'react';
import { FaCheck, FaMusic, FaPaperPlane } from 'react-icons/fa';
import { tr } from '../../utils/ethiopianCalendar';
import type { LocaleCode } from '../../types/cultural';
import type { BridalDataPack } from '../../config/bridalShowerTemplates';

interface BridalRsvpAndGamesProps {
  data: BridalDataPack;
  locale: LocaleCode;
  brideName: string;
  showWishes?: boolean;
}

// #region Focused Confirmation Subcomponent
function BridalConfirmation({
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
  const msgEn =
    attending === 'yes'
      ? 'We cannot wait to laugh, sing, and celebrate together!'
      : 'Thank you for letting us know — we will share your sweet wish with the bride!';
  const msgAm =
    attending === 'yes'
      ? 'አብረን ለመሳቅ፣ ለመጫወት እና ለማክበር በጉጉት እንጠብቃለን!'
      : 'መልዕክትሽን ተቀብለናል — ጣፋጭ ምኞትሽን ለሙሽሪት እናደርሳለን!';

  return (
    <div className="rounded-2xl border border-[var(--c-border)] bg-[var(--c-surface-alt)] p-7 text-center">
      <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-[var(--c-accent)] text-[var(--c-accent-ink)]">
        <FaCheck />
      </div>
      <h4 className="text-2xl mb-1.5" style={{ fontFamily: 'var(--font-display)' }}>
        {tr(locale, `Thank you, ${name}`, `እናመሰግናለን፣ ${name}`)}
      </h4>
      <p className="font-sans text-xs opacity-80 mb-4">{tr(locale, msgEn, msgAm)}</p>
      <button
        type="button"
        onClick={onReset}
        className="rounded-full border border-[var(--c-accent)] px-4 py-1.5 font-sans text-[11px] font-semibold uppercase tracking-wider text-[var(--c-accent)] cursor-pointer"
      >
        {tr(locale, 'Update RSVP', 'ምላሽሽን አስተካክይ')}
      </button>
    </div>
  );
}
// #endregion

// #region Bridal Shower RSVP, Advice Card & Song Request Wall
export default function BridalRsvpAndGames({
  data,
  locale,
  brideName,
  showWishes = true,
}: BridalRsvpAndGamesProps) {
  const [name, setName] = useState('');
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [song, setSong] = useState('');
  const [advice, setAdvice] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [wishes, setWishes] = useState(data.wishes);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    if (advice.trim() || song.trim()) {
      const combined = song.trim()
        ? `${advice.trim()} ♫ ${song.trim()}`.trim()
        : advice.trim();
      setWishes((prev) => [
        {
          id: `bs-${Date.now()}`,
          author: name.trim(),
          message: { en: combined, am: combined },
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
          {tr(locale, 'RSVP • Advice & Playlist', 'RSVP • ምክር እና ዘፈን')}
        </p>
        <h3 className="text-3xl sm:text-4xl" style={{ fontFamily: 'var(--font-display)' }}>
          {tr(locale, `Celebrate With ${brideName}`, `ከ${brideName} ጋር አክብሩ`)}
        </h3>
      </div>

      {submitted ? (
        <BridalConfirmation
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
              placeholder={tr(locale, 'Your name *', 'ስምሽ *')}
              className="rounded-xl border border-[var(--c-border)] bg-[var(--c-input)] px-3.5 py-2.5 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[var(--c-accent)]"
            />
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setAttending('yes')}
                className={`rounded-xl border py-2.5 font-sans text-xs font-semibold cursor-pointer ${yesClass}`}
              >
                {tr(locale, 'Joining!', 'እገኛለሁ!')}
              </button>
              <button
                type="button"
                onClick={() => setAttending('no')}
                className={`rounded-xl border py-2.5 font-sans text-xs font-semibold cursor-pointer ${noClass}`}
              >
                {tr(locale, 'Sending Love', 'በፍቅር አልችልም')}
              </button>
            </div>
          </div>

          <div className="relative">
            <FaMusic className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-[var(--c-gold)]" />
            <input
              type="text"
              value={song}
              onChange={(e) => setSong(e.target.value)}
              placeholder={tr(locale, 'Song request for the party (optional)', 'የዘፈን / ጨዋታ ጥያቄ (አማራጭ)')}
              className="w-full rounded-xl border border-[var(--c-border)] bg-[var(--c-input)] pl-9 pr-3.5 py-2.5 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[var(--c-accent)]"
            />
          </div>

          <textarea
            rows={2}
            value={advice}
            onChange={(e) => setAdvice(e.target.value)}
            placeholder={data.advicePrompt[locale]}
            className="w-full rounded-xl border border-[var(--c-border)] bg-[var(--c-input)] px-3.5 py-2.5 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[var(--c-accent)] resize-none"
          />

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--c-accent)] py-3 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[var(--c-accent-ink)] cursor-pointer hover:opacity-92"
          >
            <FaPaperPlane className="text-xs" />
            <span>{tr(locale, 'Send RSVP & Wish', 'ምላሽ እና ምኞት ላኪ')}</span>
          </button>
        </form>
      )}

      {showWishes && wishes.length > 0 && (
        <div className="pt-5 border-t border-[var(--c-border)] space-y-2.5">
          <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--c-gold)]">
            {tr(locale, 'Wishes & Advice Wall', 'የምኞት እና ምክር ግድግዳ')}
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
