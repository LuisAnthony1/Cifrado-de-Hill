import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCw } from 'lucide-react';
import { AccentTone, toneClasses } from './MathBlocks';
import { useStaticMode } from '../hooks/useAutoCycle';

/**
 * Flying-number dot product choreography:
 * Matrix row entries physically glide in from the left while vector/column entries
 * drop in from above to pair up, multiply, sum, and reduce mod 27.
 */
export const FlyingDotProductBar: React.FC<{
  rowValues: number[];
  colValues: number[];
  colLetters?: string[];
  rowLabel: string;
  resultLetter?: string;
  modBase?: number;
  rowTone?: AccentTone;
  colTone?: AccentTone;
  resultTone?: AccentTone;
  animKey: string | number;
}> = ({
  rowValues,
  colValues,
  colLetters,
  rowLabel,
  resultLetter,
  modBase = 27,
  rowTone = 'cobalt',
  colTone = 'emerald',
  resultTone = 'amber',
  animKey,
}) => {
  const [replayCount, setReplayCount] = useState(0);
  const isStaticMode = useStaticMode();
  const rPal = toneClasses(rowTone);
  const cPal = toneClasses(colTone);
  const resPal = toneClasses(resultTone);

  const products = rowValues.map((rv, i) => rv * colValues[i]);
  const total = products.reduce((a, b) => a + b, 0);
  const quotient = Math.floor(total / modBase);
  const remainder = ((total % modBase) + modBase) % modBase;
  const fullKey = `${animKey}-${replayCount}`;

  return (
    <div
      data-interactive="true"
      className="dot-product-bar surface-elevated rounded-2xl px-5 py-3.5 border-[#CBD5E1] flex items-center justify-between gap-4"
    >
      <div className="flex items-center gap-3 flex-wrap">
        <span className={`tabular-math text-xs font-extrabold px-2.5 py-1 rounded-lg ${rPal.badgeBg}`}>
          {rowLabel}
        </span>

        {/* Flying paired multiplication tokens */}
        <div key={fullKey} className="flex items-center gap-2 flex-wrap">
          {rowValues.map((rv, idx) => (
            <React.Fragment key={idx}>
              <div className="inline-flex items-center gap-1 rounded-xl bg-[#F8FAFC] border border-[#DCE3EE] px-2 py-1">
                <motion.span
                  initial={{ opacity: 0, transform: 'translateX(-28px) scale(0.86)' }}
                  animate={{ opacity: 1, transform: 'translateX(0px) scale(1)' }}
                  transition={{
                    duration: 0.36,
                    delay: idx * 0.14,
                    ease: [0.23, 1, 0.32, 1],
                  }}
                  className={`tabular-math w-8 h-8 rounded-lg font-extrabold text-sm flex items-center justify-center ${rPal.cellHighlight}`}
                >
                  {rv}
                </motion.span>
                <span className="tabular-math text-xs font-bold text-[#64748B]">×</span>
                <motion.span
                  initial={{ opacity: 0, transform: 'translateY(-20px) scale(0.86)' }}
                  animate={{ opacity: 1, transform: 'translateY(0px) scale(1)' }}
                  transition={{
                    duration: 0.36,
                    delay: idx * 0.14 + 0.08,
                    ease: [0.23, 1, 0.32, 1],
                  }}
                  className={`tabular-math min-w-8 h-8 px-1.5 rounded-lg font-extrabold text-sm flex items-center justify-center ${cPal.cellHighlight}`}
                >
                  {colValues[idx]}
                  {colLetters?.[idx] ? (
                    <span className="ml-1 text-[10px] opacity-85">({colLetters[idx]})</span>
                  ) : null}
                </motion.span>
              </div>
              {idx < rowValues.length - 1 && (
                <span className="tabular-math text-base font-extrabold text-[#64748B]">+</span>
              )}
            </React.Fragment>
          ))}

          {/* Sum & Modulo reduction flying in after the pairs */}
          <motion.div
            initial={{ opacity: 0, transform: 'translateX(-14px) scale(0.92)' }}
            animate={{ opacity: 1, transform: 'translateX(0px) scale(1)' }}
            transition={{
              duration: 0.32,
              delay: rowValues.length * 0.14 + 0.14,
              ease: [0.23, 1, 0.32, 1],
            }}
            className="inline-flex items-center gap-2 ml-1"
          >
            <span className="tabular-math text-sm font-bold text-[#475569]">
              = {products.join(' + ')} = <strong className="text-base text-[#0F172A]">{total}</strong>
            </span>
            <span className="tabular-math text-xs text-[#64748B]">
              ({quotient}×{modBase} + {remainder})
            </span>
            <span
              className={`tabular-math text-sm font-extrabold px-3 py-1.5 rounded-xl border ${resPal.bg} ${resPal.border} ${resPal.text}`}
            >
              ≡ {remainder}
              {resultLetter ? ` → ${resultLetter}` : ''}
            </span>
          </motion.div>
        </div>
      </div>

      {!isStaticMode && (
        <button
          type="button"
          onClick={() => setReplayCount((c) => c + 1)}
          title="Repetir animación de multiplicación"
          className="pressable shrink-0 inline-flex items-center gap-1.5 rounded-full bg-[#EDF2F8] hover:bg-[#DCE3EE] text-[#334155] px-3 py-1.5 text-xs font-bold cursor-pointer"
        >
          <RotateCw className="w-3.5 h-3.5 text-[#1D4ED8]" />
          Animar
        </button>
      )}
    </div>
  );
};

