import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { FileCode2, X } from 'lucide-react';
import { PythonSyntaxLine } from './PythonSyntax';
import { toneClasses } from './MathBlocks';
import { FULL_ANNOTATED_SCRIPTS, FullAnnotatedScript } from '../data/fullAnnotatedScripts';

interface FullCodeModalProps {
  open: boolean;
  initialScriptId?: FullAnnotatedScript['id'];
  onClose: () => void;
}

/**
 * Full-script viewer styled after Annex A (Figures A1–A4, pp. 33–48) of the UNSAAC report:
 * - Complete Python source code on the left with numbered function badges (1, 2, 3…)
 * - Synchronized per-function cards with line-by-line notes (L1, L2…) on the right
 */
export const FullCodeModal: React.FC<FullCodeModalProps> = ({
  open,
  initialScriptId = 'hill',
  onClose,
}) => {
  const [scriptId, setScriptId] = useState<FullAnnotatedScript['id']>(initialScriptId);
  const [activeBlockNum, setActiveBlockNum] = useState<number>(1);
  const codeContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (open) {
      setScriptId(initialScriptId);
      setActiveBlockNum(1);
    }
  }, [initialScriptId, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        e.preventDefault();
        onClose();
        return;
      }
      // Keep deck navigation keys from changing slides while the viewer is open
      if (
        ['ArrowLeft', 'ArrowRight', 'PageUp', 'PageDown', ' ', 'Enter', 'Home', 'End', 'o', 'O', 'l', 'L', 'f', 'F'].includes(
          e.key,
        )
      ) {
        e.stopPropagation();
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [onClose, open]);

  if (!open) return null;

  const script =
    FULL_ANNOTATED_SCRIPTS.find((s) => s.id === scriptId) ?? FULL_ANNOTATED_SCRIPTS[0];
  const lines = script.code.split('\n');
  const activeBlock =
    script.blocks.find((b) => b.num === activeBlockNum) ?? script.blocks[0];

  const blockStartMap = new Map<number, number>();
  script.blocks.forEach((b) => blockStartMap.set(b.startLine, b.num));

  const focusBlock = (num: number, scrollCode = true) => {
    setActiveBlockNum(num);
    const targetBlock = script.blocks.find((b) => b.num === num);
    if (scrollCode && targetBlock && codeContainerRef.current) {
      const lineEl = codeContainerRef.current.querySelector(
        `[data-code-line="${targetBlock.startLine}"]`,
      ) as HTMLElement | null;
      lineEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return createPortal(
    <div
      data-interactive="true"
      onClick={onClose}
      onTouchStart={(e) => e.stopPropagation()}
      onTouchEnd={(e) => e.stopPropagation()}
      className="print-hide fixed inset-0 z-[100] bg-[#0F172A]/55 backdrop-blur-xs flex items-center justify-center p-2 sm:p-5"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[1220px] h-[94dvh] sm:h-[88dvh] bg-[#F6F8FB] border border-[#CBD5E1] rounded-2xl shadow-2xl flex flex-col overflow-hidden"
      >
        {/* Top bar: script title + Close on the first row, Annex selector below */}
        <div className="px-4 py-3 bg-white border-b border-[#DCE3EE] flex flex-col gap-2.5 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <FileCode2 className="w-5 h-5 text-[#1D4ED8] shrink-0" />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="font-display text-[16px] font-bold text-[#0F172A] truncate">
                  {script.filename}
                </h2>
                <span className="tabular-math text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE]">
                  {script.anexo}
                </span>
              </div>
              <p className="text-[12.5px] text-[#475569] truncate">{script.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar código completo"
              className="pressable self-start shrink-0 w-9 h-9 rounded-full bg-[#EDF2F8] hover:bg-[#DCE3EE] text-[#334155] flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            {FULL_ANNOTATED_SCRIPTS.map((sc) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => {
                  setScriptId(sc.id);
                  setActiveBlockNum(1);
                  codeContainerRef.current?.scrollTo({ top: 0 });
                }}
                className={`pressable text-[12px] font-bold px-3 py-1 rounded-full border cursor-pointer ${
                  sc.id === script.id
                    ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                    : 'bg-[#F8FAFC] text-[#334155] border-[#DCE3EE] hover:border-[#93C5FD]'
                }`}
              >
                {sc.shortTitle}
              </button>
            ))}
          </div>
        </div>

        {/* Two-column body: Left = Full commented source code; Right = Numbered function & line-by-line cards */}
        <div className="flex-1 min-h-0 flex flex-col overflow-y-auto thin-scroll md:grid md:grid-cols-12 md:gap-0 md:overflow-hidden">
          {/* Left: Full code with numbered function badges matching report Figures A1–A4 */}
          <div
            ref={codeContainerRef}
            className="md:col-span-7 bg-white border-b md:border-b-0 md:border-r border-[#DCE3EE] md:overflow-y-auto thin-scroll p-3 shrink-0 md:shrink"
          >
            <pre className="code-literal text-[11.5px] leading-[1.48] m-0">
              {lines.map((line, idx) => {
                const lineNo = idx + 1;
                const badgeNum = blockStartMap.get(lineNo);
                const inActive =
                  lineNo >= activeBlock.startLine && lineNo <= activeBlock.endLine;
                const ownerBlock = script.blocks.find(
                  (b) => lineNo >= b.startLine && lineNo <= b.endLine,
                );
                const pal = toneClasses(activeBlock.accent);

                return (
                  <div
                    key={lineNo}
                    data-code-line={lineNo}
                    onClick={() => ownerBlock && setActiveBlockNum(ownerBlock.num)}
                    className={`flex items-start px-2 py-[0.5px] rounded cursor-pointer transition-colors ${
                      inActive ? `${pal.bg}` : 'hover:bg-[#F8FAFC]'
                    }`}
                  >
                    <span className="w-6 shrink-0 flex items-center justify-center pt-[1px]">
                      {badgeNum !== undefined ? (
                        <span className="w-4.5 h-4.5 rounded-full bg-[#1D4ED8] text-white tabular-math text-[9.5px] font-extrabold flex items-center justify-center">
                          {badgeNum}
                        </span>
                      ) : null}
                    </span>
                    <span className="w-7 shrink-0 text-right pr-2.5 text-[10.5px] text-[#64748B] select-none">
                      {lineNo}
                    </span>
                    <code className="whitespace-pre-wrap break-words flex-1">
                      <PythonSyntaxLine line={line || ' '} />
                    </code>
                  </div>
                );
              })}
            </pre>
          </div>

          {/* Right: Per-function summary + L1/L2/... line comments (Annex A style) */}
          <div className="md:col-span-5 bg-[#F6F8FB] md:overflow-y-auto thin-scroll p-3.5 space-y-2.5 shrink-0 md:shrink">
            {script.blocks.map((blk) => {
              const isSelected = blk.num === activeBlock.num;
              const pal = toneClasses(blk.accent);
              return (
                <div
                  key={blk.num}
                  onClick={() => focusBlock(blk.num, true)}
                  className={`rounded-xl p-3 border transition-all cursor-pointer ${
                    isSelected
                      ? `bg-white ${pal.border} ring-2 ring-[#1D4ED8]/15 shadow-sm`
                      : 'bg-white/90 border-[#DCE3EE] hover:border-[#93C5FD]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`w-5 h-5 rounded-full tabular-math text-[11px] font-extrabold flex items-center justify-center shrink-0 ${
                          isSelected ? 'bg-[#1D4ED8] text-white' : 'bg-[#EDF2F8] text-[#334155]'
                        }`}
                      >
                        {blk.num}
                      </span>
                      <h3 className="font-display text-[14px] font-bold text-[#0F172A] truncate">
                        {blk.title}
                      </h3>
                    </div>
                    <span className="tabular-math text-[10.5px] font-bold text-[#64748B] shrink-0">
                      L{blk.startLine}–L{blk.endLine}
                    </span>
                  </div>
                  <p className="text-[12.5px] text-[#334155] leading-snug mb-2">
                    {blk.summary}
                  </p>
                  <ul className="space-y-1 border-t border-[#EDF2F8] pt-1.5 text-[11.5px] text-[#475569]">
                    {blk.lineNotes.map((ln) => (
                      <li key={ln.line} className="flex items-start gap-1.5">
                        <span className="tabular-math font-bold text-[#1D4ED8] shrink-0">
                          L{ln.line}
                        </span>
                        <span className="leading-snug">{ln.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
};
