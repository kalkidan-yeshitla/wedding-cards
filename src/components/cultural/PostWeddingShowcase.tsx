import { useState } from 'react';
import type { FormEvent } from 'react';
import { FaCamera, FaCommentDots, FaHeart, FaPaperPlane } from 'react-icons/fa';
import { DecorativeQrCard } from '../EthiopianMotifs';
import { tr } from '../../utils/ethiopianCalendar';
import type {
  CulturalCopyPack,
  CulturalGuestbookWish,
  LocaleCode,
} from '../../types/cultural';

type PostTabId = 'guestbook' | 'album' | 'thankyou';

interface PostWeddingShowcaseProps {
  pack: CulturalCopyPack;
  locale: LocaleCode;
  coupleLabel: string;
}

// #region Focused Post-Wedding Tab Panels
function GuestbookPanel({
  locale,
  wishes,
  author,
  message,
  onAuthorChange,
  onMessageChange,
  onSubmit,
}: {
  locale: LocaleCode;
  wishes: CulturalGuestbookWish[];
  author: string;
  message: string;
  onAuthorChange: (val: string) => void;
  onMessageChange: (val: string) => void;
  onSubmit: (e: FormEvent) => void;
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <form
        onSubmit={onSubmit}
        className="lg:col-span-5 space-y-3 rounded-2xl border border-[var(--c-border)] bg-[var(--c-surface-alt)] p-5"
      >
        <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--c-gold)]">
          {tr(locale, 'Leave a Blessing', 'መልካም ምኞት ይጻፉ')}
        </p>
        <input
          type="text"
          required
          value={author}
          onChange={(e) => onAuthorChange(e.target.value)}
          placeholder={tr(locale, 'Your name', 'ስምዎ')}
          className="w-full rounded-xl border border-[var(--c-border)] bg-[var(--c-input)] px-3.5 py-2.5 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[var(--c-accent)]"
        />
        <textarea
          rows={3}
          required
          value={message}
          onChange={(e) => onMessageChange(e.target.value)}
          placeholder={tr(
            locale,
            'Write your wishes for the couple...',
            'ለሙሽሮቹ ያለዎትን ምርቃት ይጻፉ...'
          )}
          className="w-full rounded-xl border border-[var(--c-border)] bg-[var(--c-input)] px-3.5 py-2.5 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[var(--c-accent)] resize-none"
        />
        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--c-accent)] py-2.5 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[var(--c-accent-ink)] cursor-pointer hover:opacity-90"
        >
          <FaPaperPlane className="text-[11px]" />
          <span>{tr(locale, 'Post Wish (Demo)', 'መልዕክት አኑር')}</span>
        </button>
      </form>

      <div className="lg:col-span-7 space-y-3 max-h-72 overflow-y-auto pr-1">
        {wishes.map((wish) => (
          <div
            key={wish.id}
            className="rounded-2xl border border-[var(--c-border)] bg-[var(--c-surface-alt)] p-4"
          >
            <div className="flex items-baseline justify-between gap-2 mb-1.5">
              <span className="font-sans text-xs font-semibold">
                {wish.author}
              </span>
              <span className="font-sans text-[10px] opacity-60">
                {wish.timestampLabel[locale]}
              </span>
            </div>
            <p className="font-sans text-xs leading-relaxed opacity-85 mb-1.5">
              {wish.message[locale]}
            </p>
            <p className="font-sans text-[10px] uppercase tracking-wider text-[var(--c-gold)]">
              {wish.relation[locale]}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function AlbumPanel({
  locale,
  coupleLabel,
}: {
  locale: LocaleCode;
  coupleLabel: string;
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
      <div className="md:col-span-7 space-y-3">
        <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--c-gold)]">
          {tr(locale, 'Candid Guest Photo Wall', 'የእንግዶች የጋራ ፎቶ አልበም')}
        </p>
        <h4
          className="text-2xl sm:text-3xl"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {tr(
            locale,
            'Collect every table photo in one album',
            'የሰርጉን ፎቶዎች በአንድ ቦታ ያጋሩ'
          )}
        </h4>
        <p className="font-sans text-sm opacity-80 leading-relaxed">
          {tr(
            locale,
            'Guests scan the branded table QR code during the reception and Melse to drop candid photos straight into your shared wedding album.',
            'እንግዶች በጠረጴዛ ላይ ያለውን QR ኮድ በመቃኘት ያነሷቸውን ፎቶዎች ወደ አንድ የጋራ አልበም በቀላሉ መላክ ይችላሉ።'
          )}
        </p>
        <div className="grid grid-cols-3 gap-2 pt-2">
          {['/demo/classic/g1.jpg', '/demo/classic/g2.jpg', '/demo/editorial/s1.jpg'].map(
            (src) => (
              <div
                key={src}
                className="aspect-square overflow-hidden rounded-xl border border-[var(--c-border)]"
              >
                <img
                  src={src}
                  alt={coupleLabel}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            )
          )}
        </div>
      </div>
      <div className="md:col-span-5 flex justify-center">
        <DecorativeQrCard
          seed={`album-${coupleLabel}`}
          label={tr(locale, 'Scan for Album', 'ፎቶ ለመላክ ይቃኙ')}
          sublabel={tr(locale, 'Print-ready QR preview', 'የማሳያ QR ቅርጽ')}
          className="bg-[var(--c-surface-alt)]"
        />
      </div>
    </div>
  );
}

function ThankYouPanel({
  pack,
  locale,
  coupleLabel,
}: {
  pack: CulturalCopyPack;
  locale: LocaleCode;
  coupleLabel: string;
}) {
  return (
    <div className="mx-auto max-w-lg rounded-2xl border border-[var(--c-gold)]/45 bg-[var(--c-surface-alt)] p-8 text-center">
      <FaHeart className="mx-auto text-xl text-[var(--c-accent)] mb-4" />
      <h4
        className="text-3xl mb-3"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        {pack.thankYouTitle[locale]}
      </h4>
      <p className="font-sans text-sm leading-relaxed opacity-85 mb-5">
        {pack.thankYouMessage[locale]}
      </p>
      <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--c-gold)]">
        — {coupleLabel}
      </p>
    </div>
  );
}
// #endregion