/**
 * Extended 5-column Sarrus diagram with animated SVG diagonal beams + flying product chips.
 */
export const SarrusMovingDiagram: React.FC<{
  matrix: number[][];
  mode: 'idle' | 'pos' | 'neg' | 'done';
}> = ({ matrix, mode }) => {
  const extended = matrix.map((row) => [row[0], row[1], row[2], row[0], row[1]]);

  const posCoords = [
    [
      [0, 0],
      [1, 1],
      [2, 2],
    ],
    [
      [0, 1],
      [1, 2],
      [2, 3],
    ],
    [
      [0, 2],
      [1, 3],
      [2, 4],
    ],
  ];

  const negCoords = [
    [
      [0, 2],
      [1, 1],
      [2, 0],
    ],
    [
      [0, 3],
      [1, 2],
      [2, 1],
    ],
    [
      [0, 4],
      [1, 3],
      [2, 2],
    ],
  ];

  const cellW = 54;
  const cellH = 54;
  const gap = 8;
  const padX = 18;
  const padY = 14;
  const cx = (col: number) => padX + col * (cellW + gap) + cellW / 2;
  const cy = (row: number) => padY + row * (cellH + gap) + cellH / 2;

  const isInGroup = (groups: number[][][], r: number, c: number) =>
    groups.some((g) => g.some(([gr, gc]) => gr === r && gc === c));

  return (
    <div className="sarrus-stage relative inline-block rounded-2xl bg-white border border-[#DCE3EE] p-3 shadow-xs">
      <div className="relative" style={{ width: padX * 2 + 5 * cellW + 4 * gap, height: padY * 2 + 3 * cellH + 2 * gap }}>
        {/* Animated SVG diagonal lines */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none z-10"
          viewBox={`0 0 ${padX * 2 + 5 * cellW + 4 * gap} ${padY * 2 + 3 * cellH + 2 * gap}`}
        >
          {/* Dashed separator between K and duplicated columns */}
          <line
            x1={padX + 3 * cellW + 2.5 * gap}
            y1={6}
            x2={padX + 3 * cellW + 2.5 * gap}
            y2={padY * 2 + 3 * cellH + 2 * gap - 6}
            stroke="#94A3B8"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />

          {(mode === 'pos' || mode === 'done') &&
            posCoords.map((diag, idx) => (
              <motion.line
                key={`pos-${idx}`}
                x1={cx(diag[0][1])}
                y1={cy(diag[0][0])}
                x2={cx(diag[2][1])}
                y2={cy(diag[2][0])}
                stroke="#047857"
                strokeWidth="4"
                strokeLinecap="round"
                opacity={mode === 'pos' ? 0.65 : 0.3}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.45, delay: idx * 0.16, ease: [0.23, 1, 0.32, 1] }}
              />
            ))}

          {(mode === 'neg' || mode === 'done') &&
            negCoords.map((diag, idx) => (
              <motion.line
                key={`neg-${idx}`}
                x1={cx(diag[0][1])}
                y1={cy(diag[0][0])}
                x2={cx(diag[2][1])}
                y2={cy(diag[2][0])}
                stroke="#BE123C"
                strokeWidth="4"
                strokeLinecap="round"
                opacity={mode === 'neg' ? 0.65 : 0.3}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.45, delay: idx * 0.16, ease: [0.23, 1, 0.32, 1] }}
              />
            ))}
        </svg>

        {/* 3x5 Extended matrix cells */}
        <div
          className="grid relative z-20"
          style={{
            padding: `${padY}px ${padX}px`,
            gap: `${gap}px`,
            gridTemplateColumns: `repeat(5, ${cellW}px)`,
          }}
        >
          {extended.map((row, r) =>
            row.map((val, c) => {
              const isCopy = c >= 3;
              const hitPos = mode === 'pos' && isInGroup(posCoords, r, c);
              const hitNeg = mode === 'neg' && isInGroup(negCoords, r, c);

              let cls = isCopy
                ? 'bg-[#F8FAFC] border-[#CBD5E1] text-[#64748B] border-dashed'
                : 'bg-[#EFF6FF] border-[#BFDBFE] text-[#0F172A]';

              if (hitPos) cls = 'bg-[#047857] border-[#047857] text-white shadow-sm';
              else if (hitNeg) cls = 'bg-[#BE123C] border-[#BE123C] text-white shadow-sm';

              return (
                <motion.div
                  key={`${r}-${c}`}
                  animate={{
                    transform: hitPos || hitNeg ? 'scale(1.06)' : 'scale(1)',
                  }}
                  transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                  style={{ width: cellW, height: cellH }}
                  className={`tabular-math text-lg font-extrabold rounded-xl border flex items-center justify-center transition-colors ${cls}`}
                >
                  {val}
                </motion.div>
              );
            }),
          )}
        </div>
      </div>
      <div className="flex items-center justify-between px-4 pt-1 text-xs font-semibold text-[#64748B]">
        <span className="text-[#1D4ED8]">Matriz K (3×3)</span>
        <span>Columnas 1 y 2 repetidas (Sarrus)</span>
      </div>
    </div>
  );
};

