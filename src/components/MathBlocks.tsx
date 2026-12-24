import React from 'react';
import { motion } from 'framer-motion';

export type AccentTone = 'cobalt' | 'emerald' | 'amber' | 'crimson' | 'violet' | 'slate';

const TONE_MAP: Record<
  AccentTone,
  {
    bg: string;
    border: string;
    text: string;
    badgeBg: string;
    cellBg: string;
    cellHighlight: string;
  }
> = {
  cobalt: {
    bg: 'bg-[#EFF6FF]',
    border: 'border-[#BFDBFE]',
    text: 'text-[#1D4ED8]',
    badgeBg: 'bg-[#DBEAFE] text-[#1E40AF]',
    cellBg: 'bg-[#F8FAFF] border-[#DBEAFE] text-[#0F172A]',
    cellHighlight: 'bg-[#1D4ED8] border-[#1D4ED8] text-white shadow-sm',
  },
  emerald: {
    bg: 'bg-[#ECFDF5]',
    border: 'border-[#A7F3D0]',
    text: 'text-[#047857]',
    badgeBg: 'bg-[#D1FAE5] text-[#065F46]',
    cellBg: 'bg-[#F4FDF9] border-[#D1FAE5] text-[#0F172A]',
    cellHighlight: 'bg-[#047857] border-[#047857] text-white shadow-sm',
  },
  amber: {
    bg: 'bg-[#FFFBEB]',
    border: 'border-[#FDE68A]',
    text: 'text-[#B45309]',
    badgeBg: 'bg-[#FEF3C7] text-[#92400E]',
    cellBg: 'bg-[#FFFDF5] border-[#FDE68A] text-[#0F172A]',
    cellHighlight: 'bg-[#B45309] border-[#B45309] text-white shadow-sm',
  },
  crimson: {
    bg: 'bg-[#FFF1F2]',
    border: 'border-[#FECDD3]',
    text: 'text-[#BE123C]',
    badgeBg: 'bg-[#FFE4E6] text-[#9F1239]',
    cellBg: 'bg-[#FFF7F8] border-[#FFE4E6] text-[#0F172A]',
    cellHighlight: 'bg-[#BE123C] border-[#BE123C] text-white shadow-sm',
  },
  violet: {
    bg: 'bg-[#F5F3FF]',
    border: 'border-[#DDD6FE]',
    text: 'text-[#5B21B6]',
    badgeBg: 'bg-[#EDE9FE] text-[#4C1D95]',
    cellBg: 'bg-[#FAF8FF] border-[#EDE9FE] text-[#0F172A]',
    cellHighlight: 'bg-[#5B21B6] border-[#5B21B6] text-white shadow-sm',
  },
  slate: {
    bg: 'bg-[#F1F5F9]',
    border: 'border-[#CBD5E1]',
    text: 'text-[#334155]',
    badgeBg: 'bg-[#E2E8F0] text-[#1E293B]',
    cellBg: 'bg-white border-[#DCE3EE] text-[#0F172A]',
    cellHighlight: 'bg-[#0F172A] border-[#0F172A] text-white shadow-sm',
  },
};

export function toneClasses(tone: AccentTone) {
  return TONE_MAP[tone];
}

/**
 * Hardware-accelerated stepped reveal wrapper.
 * Follows Emil Design Eng: never scale(0), start from scale(0.96), crisp ease-out under 280ms.
 */
