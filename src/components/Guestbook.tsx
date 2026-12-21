// src/components/Guestbook.tsx
import { useState, useRef } from 'react';
import type { FormEvent, ChangeEvent, DragEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FaFeatherAlt, FaHeart, FaCheck, FaCamera, FaTimes, FaImage } from 'react-icons/fa';
import { useLocale } from '../context/useLocale';
import { UI_COPY, pickText } from '../config/locales/uiCopy';

interface GuestbookProps {
  heading?: string;
  subtitle?: string;
  deliveryLabel?: string;
  coupleLabel: string;
  quickWishes: string[];
  apiEndpoint?: string;
  allowPhotos?: boolean;
}

// Downscale/compress photos in browser before uploading
async function compressImage(file: File, maxDimension = 1920, quality = 0.85): Promise<Blob> {
  return new Promise((resolve) => {
    if (!file.type.startsWith('image/')) {
      resolve(file);
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDimension || height > maxDimension) {
          if (width > height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(file);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        canvas.toBlob(
          (blob) => resolve(blob || file),
          'image/jpeg',
          quality
        );
      };
      img.onerror = () => resolve(file);
      img.src = e.target?.result as string;
    };
    reader.onerror = () => resolve(file);
    reader.readAsDataURL(file);
  });
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export default function Guestbook({
  heading = 'The Guestbook',
  subtitle,
  deliveryLabel,
  coupleLabel,
  quickWishes,
  apiEndpoint = '/api/guestbook',
  allowPhotos = true,
}: GuestbookProps) {
  const { locale } = useLocale();
  const [name, setName] = useState('');
  const [text, setText] = useState('');
  const [photo, setPhoto] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePhotoSelect = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrorMessage(pickText(UI_COPY.guestbook.invalidImage, locale));
      return;
    }
    setErrorMessage(null);
    if (photoPreview) URL.revokeObjectURL(photoPreview);
    setPhoto(file);
    setPhotoPreview(URL.createObjectURL(file));
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    handlePhotoSelect(e.target.files?.[0]);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    handlePhotoSelect(e.dataTransfer.files?.[0]);
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const removePhoto = () => {
    if (photoPreview) URL.revokeObjectURL(photoPreview);
    setPhoto(null);
    setPhotoPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const sendViaServerlessApi = async (
    guestName: string,
    guestMessage: string,
    compressedPhoto: Blob | null,
    fileName: string
  ): Promise<boolean> => {
    try {
      let response: Response;
      if (compressedPhoto) {
        const formData = new FormData();
        formData.append('name', guestName);
        formData.append('message', guestMessage);
        formData.append('couple', coupleLabel);
        formData.append('photo', compressedPhoto, fileName);
        response = await fetch(apiEndpoint, { method: 'POST', body: formData });
      } else {
        response = await fetch(apiEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: guestName,
            message: guestMessage,
            couple: coupleLabel,
          }),
        });
      }
      return response.ok;
    } catch {
      return false;
    }
  };

  // Legacy client-side fallback for local testing only.
  // For production client sites, keep TELEGRAM_BOT_TOKEN server-side in /api/guestbook.
  const sendDirectToTelegramDev = async (
    guestName: string,
    guestMessage: string,
    compressedPhoto: Blob | null,
    fileName: string
  ) => {
    const botToken = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
    const chatId = import.meta.env.VITE_TELEGRAM_CHAT_ID;
    if (!botToken || !chatId || botToken.includes('YOUR_')) return;

    const dateStr = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    if (compressedPhoto) {
      let caption = `💍 <b>New Wedding Wish &amp; Photo for ${escapeHtml(coupleLabel)}!</b>\n\n👤 <b>From:</b> ${escapeHtml(guestName)}`;
      if (guestMessage) {
        caption += `\n💌 <b>Message:</b>\n<i>"${escapeHtml(guestMessage)}"</i>`;
      }
      caption += `\n\n📅 <b>Sent:</b> ${dateStr}`;

      const isCaptionTooLong = caption.length > 1000;
      const photoCaption = isCaptionTooLong
        ? `💍 <b>Photo for ${escapeHtml(coupleLabel)}!</b>\n👤 <b>From:</b> ${escapeHtml(guestName)}\n📅 <b>Sent:</b> ${dateStr}`
        : caption;

      const formData = new FormData();
      formData.append('chat_id', chatId);
      formData.append('photo', compressedPhoto, fileName);
      formData.append('caption', photoCaption);
      formData.append('parse_mode', 'HTML');

      await fetch(`https://api.telegram.org/bot${botToken}/sendPhoto`, {
        method: 'POST',
        body: formData,
      });

      if (isCaptionTooLong && guestMessage) {
        await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: chatId,
            text: `💌 <b>Full Message from ${escapeHtml(guestName)}:</b>\n\n<i>"${escapeHtml(guestMessage)}"</i>`,
            parse_mode: 'HTML',
          }),
        });
      }
    } else {
      const htmlText = `💍 <b>New Wedding Wish for ${escapeHtml(coupleLabel)}!</b>\n\n👤 <b>From:</b> ${escapeHtml(guestName)}\n💌 <b>Message:</b>\n<i>"${escapeHtml(guestMessage)}"</i>\n\n📅 <b>Sent:</b> ${dateStr}`;
      await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: htmlText,
          parse_mode: 'HTML',
        }),
      });
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || (!text.trim() && !photo) || isSending) return;

    setIsSending(true);
    setErrorMessage(null);

    const guestName = name.trim();
    const guestMessage = text.trim();
    const compressedPhoto = photo ? await compressImage(photo) : null;
    const fileName = photo?.name || 'wedding_photo.jpg';

    // Prefer secure serverless endpoint; fall back only if local dev env vars exist
    const sentViaApi = await sendViaServerlessApi(
      guestName,
      guestMessage,
      compressedPhoto,
      fileName
    );
    if (!sentViaApi) {
      try {
        await sendDirectToTelegramDev(guestName, guestMessage, compressedPhoto, fileName);
      } catch (err) {
        console.error('Error sending wish:', err);
      }
    }

    // Save locally as backup
    try {
      const newMessage = {
        id: Date.now().toString(),
        name: guestName,
        text: guestMessage,
        hasPhoto: Boolean(photo),
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      };
      const existing = localStorage.getItem('weddingMessages');
      const parsed = existing ? JSON.parse(existing) : [];
      localStorage.setItem('weddingMessages', JSON.stringify([newMessage, ...(Array.isArray(parsed) ? parsed : [])]));
    } catch (e) {
      console.error(e);
    }

    setIsSending(false);
    setName('');
    setText('');
    removePhoto();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 6000);
  };

  return (
    <section className="pt-20 md:pt-10 pb-24 px-6 max-w-4xl mx-auto text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        {/* Section Heading */}
        <h2
          className="text-5xl md:text-6xl text-taupe mb-4"
          style={{ fontFamily: 'var(--font-script)' }}
        >
          {heading}
        </h2>
        <p className="font-sans text-xs tracking-[0.25em] uppercase text-sand/85 mb-14">
          {subtitle || `${pickText(UI_COPY.guestbook.deliveredFallback, locale)} ${coupleLabel}`}
        </p>

        {/* Stationery Writing Card */}
        <div className="max-w-2xl mx-auto bg-espresso/70 backdrop-blur-md border border-taupe/30 rounded-2xl p-8 md:p-10 shadow-[0_25px_60px_rgba(0,0,0,0.25)] text-left relative overflow-hidden transition-all duration-500 hover:border-taupe/50">
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-taupe/50 to-transparent" />

          {/* Form Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2.5 text-taupe">
              <FaFeatherAlt className="text-taupe text-sm" />
              <span className="font-sans text-xs tracking-widest uppercase text-sand/90 font-medium">
                {pickText(UI_COPY.guestbook.penHeader, locale)}
              </span>
            </div>
            <span className="text-[11px] font-sans tracking-wider uppercase text-mocha hidden sm:inline-block">
              {deliveryLabel || `${pickText(UI_COPY.guestbook.deliveredFallback, locale)} ${coupleLabel}`}
            </span>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {/* Guest Name */}
            <div>
              <label htmlFor="guestName" className="block font-sans text-xs uppercase tracking-widest text-sand/80 mb-2">
                {pickText(UI_COPY.guestbook.yourName, locale)} <span className="text-taupe">*</span>
              </label>
              <input
                id="guestName"
                type="text"
                placeholder={pickText(UI_COPY.guestbook.namePlaceholder, locale)}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-input-bg border border-taupe/30 rounded-xl px-4 py-3 text-cream placeholder:text-mocha/70 font-serif text-lg focus:outline-none focus:border-taupe focus:ring-1 focus:ring-taupe/40 transition-all duration-300"
                required
                disabled={isSending}
              />
            </div>

            {/* Guest Message */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label htmlFor="guestMessage" className="block font-sans text-xs uppercase tracking-widest text-sand/80">
                  {pickText(UI_COPY.guestbook.blessingLabel, locale)}{' '}
                  {photo ? (
                    <span className="text-mocha font-normal lowercase">{pickText(UI_COPY.guestbook.optional, locale)}</span>
                  ) : (
                    <span className="text-taupe">*</span>
                  )}
                </label>
              </div>
              <textarea
                id="guestMessage"
                placeholder={
                  photo
                    ? pickText(UI_COPY.guestbook.messageWithPhotoPlaceholder, locale)
                    : pickText(UI_COPY.guestbook.messagePlaceholder, locale)
                }
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="w-full bg-input-bg border border-taupe/30 rounded-xl px-4 py-3.5 text-cream placeholder:text-mocha/70 font-serif italic text-lg h-28 resize-none focus:outline-none focus:border-taupe focus:ring-1 focus:ring-taupe/40 transition-all duration-300 leading-relaxed"
                required={!photo}
                disabled={isSending}
              />
            </div>

            {/* Quick Inspirations */}
            {quickWishes.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="text-[11px] font-sans uppercase tracking-widest text-mocha mr-1">
                  {pickText(UI_COPY.guestbook.quickWishes, locale)}
                </span>
                {quickWishes.map((wish, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setText(wish)}
                    disabled={isSending}
                    className="text-xs font-serif italic bg-input-bg hover:bg-taupe/20 border border-taupe/25 hover:border-taupe/50 text-sand/90 px-3 py-1 rounded-full transition-all duration-200 cursor-pointer disabled:opacity-50"
                  >
                    {wish}
                  </button>
                ))}
              </div>
            )}

            {/* Photo Upload Section */}
            {allowPhotos && (
            <div className="pt-2">
              <label className="block font-sans text-xs uppercase tracking-widest text-sand/80 mb-2">
                {pickText(UI_COPY.guestbook.attachPhoto, locale)}{' '}
                <span className="text-mocha font-normal lowercase">{pickText(UI_COPY.guestbook.optional, locale)}</span>
              </label>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                disabled={isSending}
                className="hidden"
                id="guestPhotoUpload"
              />

              {!photoPreview ? (
                <div
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onClick={() => fileInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-xl p-5 text-center cursor-pointer transition-all duration-300 ${
                    isDragging
                      ? 'border-taupe bg-taupe/15'
                      : 'border-taupe/30 hover:border-taupe/60 bg-input-bg hover:bg-input-bg-hover'
                  } ${isSending ? 'opacity-50 pointer-events-none' : ''}`}
                >
                  <div className="flex flex-col items-center justify-center gap-2 text-sand/80">
                    <div className="w-10 h-10 rounded-full bg-taupe/10 border border-taupe/30 flex items-center justify-center text-taupe">
                      <FaCamera className="text-base" />
                    </div>
                    <div>
                      <p className="font-serif text-sm text-cream/90">
                        <span className="text-taupe underline decoration-taupe/50 underline-offset-4">
                          {pickText(UI_COPY.guestbook.clickToUpload, locale)}
                        </span>{' '}
                        {pickText(UI_COPY.guestbook.aPhoto, locale)}
                      </p>
                      <p className="text-[11px] font-sans tracking-wider text-mocha mt-1 uppercase">
                        {pickText(UI_COPY.guestbook.uploadHint, locale)}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="relative flex items-center gap-4 p-3.5 bg-input-bg-hover border border-taupe/40 rounded-xl overflow-hidden"
                >
                  <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 border border-taupe/30 bg-black/20">
                    <img
                      src={photoPreview}
                      alt="Selected moment preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 text-taupe text-xs mb-0.5">
                      <FaImage />
                      <span className="font-sans uppercase tracking-wider text-[11px] font-semibold">
                        {pickText(UI_COPY.guestbook.photoAttached, locale)}
                      </span>
                    </div>
                    <p className="text-sm font-sans text-cream truncate">{photo?.name}</p>
                    <p className="text-xs text-mocha">
                      {photo ? (photo.size / (1024 * 1024)).toFixed(2) + ' MB' : ''}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={removePhoto}
                    disabled={isSending}
                    className="p-2 text-sand/70 hover:text-rose-500 hover:bg-input-bg rounded-full transition-colors cursor-pointer"
                    title={pickText(UI_COPY.guestbook.removePhoto, locale)}
                  >
                    <FaTimes className="text-sm" />
                  </button>
                </motion.div>
              )}

              {errorMessage && (
                <p className="text-xs text-rose-500 mt-2 font-sans">{errorMessage}</p>
              )}
            </div>
            )}

            {/* Submit Button & Confirmation */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-taupe/20">
              <button
                type="submit"
                disabled={isSending || !name.trim() || (!text.trim() && !photo)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full border border-taupe/50 bg-taupe/10 text-taupe hover:bg-taupe hover:text-accent-contrast transition-all duration-400 font-sans text-xs tracking-widest uppercase font-semibold shadow-md cursor-pointer group disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span>
                  {isSending
                    ? photo
                      ? pickText(UI_COPY.guestbook.uploadingPhoto, locale)
                      : pickText(UI_COPY.guestbook.sending, locale)
                    : photo
                      ? pickText(UI_COPY.guestbook.sendWishPhoto, locale)
                      : pickText(UI_COPY.guestbook.signGuestbook, locale)}
                </span>
                <FaHeart
                  className={`text-xs text-taupe group-hover:text-accent-contrast transition-colors ${
                    isSending ? 'animate-pulse' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="inline-flex items-center gap-2 text-xs font-sans tracking-wide text-sand/90 bg-taupe/15 border border-taupe/30 px-4 py-2 rounded-full"
                  >
                    <FaCheck className="text-taupe text-xs" />
                    <span>
                      {photo
                        ? pickText(UI_COPY.guestbook.thankYouWishPhoto, locale)
                        : pickText(UI_COPY.guestbook.thankYouWish, locale)}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </form>
        </div>
      </motion.div>
    </section>
  );
}
