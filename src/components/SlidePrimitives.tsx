import React from 'react';
import { motion } from 'framer-motion';
import { AccentTone, toneClasses } from './MathBlocks';
import { useStaticMode } from '../hooks/useAutoCycle';

/**
 * Standard content slide container locked to the 1280x720 fixed stage.
 * - Larger +2px typography scale for effortless classroom projection legibility.
 * - Ergonomic bottomControls dock so touchscreen presenters reach buttons easily at the bottom.
 * - Top-right slide counter removed (already shown at bottom-right); on desktop the section pill
 *   renders persistently in DeckShell so unchanged section badges never refresh on slide transitions.
 */
export const SlideLayout: React.FC<{
  title: string;
  subtitle?: string;
  slideNumber?: number;
  sectionLabel: string;
  rightBadge?: React.ReactNode;
  bottomControls?: React.ReactNode;
  children: React.ReactNode;
}> = ({
  title,
  subtitle,
  sectionLabel,
  rightBadge,
  bottomControls,
  children,
}) => {
  const isStaticMode = useStaticMode();

  return (
    <div className="w-full h-full flex flex-col px-11 pt-9 pb-7 select-none">
      {/* Top editorial header row (static badges only; interactive controls live at the bottom) */}
      <header className="flex items-start justify-between gap-6 pb-3.5 border-b border-[#DCE3EE]">
        <div className="min-w-0">
          <h1 className="font-display text-[34px] leading-[1.1] font-bold tracking-[-0.025em] text-[#0F172A]">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-1.5 text-[17.5px] leading-snug text-[#475569] max-w-[74ch] [text-wrap:balance]">
              {subtitle}
            </p>
          )}
        </div>
        <div className="flex items-center gap-3 shrink-0 pt-1">
          {rightBadge}
          {isStaticMode ? (
            <div className="flex items-center rounded-full bg-white border border-[#DCE3EE] px-4 py-1.5 text-[13px] font-semibold text-[#475569] shadow-xs">
              <span>{sectionLabel}</span>
            </div>
          ) : (
            /* Width-matched invisible spacer reserving exact room for DeckShell's stationary section pill */
            <div
              aria-hidden="true"
              className="flex items-center rounded-full border border-transparent px-4 py-1.5 text-[13px] font-semibold invisible select-none pointer-events-none"
            >
              <span>{sectionLabel}</span>
            </div>
          )}
        </div>
      </header>

      {/* Main fixed-height content region */}
      <main className="flex-1 min-h-0 pt-4 flex flex-col justify-center">{children}</main>

      {/* Ergonomic tactile bottom controls dock for interactive screens / touchscreens */}
      {bottomControls && (
        <footer
          data-interactive="true"
          className="pt-3 flex items-center justify-center gap-2.5 shrink-0"
        >
          {bottomControls}
        </footer>
      )}
    </div>
  );
};

/**
 * Architectural section divider slide — bold daylight typography + bespoke AI artwork.
 */
export const SectionDivider: React.FC<{
  indexNumber: string;
  title: string;
  description: string;
  formula?: string;
  tone?: AccentTone;
  imageSrc?: string;
  imageAlt?: string;
  highlights?: string[];
  step?: number;
}> = ({
  indexNumber,
  title,
  description,
  formula,
  tone = 'cobalt',
  imageSrc,
  imageAlt,
  highlights = [],
}) => {
  const palette = toneClasses(tone);

  return (
    <div className="w-full h-full grid grid-cols-12 items-center gap-10 px-14 py-12 select-none relative">
      <div className="absolute top-10 right-14">
        <span
          className={`text-sm font-bold px-4 py-1.5 rounded-full border ${palette.bg} ${palette.border} ${palette.text}`}
        >
          Sección {indexNumber}
        </span>
      </div>

      <div
        className={
          imageSrc
            ? 'col-span-7 flex flex-col justify-center'
            : 'col-span-10 col-start-2 flex flex-col justify-center'
        }
      >
        <motion.h1
          initial={{ opacity: 0, transform: 'translateY(10px)' }}
          animate={{ opacity: 1, transform: 'translateY(0px)' }}
          transition={{ duration: 0.34, ease: [0.23, 1, 0.32, 1] }}
          className="font-display text-[56px] leading-[1.04] font-extrabold tracking-[-0.03em] text-[#0F172A]"
        >
          {title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, transform: 'translateY(8px)' }}
          animate={{ opacity: 1, transform: 'translateY(0px)' }}
          transition={{ duration: 0.34, delay: 0.06, ease: [0.23, 1, 0.32, 1] }}
          className="mt-5 text-[22px] leading-relaxed text-[#475569] max-w-[54ch]"
        >
          {description}
        </motion.p>

        {formula && (
          <motion.div
            initial={{ opacity: 0, transform: 'translateY(8px)' }}
            animate={{ opacity: 1, transform: 'translateY(0px)' }}
            transition={{ duration: 0.34, delay: 0.14, ease: [0.23, 1, 0.32, 1] }}
            className={`mt-7 inline-flex self-start text-[21px] font-semibold px-6 py-3.5 rounded-2xl border ${
              /[≡·()ᵀ]/.test(formula) ? 'tabular-math text-[24px] font-bold' : ''
            } ${palette.bg} ${palette.border} ${palette.text}`}
          >
            {formula}
          </motion.div>
        )}

        {highlights.length > 0 && (
          <div className="mt-7 flex flex-wrap gap-3">
            {highlights.map((item, idx) => (
              <motion.span
                key={item}
                initial={{ opacity: 0, transform: 'translateY(6px) scale(0.97)' }}
                animate={{ opacity: 1, transform: 'translateY(0px) scale(1)' }}
                transition={{ duration: 0.28, delay: 0.22 + idx * 0.08, ease: [0.23, 1, 0.32, 1] }}
                className="rounded-xl bg-white border border-[#DCE3EE] px-4 py-2 text-[15px] font-semibold text-[#334155] shadow-xs"
              >
                {item}
              </motion.span>
            ))}
          </div>
        )}
      </div>

      {imageSrc && (
        <motion.div
          initial={{ opacity: 0, transform: 'scale(0.96)' }}
          animate={{ opacity: 1, transform: 'scale(1)' }}
          transition={{ duration: 0.4, delay: 0.08, ease: [0.23, 1, 0.32, 1] }}
          className="col-span-5 flex items-center justify-center"
        >
          <div className="w-full rounded-[24px] overflow-hidden bg-white border border-[#DCE3EE] p-3 surface-elevated">
            <img
              src={imageSrc}
              alt={imageAlt ?? title}
              className="w-full h-[370px] object-cover rounded-[16px]"
            />
          </div>
        </motion.div>
      )}
    </div>
  );
};