// #region Post-Wedding Hub (Guestbook, Shared Album & Thank-You Preview)
export default function PostWeddingShowcase({
  pack,
  locale,
  coupleLabel,
}: PostWeddingShowcaseProps) {
  const [tab, setTab] = useState<PostTabId>('guestbook');
  const [wishes, setWishes] = useState<CulturalGuestbookWish[]>(
    pack.initialWishes
  );
  const [author, setAuthor] = useState('');
  const [message, setMessage] = useState('');

  const handleAddWish = (e: FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !message.trim()) return;
    const nextWish: CulturalGuestbookWish = {
      id: `local-${Date.now()}`,
      author: author.trim(),
      relation: { en: 'Wedding Guest', am: 'የሰርግ እንግዳ' },
      message: { en: message.trim(), am: message.trim() },
      timestampLabel: { en: 'Just now', am: 'አሁን' },
    };
    setWishes((prev) => [nextWish, ...prev]);
    setAuthor('');
    setMessage('');
  };

  const tabs: { id: PostTabId; label: string; icon: typeof FaHeart }[] = [
    { id: 'guestbook', label: tr(locale, 'Guestbook', 'የእንግዳ መዝገብ'), icon: FaCommentDots },
    { id: 'album', label: tr(locale, 'Photo Album', 'የጋራ አልበም'), icon: FaCamera },
    { id: 'thankyou', label: tr(locale, 'Thank-You Card', 'የምስጋና ካርድ'), icon: FaHeart },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap justify-center gap-2">
        {tabs.map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              aria-pressed={active}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-sans text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                active
                  ? 'border-[var(--c-accent)] bg-[var(--c-accent)] text-[var(--c-accent-ink)]'
                  : 'border-[var(--c-border)] bg-[var(--c-surface)] opacity-80 hover:opacity-100'
              }`}
            >
              <Icon className="text-[11px]" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      <div className="rounded-3xl border border-[var(--c-border)] bg-[var(--c-surface)] p-6 sm:p-9">
        {tab === 'guestbook' && (
          <GuestbookPanel
            locale={locale}
            wishes={wishes}
            author={author}
            message={message}
            onAuthorChange={setAuthor}
            onMessageChange={setMessage}
            onSubmit={handleAddWish}
          />
        )}
        {tab === 'album' && (
          <AlbumPanel locale={locale} coupleLabel={coupleLabel} />
        )}
        {tab === 'thankyou' && (
          <ThankYouPanel
            pack={pack}
            locale={locale}
            coupleLabel={coupleLabel}
          />
        )}
      </div>
    </div>
  );
}
// #endregion
