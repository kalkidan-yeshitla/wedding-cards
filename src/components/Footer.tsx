import { memo } from 'react';
import { FaHeart } from 'react-icons/fa';
import { useLocale } from '../context/useLocale';
import { UI_COPY, pickText } from '../config/locales/uiCopy';
import { STUDIO_BRAND } from '../config/studio';

interface FooterProps {
  message?: string;
  tagline?: string;
  brandName?: string;
  brandUrl?: string;
}

const Footer = ({
  message = "We can't wait to celebrate with you.",
  tagline = 'Made with love',
  brandName,
  brandUrl,
}: FooterProps) => {
  const { locale } = useLocale();
  return (
    <footer className="py-16 px-8 bg-footer-bg text-footer-text text-center">
      <p className="text-2xl italic mb-4">{message}</p>
      <div className="flex items-center justify-center gap-3 text-footer-accent">
        <span className="w-12 h-px bg-footer-accent" />
        <FaHeart />
        <span className="w-12 h-px bg-footer-accent" />
      </div>
      <p className="text-sm text-footer-accent mt-6 tracking-widest uppercase">
        {tagline}
      </p>
      {brandName && (
        <div className="mt-6 flex flex-col items-center gap-2.5">
          <img
            src={STUDIO_BRAND.logo}
            alt={brandName}
            className="h-9 w-9 rounded-full object-cover ring-1 ring-footer-accent/50 shadow-sm"
            loading="lazy"
          />
          <p className="font-sans text-[11px] tracking-[0.2em] uppercase text-footer-text/70">
            {pickText(UI_COPY.footer.craftedBy, locale)}{' '}
            {brandUrl ? (
              <a
                href={brandUrl}
                target="_blank"
                rel="noreferrer"
                className="underline decoration-footer-accent/60 underline-offset-4 hover:text-footer-text transition-colors"
              >
                {brandName}
              </a>
            ) : (
              brandName
            )}
          </p>
        </div>
      )}
    </footer>
  );
};

export default memo(Footer);
