import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Cpu, FileCode2, Play, Terminal, XCircle } from 'lucide-react';
import { SlideProps } from '../types/presentation';
import { SlideLayout } from '../components/SlidePrimitives';
import { toneClasses } from '../components/MathBlocks';
import { PythonSyntaxLine } from '../components/PythonSyntax';
import {
  CodeAnnotation,
  HILL_BLOCKS_ANNOTATIONS,
  HILL_BLOCKS_CODE,
  HILL_CORE_ANNOTATIONS,
  HILL_CORE_CODE,
  PYTHON_MODULES,
  REAL_SCRIPTS,
  RunnerMode,
  runPythonSimulation,
} from '../data/pythonCode';
import { useAutoCycle } from '../hooks/useAutoCycle';

/* Animated highlighter-sweep VS Code / IDLE colored Python viewer with live example callouts */
const AnimatedCodeStage: React.FC<{
  filename: string;
  code: string;
  annotations: CodeAnnotation[];
  activeStep: number;
  onSelectStep: (idx: number) => void;
}> = ({ filename, code, annotations, activeStep, onSelectStep }) => {
  const safeIdx = Math.min(activeStep, annotations.length - 1);
  const activeAnn = annotations[safeIdx];
  const lines = code.split('\n');
  const [startLine, endLine] = activeAnn.lines;
  const activePalette = toneClasses(activeAnn.accent);

  return (
    <div className="grid grid-cols-12 gap-5 h-full min-h-0 items-stretch">
      <div className="col-span-7 surface-elevated rounded-2xl overflow-hidden flex flex-col border-[#CBD5E1]">
        <div className="px-4 py-1.5 bg-[#EDF2F8] border-b border-[#DCE3EE] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <FileCode2 className="w-4 h-4 text-[#1D4ED8] shrink-0" />
            <span className="code-literal text-[12.5px] font-bold text-[#0F172A] truncate">
              {filename}
            </span>
          </div>
          <span
            className={`tabular-math text-[11.5px] font-bold px-2.5 py-0.5 rounded-full whitespace-nowrap shrink-0 ${activePalette.badgeBg}`}
          >
            Líneas {startLine}–{endLine}
          </span>
        </div>

        <div className="px-2.5 py-1.5 bg-white flex-1 flex flex-col justify-center overflow-hidden">
          <pre className="code-literal text-[11px] leading-[1.28] m-0">
            {lines.map((line, idx) => {
              const lineNo = idx + 1;
              const isHighlighted = lineNo >= startLine && lineNo <= endLine;
              return (
                <motion.div
                  key={lineNo}
                  animate={{
                    transform: isHighlighted ? 'translateX(3px)' : 'translateX(0px)',
                  }}
                  transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                  className={`flex items-start px-2 py-[0px] rounded transition-colors ${
                    isHighlighted ? `${activePalette.bg} ring-1 ring-inset ring-black/5` : ''
                  }`}
                >
                  <span className="w-5 shrink-0 select-none text-[10px] text-[#64748B] text-right pr-2">
                    {lineNo}
                  </span>
                  <code className="whitespace-pre">
                    <PythonSyntaxLine line={line || ' '} dimmed={!isHighlighted} />
                  </code>
                </motion.div>
              );
            })}
          </pre>
        </div>
      </div>

      {/* Right: Explanatory cards WITH concrete live execution example for presenting */}
      <div data-interactive="true" className="col-span-5 flex flex-col justify-center gap-2">
        {annotations.map((ann, idx) => {
          const isCurrent = idx === safeIdx;
          const pal = toneClasses(ann.accent);
          return (
            <button
              key={ann.title}
              type="button"
              onClick={() => onSelectStep(idx)}
              className={`pressable text-left rounded-2xl px-3.5 py-2.5 border transition-all cursor-pointer ${
                isCurrent
                  ? `${pal.bg} ${pal.border} shadow-sm`
                  : 'bg-white border-[#DCE3EE] opacity-80 hover:opacity-100'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-0.5">
                <span className={`font-display text-[15.5px] font-bold ${isCurrent ? pal.text : 'text-[#0F172A]'}`}>
                  {idx + 1}. {ann.title}
                </span>
                <span className={`tabular-math text-[11px] font-bold px-2 py-0.5 rounded-full ${pal.badgeBg}`}>
                  {ann.badge}
                </span>
              </div>
              <p className="text-[13px] leading-snug text-[#334155]">{ann.explanation}</p>
              <p className="mt-1 code-literal text-[11.5px] font-bold text-[#0F172A] bg-white/80 rounded-md px-2 py-0.5 border border-black/5 truncate">
                {ann.liveExample}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
};

/* ── SLIDE 30: ARQUITECTURA EN 4 MÓDULOS PYTHON Y CONTRASTE TABLA B1 ── */
const PARITY_ROWS = [
  { param: 'Vector del PIN «RED»', manual: 'P = (18, 4, 3)ᵀ', python: '[18, 4, 3]' },
  { param: 'det(K) mod 27', manual: '8 (Sarrus y Laplace)', python: '8' },
  { param: 'Inverso modular 8⁻¹', manual: '17 (Euclides ext.)', python: '17 (pow(8,-1,27))' },
  { param: 'Cifrado «RED»', manual: 'XBL (24, 1, 11)ᵀ', python: 'XBL [24, 1, 11]' },
  { param: 'Verificación K·K⁻¹ ≡ I₃', manual: 'Matriz Identidad I₃', python: 'True' },
];

export const Slide30PythonArchitecture: React.FC<SlideProps> = () => {
  const [activeTab, setActiveTab] = useState<'tabla' | 'hill' | 'min' | 'step' | 'menu'>('tabla');
  const activeScript = REAL_SCRIPTS.find((s) => s.id === activeTab);

  return (
    <SlideLayout
      title="Implementación Computacional: 4 Módulos Python"
      subtitle="Separación modular entre el núcleo algebraico en ℤ₂₇, scripts de validación y contraste con el desarrollo manual."
      slideNumber={30}
      sectionLabel="Código Python"
      bottomControls={
        <div className="flex items-center gap-2 bg-white border border-[#DCE3EE] rounded-full px-4 py-1.5 shadow-xs flex-wrap justify-center">
          <button
            type="button"
            onClick={() => setActiveTab('tabla')}
            className={`pressable text-[13px] font-bold px-3.5 py-1 rounded-full border cursor-pointer ${
              activeTab === 'tabla'
                ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                : 'bg-[#F8FAFC] text-[#475569] border-[#DCE3EE]'
            }`}
          >
            Tabla B1 (Contraste)
          </button>
          {REAL_SCRIPTS.map((sc) => (
            <button
              key={sc.id}
              type="button"
              onClick={() => setActiveTab(sc.id)}
              className={`pressable text-[13px] font-bold px-3.5 py-1 rounded-full border cursor-pointer ${
                activeTab === sc.id
                  ? 'bg-[#0F172A] text-white border-[#0F172A]'
                  : 'bg-[#F8FAFC] text-[#475569] border-[#DCE3EE]'
              }`}
            >
              {sc.shortLabel}
            </button>
          ))}
        </div>
      }
    >
      <div className="flex flex-col gap-3.5 h-full justify-center min-h-0">
        {/* 4 module cards (clickable to inspect each script directly) */}
        <div data-interactive="true" className="grid grid-cols-4 gap-3">
          {PYTHON_MODULES.map((mod, idx) => {
            const pal = toneClasses(mod.accent);
            const scriptId = (['hill', 'min', 'step', 'menu'] as const)[idx];
            const isSelected = activeTab === scriptId;
            return (
              <button
                key={mod.name}
                type="button"
                onClick={() => setActiveTab(scriptId)}
                className={`pressable text-left rounded-2xl p-3.5 border transition-all cursor-pointer ${
                  isSelected
                    ? `${pal.bg} ${pal.border} shadow-sm`
                    : 'surface-card hover:border-[#93C5FD]'
                }`}
              >
                <span className={`tabular-math text-[11px] font-bold px-2.5 py-0.5 rounded-full ${pal.badgeBg}`}>
                  Módulo {idx + 1} · {mod.role}
                </span>
                <h2 className="mt-2 code-literal text-[13px] font-extrabold text-[#0F172A] leading-snug">
                  {mod.name}
                </h2>
                <p className="mt-1 text-[13px] text-[#475569] leading-snug">{mod.summary}</p>
              </button>
            );
          })}
        </div>

        {/* Bottom panel: Tabla B1 OR real VS Code syntax-highlighted script + talking-point guide */}
        {activeTab === 'tabla' || !activeScript ? (
          <div className="surface-elevated rounded-2xl overflow-hidden">
            <div className="px-5 py-2 bg-[#EDF2F8] flex items-center justify-between">
              <span className="text-[13.5px] font-bold text-[#0F172A]">
                Tabla B1 · Contraste entre Cálculo Manual y Salida Computacional
              </span>
              <span className="text-[13.5px] font-bold text-[#047857]">Coincidencia 100% Exacta</span>
            </div>
            <table className="w-full text-left border-collapse text-[14.5px]">
              <thead>
                <tr className="border-b border-[#DCE3EE] text-[12.5px] font-bold text-[#64748B]">
                  <th className="py-2 px-4">Parámetro Validado</th>
                  <th className="py-2 px-4">Cálculo Manual</th>
                  <th className="py-2 px-4">Salida Python</th>
                  <th className="py-2 px-4 text-right">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDF2F8]">
                {PARITY_ROWS.map((r) => (
                  <tr key={r.param} className="bg-white">
                    <td className="py-2 px-4 font-semibold text-[#0F172A]">{r.param}</td>
                    <td className="py-2 px-4 tabular-math text-[14px] text-[#334155]">{r.manual}</td>
                    <td className="py-2 px-4 code-literal text-[14px] font-bold text-[#1D4ED8]">{r.python}</td>
                    <td className="py-2 px-4 text-right">
                      <span className="inline-flex items-center gap-1 text-[13.5px] font-bold text-[#047857]">
                        <CheckCircle2 className="w-4 h-4" /> Exacto
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="grid grid-cols-12 gap-4 items-stretch">
            <div className="col-span-8 surface-elevated rounded-2xl overflow-hidden border-[#CBD5E1]">
              <div className="px-4 py-1.5 bg-[#EDF2F8] border-b border-[#DCE3EE] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileCode2 className="w-4 h-4 text-[#1D4ED8]" />
                  <span className="code-literal text-[12.5px] font-bold text-[#0F172A]">
                    {activeScript.filename}
                  </span>
                </div>
                <span className="text-[12px] font-semibold text-[#475569]">{activeScript.role}</span>
              </div>
              <div className="px-3.5 py-2 bg-white">
                <pre className="code-literal text-[11.5px] leading-[1.38] m-0">
                  {activeScript.code.split('\n').map((ln, idx) => (
                    <div key={idx} className="flex">
                      <span className="w-5 text-right pr-2.5 text-[#64748B] select-none text-[10.5px]">
                        {idx + 1}
                      </span>
                      <code className="whitespace-pre">
                        <PythonSyntaxLine line={ln || ' '} />
                      </code>
                    </div>
                  ))}
                </pre>
              </div>
            </div>

            <div className="col-span-4 rounded-2xl bg-[#EFF6FF] border border-[#BFDBFE] p-4 flex flex-col justify-between gap-2.5">
              <div>
                <div className="flex items-center gap-2 text-[#1D4ED8] mb-2">
                  <Cpu className="w-4.5 h-4.5 shrink-0" />
                  <span className="font-display text-[16px] font-bold">
                    Responsabilidad del Módulo
                  </span>
                </div>
                <p className="text-[14px] text-[#1E3A8A] leading-relaxed">
                  {activeScript.modulePurpose}
                </p>
              </div>
              <div className="pt-2.5 border-t border-[#BFDBFE] space-y-1">
                <p className="text-[11.5px] font-bold text-[#1D4ED8]">Componentes clave</p>
                <div className="flex flex-wrap gap-1.5">
                  {activeScript.keyFunctions.map((fn) => (
                    <span
                      key={fn}
                      className="code-literal text-[11px] font-bold px-2 py-0.5 rounded-md bg-white border border-[#BFDBFE] text-[#0F172A]"
                    >
                      {fn}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </SlideLayout>
  );
};

/* ── SLIDE 31: CÓDIGO PYTHON REAL COLOREADO ESTILO VS CODE (1/2) · HILL.PY EN BUCLE AUTOMÁTICO ── */
export const Slide31CodeWalkthrough1: React.FC<SlideProps> = () => {
  const { index: activeIdx, isAuto, selectManual, resumeAuto } = useAutoCycle(
    HILL_CORE_ANNOTATIONS.length,
    3000,
    0,
  );

  return (
    <SlideLayout
      title="Código Python (1/2): Núcleo Algebraico en Hill.py"
      subtitle="Implementación exacta en enteros de Sarrus, cofactores, validación MCD(det K, 27) = 1 y matriz inversa K⁻¹."
      slideNumber={31}
      sectionLabel="Código Python"
      bottomControls={
        <div className="flex items-center gap-2 bg-white border border-[#DCE3EE] rounded-full px-4 py-1.5 shadow-xs">
          {HILL_CORE_ANNOTATIONS.map((a, idx) => (
            <button
              key={a.badge}
              type="button"
              onClick={() => selectManual(idx)}
              className={`pressable text-[13px] font-bold px-3.5 py-1 rounded-full border cursor-pointer ${
                activeIdx === idx
                  ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                  : 'bg-[#F8FAFC] text-[#475569] border-[#DCE3EE]'
              }`}
            >
              {idx + 1}. {a.badge}
            </button>
          ))}
          {!isAuto && (
            <button
              type="button"
              onClick={resumeAuto}
              className="pressable inline-flex items-center gap-1 text-[12.5px] font-bold px-3 py-1 rounded-full bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE] cursor-pointer"
            >
              <Play className="w-3 h-3 fill-current" /> Auto
            </button>
          )}
        </div>
      }
    >
      <AnimatedCodeStage
        filename="Hill.py — Núcleo Algebraico (Sarrus, Cofactores e Inversa)"
        code={HILL_CORE_CODE}
        annotations={HILL_CORE_ANNOTATIONS}
        activeStep={activeIdx}
        onSelectStep={selectManual}
      />
    </SlideLayout>
  );
};

/* ── SLIDE 32: CÓDIGO PYTHON (2/2) + COMPILADOR / EJECUTOR EN VIVO EN LA WEB ── */
export const Slide32CodeWalkthrough2: React.FC<SlideProps> = () => {
  const { index: activeAnnIdx, isAuto, selectManual, resumeAuto } = useAutoCycle(
    HILL_BLOCKS_ANNOTATIONS.length,
    3200,
    0,
  );
  const [runnerMode, setRunnerMode] = useState<RunnerMode>('min');
  const [liveInput, setLiveInput] = useState('RED');
  const [runNonce, setRunNonce] = useState(0);

  const activeAnn = HILL_BLOCKS_ANNOTATIONS[activeAnnIdx];
  const [startLine, endLine] = activeAnn.lines;
  const pal = toneClasses(activeAnn.accent);

  const execution = useMemo(
    () => runPythonSimulation(runnerMode, liveInput),
    [liveInput, runnerMode],
  );

  const triggerRun = (nextMode?: RunnerMode, nextWord?: string) => {
    if (nextMode) setRunnerMode(nextMode);
    if (nextWord !== undefined) setLiveInput(nextWord);
    setRunNonce((n) => n + 1);
  };

  return (
    <SlideLayout
      title="Código Python (2/2): Bloques y Ejecución en Consola"
      subtitle="Vectorización por bloques con relleno «X» y ejecución interactiva de los módulos del Anexo A y Anexo B."
      slideNumber={32}
      sectionLabel="Código Python"
      bottomControls={
        <div className="flex items-center gap-2 bg-white border border-[#DCE3EE] rounded-full px-4 py-1.5 shadow-xs flex-wrap justify-center">
          <span className="text-[12.5px] font-bold text-[#475569]">Script:</span>
          {(
            [
              ['min', 'Reto RED.py'],
              ['step', 'Paso a Paso.py'],
              ['menu', 'Menu Hill.py'],
              ['error', 'Error det=3'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => triggerRun(id)}
              className={`pressable text-[12.5px] font-bold px-3 py-1 rounded-full border cursor-pointer ${
                runnerMode === id
                  ? id === 'error'
                    ? 'bg-[#BE123C] text-white border-[#BE123C]'
                    : 'bg-[#047857] text-white border-[#047857]'
                  : 'bg-[#F8FAFC] text-[#475569] border-[#DCE3EE]'
              }`}
            >
              {label}
            </button>
          ))}
          <span className="w-[1px] h-4 bg-[#DCE3EE] mx-1" />
          <span className="text-[12.5px] font-bold text-[#475569]">Probar palabra:</span>
          {['RED', 'SISTEMA', 'CUSCO', 'INFORMATICA'].map((w) => (
            <button
              key={w}
              type="button"
              onClick={() => triggerRun(runnerMode === 'error' ? 'step' : runnerMode, w)}
              className={`pressable tabular-math text-[12px] font-bold px-2.5 py-1 rounded-full border cursor-pointer ${
                liveInput.toUpperCase() === w && runnerMode !== 'error'
                  ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                  : 'bg-[#F8FAFC] text-[#475569] border-[#DCE3EE]'
              }`}
            >
              {w}
            </button>
          ))}
        </div>
      }
    >
      <div className="grid grid-cols-12 gap-4 h-full min-h-0 items-stretch">
        {/* Left: Highlighted Python blocks + explanation */}
        <div className="col-span-6 flex flex-col gap-2.5 min-h-0">
          <div className="surface-elevated rounded-2xl overflow-hidden flex-1 min-h-0 flex flex-col">
            <div className="px-4 py-1.5 bg-[#EDF2F8] border-b border-[#DCE3EE] flex items-center justify-between">
              <span className="code-literal text-[12.5px] font-bold text-[#0F172A]">
                Hill.py — Vectorización, Relleno y Bloques
              </span>
              <div data-interactive="true" className="flex items-center gap-1">
                {HILL_BLOCKS_ANNOTATIONS.map((a, idx) => (
                  <button
                    key={a.badge}
                    type="button"
                    onClick={() => selectManual(idx)}
                    className={`pressable text-[10.5px] font-bold px-2 py-0.5 rounded-full cursor-pointer ${
                      idx === activeAnnIdx
                        ? 'bg-[#1D4ED8] text-white'
                        : 'bg-white text-[#475569] border border-[#DCE3EE]'
                    }`}
                  >
                    {idx + 1}
                  </button>
                ))}
                {!isAuto && (
                  <button
                    type="button"
                    onClick={resumeAuto}
                    title="Reanudar recorrido automático"
                    className="pressable inline-flex items-center gap-0.5 text-[10.5px] font-bold px-2 py-0.5 rounded-full bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE] cursor-pointer"
                  >
                    <Play className="w-2.5 h-2.5 fill-current" />
                  </button>
                )}
              </div>
            </div>

            <div className="px-3 py-1.5 bg-white flex-1 min-h-0 flex flex-col justify-center overflow-hidden">
              <pre className="code-literal text-[11.2px] leading-[1.33] m-0">
                {HILL_BLOCKS_CODE.split('\n').map((line, idx) => {
                  const n = idx + 1;
                  const on = n >= startLine && n <= endLine;
                  return (
                    <div
                      key={n}
                      className={`flex px-2 py-[0.5px] rounded transition-colors duration-200 ${
                        on ? `${pal.bg} ring-1 ring-inset ring-black/5` : ''
                      }`}
                    >
                      <span className="w-5 text-right pr-2 text-[#64748B] select-none text-[10.5px]">
                        {n}
                      </span>
                      <code className="whitespace-pre">
                        <PythonSyntaxLine line={line || ' '} dimmed={!on} />
                      </code>
                    </div>
                  );
                })}
              </pre>
            </div>
          </div>

          <div className={`rounded-2xl px-3.5 py-2.5 border shrink-0 ${pal.bg} ${pal.border}`}>
            <div className="flex items-center justify-between gap-2">
              <p className={`font-display text-[15px] font-bold ${pal.text}`}>{activeAnn.title}</p>
              <span className="code-literal text-[11px] font-bold text-[#0F172A] bg-white/80 px-2 py-0.5 rounded">
                {activeAnn.liveExample}
              </span>
            </div>
            <p className="mt-0.5 text-[13px] text-[#334155] leading-snug">{activeAnn.explanation}</p>
          </div>
        </div>

        {/* Right: LIVE Web Python Runner & Terminal Output */}
        <div
          data-interactive="true"
          className="col-span-6 surface-elevated rounded-2xl overflow-hidden flex flex-col border-[#CBD5E1] min-h-0"
        >
          {/* Interactive run bar */}
          <div className="px-3.5 py-2 bg-[#EDF2F8] border-b border-[#DCE3EE] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <Terminal className="w-4 h-4 text-[#047857] shrink-0" />
              <span className="text-[13px] font-bold text-[#0F172A] truncate">
                Terminal Python en Vivo
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <input
                type="text"
                value={liveInput}
                maxLength={12}
                aria-label="Texto de entrada para ejecutar en consola Python"
                onChange={(e) => {
                  setLiveInput(e.target.value);
                  if (runnerMode === 'error') setRunnerMode('step');
                }}
                placeholder="Texto..."
                className="w-28 rounded-lg bg-white border border-[#CBD5E1] px-2.5 py-1 code-literal text-[12px] font-bold uppercase text-[#0F172A] focus:border-[#1D4ED8] outline-none"
              />
              <button
                type="button"
                onClick={() => triggerRun()}
                className="pressable inline-flex items-center gap-1 rounded-lg bg-[#047857] hover:bg-[#065F46] text-white px-3 py-1 text-[12px] font-bold cursor-pointer"
              >
                <Play className="w-3 h-3 fill-current" /> Ejecutar
              </button>
            </div>
          </div>

          {/* Animated line-by-line terminal execution */}
          <div className="p-3.5 bg-[#FAFCFF] flex-1 min-h-0 overflow-y-auto thin-scroll code-literal text-[12px] leading-[1.52]">
            <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-[#E2E8F0]">
              <p className="text-[#1D4ED8] font-bold truncate">
                <span className="text-[#047857]">PS&gt;</span> {execution.command}
              </p>
              <span
                className={`inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                  execution.status === 'ok'
                    ? 'bg-[#D1FAE5] text-[#065F46]'
                    : 'bg-[#FFE4E6] text-[#9F1239]'
                }`}
              >
                {execution.status === 'ok' ? (
                  <CheckCircle2 className="w-3 h-3" />
                ) : (
                  <XCircle className="w-3 h-3" />
                )}
                {execution.status === 'ok' ? 'Exit 0' : 'ValueError'}
              </span>
            </div>

            <div key={`${runnerMode}-${liveInput}-${runNonce}`} className="space-y-0.5">
              {execution.lines.map((ln, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, transform: 'translateX(-6px)' }}
                  animate={{ opacity: 1, transform: 'translateX(0px)' }}
                  transition={{ duration: 0.16, delay: idx * 0.035, ease: [0.23, 1, 0.32, 1] }}
                  className={
                    ln.includes('ValueError') || ln.includes('Traceback')
                      ? 'text-[#BE123C] font-bold'
                      : ln.includes('True') ||
                          ln.includes('exitosa') ||
                          ln.includes('¡SÍ!') ||
                          ln.includes('coincide 100%') ||
                          ln.includes('invertible')
                        ? 'text-[#047857] font-bold'
                        : ln.startsWith('══') || ln.startsWith('╔') || ln.startsWith('║') || ln.startsWith('╚')
                          ? 'text-[#5B21B6] font-bold'
                          : ln.startsWith('>>>')
                            ? 'text-[#1D4ED8] font-semibold'
                            : 'text-[#0F172A]'
                  }
                >
                  {ln || '\u00A0'}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
};