export const StepReveal: React.FC<{
  visible: boolean;
  children: React.ReactNode;
  className?: string;
  dimmedWhenHidden?: boolean;
  delay?: number;
}> = ({ visible, children, className = '', dimmedWhenHidden = false, delay = 0 }) => {
  return (
    <motion.div
      initial={false}
      animate={{
        opacity: visible ? 1 : dimmedWhenHidden ? 0.16 : 0,
        transform: visible ? 'translateY(0px) scale(1)' : 'translateY(8px) scale(0.97)',
      }}
      transition={{
        duration: 0.28,
        delay: visible ? delay : 0,
        ease: [0.23, 1, 0.32, 1],
      }}
      style={{ pointerEvents: visible ? 'auto' : 'none' }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * Precision mathematical matrix with square brackets, row/col/cell highlighting, and optional cell click.
 */
export const MatrixGrid: React.FC<{
  values: number[][];
  label?: React.ReactNode;
  tone?: AccentTone;
  highlightRow?: number | null;
  highlightCol?: number | null;
  crossedRow?: number | null;
  crossedCol?: number | null;
  highlightCells?: Array<[number, number]>;
  secondaryHighlightCells?: Array<[number, number]>;
  secondaryTone?: AccentTone;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  onCellClick?: (row: number, col: number) => void;
  className?: string;
}> = ({
  values,
  label,
  tone = 'cobalt',
  highlightRow = null,
  highlightCol = null,
  crossedRow = null,
  crossedCol = null,
  highlightCells = [],
  secondaryHighlightCells = [],
  secondaryTone = 'crimson',
  size = 'md',
  onCellClick,
  className = '',
}) => {
  const palette = TONE_MAP[tone];
  const secPalette = TONE_MAP[secondaryTone];
  const cols = values[0]?.length ?? 3;

  const cellDim =
    size === 'xs'
      ? 'w-8 h-8 text-xs'
      : size === 'sm'
        ? 'w-10 h-10 text-sm'
        : size === 'lg'
          ? 'w-14 h-14 text-xl'
          : 'w-12 h-12 text-base';

  const isMatch = (list: Array<[number, number]>, r: number, c: number) =>
    list.some(([lr, lc]) => lr === r && lc === c);

  return (
    <div className={`inline-flex shrink-0 flex-col items-center gap-1.5 ${className}`}>
      {label && (
        <div className={`text-xs font-semibold tracking-tight whitespace-nowrap ${palette.text}`}>{label}</div>
      )}
      <div className="relative inline-flex shrink-0 items-stretch px-1 py-1">
        {/* Left mathematical bracket */}
        <span
          aria-hidden="true"
          className={`w-2 shrink-0 border-y-2 border-l-2 rounded-l-[4px] border-current ${palette.text} opacity-75`}
        />
        <div
          className="grid gap-1.5 px-1.5 py-0.5 shrink-0"
          style={{ gridTemplateColumns: `repeat(${cols}, max-content)` }}
        >
          {values.map((row, rIdx) =>
            row.map((val, cIdx) => {
              const primaryHit =
                highlightRow === rIdx ||
                highlightCol === cIdx ||
                isMatch(highlightCells, rIdx, cIdx);
              const secondaryHit = isMatch(secondaryHighlightCells, rIdx, cIdx);
              const isCrossed = crossedRow === rIdx || crossedCol === cIdx;

              let cellStyle = palette.cellBg;
              if (primaryHit) cellStyle = palette.cellHighlight;
              else if (secondaryHit) cellStyle = secPalette.cellHighlight;
              else if (isCrossed) cellStyle = 'bg-slate-100 border-slate-200 text-slate-400 line-through opacity-55';

              return (
                <button
                  key={`${rIdx}-${cIdx}`}
                  type="button"
                  data-interactive={onCellClick ? 'true' : undefined}
                  disabled={!onCellClick}
                  onClick={
                    onCellClick
                      ? (e) => {
                          e.stopPropagation();
                          onCellClick(rIdx, cIdx);
                        }
                      : undefined
                  }
                  className={`tabular-math shrink-0 font-semibold rounded-lg border flex items-center justify-center transition-all duration-200 ${cellDim} ${cellStyle} ${
                    onCellClick ? 'cursor-pointer pressable hover:ring-2 hover:ring-[#1D4ED8]/30' : 'cursor-default'
                  }`}
                >
                  {val}
                </button>
              );
            }),
          )}
        </div>
        {/* Right mathematical bracket */}
        <span
          aria-hidden="true"
          className={`w-2 shrink-0 border-y-2 border-r-2 rounded-r-[4px] border-current ${palette.text} opacity-75`}
        />
      </div>
    </div>
  );
};

/**
 * Column vector display with optional paired letters beside each entry.
 */
export const VectorColumn: React.FC<{
  values: number[];
  letters?: string[];
  label?: React.ReactNode;
  tone?: AccentTone;
  highlightIndex?: number | null;
  size?: 'xs' | 'sm' | 'md' | 'lg';
}> = ({ values, letters, label, tone = 'emerald', highlightIndex = null, size = 'md' }) => {
  const palette = TONE_MAP[tone];
  const cellDim =
    size === 'xs'
      ? 'w-9 h-8 text-xs'
      : size === 'sm'
        ? 'w-10 h-9 text-sm'
        : size === 'lg'
          ? 'w-14 h-12 text-xl'
          : 'w-12 h-11 text-base';

  return (
    <div className="inline-flex shrink-0 flex-col items-center gap-1.5">
      {label && <div className={`text-xs font-semibold whitespace-nowrap ${palette.text}`}>{label}</div>}
      <div className="inline-flex shrink-0 items-stretch px-1 py-1">
        <span
          aria-hidden="true"
          className={`w-2 shrink-0 border-y-2 border-l-2 rounded-l-[4px] border-current ${palette.text} opacity-75`}
        />
        <div className="flex flex-col gap-1.5 px-1.5 py-0.5 shrink-0">
          {values.map((val, idx) => {
            const active = highlightIndex === idx;
            return (
              <div key={idx} className="flex items-center gap-1.5">
                <div
                  className={`tabular-math shrink-0 font-semibold rounded-lg border flex items-center justify-center transition-all duration-200 ${cellDim} ${
                    active ? palette.cellHighlight : palette.cellBg
                  }`}
                >
                  {val}
                </div>
                {letters && letters[idx] && (
                  <span
                    className={`tabular-math shrink-0 text-xs font-bold px-1.5 py-0.5 rounded-md ${palette.badgeBg}`}
                  >
                    {letters[idx]}
                  </span>
                )}
              </div>
            );
          })}
        </div>
        <span
          aria-hidden="true"
          className={`w-2 shrink-0 border-y-2 border-r-2 rounded-r-[4px] border-current ${palette.text} opacity-75`}
        />
      </div>
    </div>
  );
};

/**
 * Mathematical formula banner without generic gradient chrome.
 */
export const FormulaBanner: React.FC<{
  children: React.ReactNode;
  tone?: AccentTone;
  className?: string;
}> = ({ children, tone = 'cobalt', className = '' }) => {
  const palette = TONE_MAP[tone];
  return (
    <div
      className={`tabular-math rounded-xl border px-5 py-3 text-center font-semibold tracking-tight ${palette.bg} ${palette.border} ${palette.text} ${className}`}
    >
      {children}
    </div>
  );
};
