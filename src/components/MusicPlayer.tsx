import { motion } from 'motion/react';
import { FaMusic, FaPause, FaPlay } from 'react-icons/fa';
import { useLocale } from '../context/useLocale';
import { UI_COPY, pickText } from '../config/locales/uiCopy';

interface MusicPlayerProps {
  isPlaying: boolean;
  onToggle: () => void;
  songTitle?: string;
}

export default function MusicPlayer({
  isPlaying,
  onToggle,
  songTitle = 'Our Song',
}: MusicPlayerProps) {
  const { locale } = useLocale();
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.4 }}
      aria-label={isPlaying ? pickText(UI_COPY.music.pauseAria, locale) : pickText(UI_COPY.music.playAria, locale)}
      className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-full border border-taupe/40 bg-espresso/90 px-4 py-2.5 text-cream shadow-[0_12px_35px_rgba(0,0,0,0.3)] backdrop-blur-md transition-all duration-300 hover:border-taupe hover:bg-espresso cursor-pointer group"
    >
      {/* Animated music icon */}
      <span
        className={`flex h-8 w-8 items-center justify-center rounded-full border border-taupe/40 bg-taupe/15 text-taupe transition-transform duration-500 ${
          isPlaying ? 'animate-pulse' : ''
        }`}
      >
        <FaMusic className="text-xs" />
      </span>

      {/* Song label (hidden on very small screens to stay compact) */}
      <div className="hidden sm:flex flex-col items-start text-left pr-1">
        <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-sand/80">
          {isPlaying ? pickText(UI_COPY.music.nowPlaying, locale) : pickText(UI_COPY.music.playMusic, locale)}
        </span>
        <span className="font-serif italic text-sm text-cream/95 leading-tight">
          {songTitle}
        </span>
      </div>

      {/* Play / Pause icon */}
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-taupe text-accent-contrast transition-transform duration-300 group-hover:scale-105">
        {isPlaying ? (
          <FaPause className="text-[10px]" />
        ) : (
          <FaPlay className="text-[10px] ml-0.5" />
        )}
      </span>
    </motion.button>
  );
}