/**
 * Interactive physically-transposing 3x3 matrix using Framer Motion layoutId:
 * Every off-diagonal number physically slides across the diagonal when toggling Cof(K) <-> Adj(K)!
 */
export const AnimatedTransposeMatrix: React.FC<{
  cofMatrix: number[][];
  transposed: boolean;
}> = ({ cofMatrix, transposed }) => {
  // Build flat items with stable identity based on original (row, col) in Cof(K)
  const cells: Array<{ id: string; val: number; origR: number; origC: number; isDiag: boolean }> = [];
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      cells.push({
        id: `cof-${r}-${c}`,
        val: cofMatrix[r][c],
        origR: r,
        origC: c,
        isDiag: r === c,
      });
    }
  }

  // Reorder visually into transposed positions when transposed === true
  const ordered = Array.from({ length: 9 }).map((_, slot) => {
    const r = Math.floor(slot / 3);
    const c = slot % 3;
    const sourceR = transposed ? c : r;
    const sourceC = transposed ? r : c;
    return cells[sourceR * 3 + sourceC];
  });

  return (
    <div className="inline-flex flex-col items-center gap-2">
      <div className="text-sm font-bold text-[#5B21B6]">
        {transposed ? 'Adj(K) = [Cof(K)]ᵀ (mod 27)' : 'Cof(K) (mod 27)'}
      </div>
      <div className="inline-flex items-stretch px-1.5 py-1.5">
        <span
          aria-hidden="true"
          className={`w-2.5 shrink-0 border-y-2 border-l-2 rounded-l-[4px] ${
            transposed ? 'border-[#5B21B6]' : 'border-[#B45309]'
          } opacity-75`}
        />
        <div className="grid grid-cols-3 gap-2 px-2 py-0.5">
          {ordered.map((item) => (
            <motion.div
              key={item.id}
              layout
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              className={`tabular-math w-12 h-12 rounded-xl border text-base font-extrabold flex flex-col items-center justify-center ${
                item.isDiag
                  ? 'bg-[#F8FAFC] border-[#CBD5E1] text-[#334155]'
                  : transposed
                    ? 'bg-[#F5F3FF] border-[#A78BFA] text-[#5B21B6] shadow-xs'
                    : 'bg-[#FFFBEB] border-[#FBBF24] text-[#B45309] shadow-xs'
              }`}
            >
              <span>{item.val}</span>
              <span className="text-[9px] font-semibold opacity-65 leading-none">
                ({item.origR + 1},{item.origC + 1})
              </span>
            </motion.div>
          ))}
        </div>
        <span
          aria-hidden="true"
          className={`w-2.5 shrink-0 border-y-2 border-r-2 rounded-r-[4px] ${
            transposed ? 'border-[#5B21B6]' : 'border-[#B45309]'
          } opacity-75`}
        />
      </div>
      <p className="text-xs text-[#64748B]">
        {transposed
          ? 'Los elementos fuera de la diagonal cruzaron su posición (i, j) → (j, i)'
          : 'Cada entrada (i, j) pasa a la posición transpuesta (j, i) respecto a la diagonal principal'}
      </p>
    </div>
  );
};
