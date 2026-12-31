import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  FileCode2,
  Maximize2,
  Play,
  Terminal,
  XCircle,
} from 'lucide-react';
import { SlideProps } from '../types/presentation';
import { SlideLayout } from '../components/SlidePrimitives';
import { MatrixGrid, toneClasses } from '../components/MathBlocks';
import { PythonSyntaxLine } from '../components/PythonSyntax';
import { FullCodeModal } from '../components/FullCodeModal';
import { FullAnnotatedScript } from '../data/fullAnnotatedScripts';
import {
  HILL_BLOCKS_ANNOTATIONS,
  HILL_BLOCKS_CODE,
  HILL_CORE_ANNOTATIONS,
  HILL_CORE_CODE,
  PYTHON_MODULES,
  REAL_SCRIPTS,
  RunnerMode,
  runPythonSimulation,
} from '../data/pythonCode';
import {
  ALFABETO,
  analizarClave,
  DEFAULT_KEY_K,
  determinanteSarrus,
  PRESET_KEYS,
  procesarTextoHill,
} from '../lib/hillMath';
import { useAutoCycle } from '../hooks/useAutoCycle';

/* Button that opens the complete commented script (Annex A layout) */
const FullCodeButton: React.FC<{ onClick: () => void; compact?: boolean }> = ({ onClick, compact }) => (
  <button
    type="button"
    data-interactive="true"
    onClick={onClick}
    className={`print-hide pressable inline-flex items-center gap-1 rounded-full bg-[#0F172A] hover:bg-[#1E293B] text-white font-bold cursor-pointer shrink-0 ${
      compact ? 'text-[10.5px] px-2.5 py-0.5' : 'text-[12.5px] px-3.5 py-1'
    }`}
  >
    <Maximize2 className={compact ? 'w-3 h-3' : 'w-3.5 h-3.5'} />
    Ver código completo
  </button>
);

/* ── SLIDE 30: ARQUITECTURA EN 4 MÓDULOS PYTHON + ENTRADA/PROCESO/SALIDA + TABLA B1 ── */
const PARITY_ROWS = [
  { param: 'Vector del PIN «RED»', manual: 'P = (18, 4, 3)ᵀ', python: '[18, 4, 3]' },
  { param: 'det(K) mod 27', manual: '8 (Sarrus y Laplace)', python: '8' },
  { param: 'Inverso modular 8⁻¹', manual: '17 (Euclides ext.)', python: '17 (pow(8,-1,27))' },
  { param: 'Cifrado «RED»', manual: 'XBL (24, 1, 11)ᵀ', python: 'XBL [24, 1, 11]' },
  { param: 'Verificación K·K⁻¹ ≡ I₃', manual: 'Matriz Identidad I₃', python: 'True' },
];

export const Slide30PythonArchitecture: React.FC<SlideProps> = () => {
  const [activeTab, setActiveTab] = useState<'tabla' | 'hill' | 'min' | 'step' | 'menu'>('tabla');
  const [codeOpen, setCodeOpen] = useState(false);
  const activeScript = REAL_SCRIPTS.find((s) => s.id === activeTab);
  const modalScriptId: FullAnnotatedScript['id'] = activeTab === 'tabla' ? 'hill' : activeTab;

  return (
    <SlideLayout
      title="Implementación Computacional: 4 Módulos Python"
      subtitle="Separación modular: Hill.py concentra las funciones matemáticas y los demás scripts las importan para cifrar, trazar y validar."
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
          <span className="print-hide w-[1px] h-4 bg-[#DCE3EE] mx-0.5" />
          <FullCodeButton onClick={() => setCodeOpen(true)} />
        </div>
      }
    >
      <FullCodeModal open={codeOpen} initialScriptId={modalScriptId} onClose={() => setCodeOpen(false)} />
      <div className="flex flex-col gap-3 h-full justify-center min-h-0">
        {/* Conceptual architecture flow strip */}
        <div className="rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] px-4 py-1.5 flex items-center justify-between gap-2 flex-wrap text-[12.5px]">
          <span className="font-bold text-[#1E40AF]">Flujo modular (Python + NumPy):</span>
          <div className="flex items-center gap-2 flex-wrap tabular-math font-bold">
            <span className="px-2.5 py-0.5 rounded-md bg-[#1D4ED8] text-white">Hill.py (Motor)</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#1D4ED8]" />
            <span className="px-2 py-0.5 rounded-md bg-white border border-[#BFDBFE] text-[#0F172A]">
              from Hill import ...
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-[#1D4ED8]" />
            <span className="text-[#047857]">Prueba RED</span>
            <span className="text-[#94A3B8]">·</span>
            <span className="text-[#B45309]">Paso a Paso</span>
            <span className="text-[#94A3B8]">·</span>
            <span className="text-[#5B21B6]">Menú Consola</span>
          </div>
        </div>

        {/* 4 module cards */}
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
                className={`pressable text-left rounded-2xl p-3 border transition-all cursor-pointer ${
                  isSelected
                    ? `${pal.bg} ${pal.border} shadow-sm`
                    : 'surface-card hover:border-[#93C5FD]'
                }`}
              >
                <span className={`tabular-math text-[11px] font-bold px-2 py-0.5 rounded-full ${pal.badgeBg}`}>
                  Módulo {idx + 1} · {mod.role}
                </span>
                <h2 className="mt-1.5 code-literal text-[12.5px] font-extrabold text-[#0F172A] leading-snug">
                  {mod.name}
                </h2>
                <p className="mt-1 text-[12.5px] text-[#475569] leading-snug">{mod.summary}</p>
              </button>
            );
          })}
        </div>

        {/* Bottom panel: Tabla B1 OR selected script + friendly Entrada/Proceso/Salida card */}
        {activeTab === 'tabla' || !activeScript ? (
          <div className="surface-elevated rounded-2xl overflow-hidden">
            <div className="px-4 py-2 bg-[#EDF2F8] flex items-center justify-between">
              <span className="text-[13px] font-bold text-[#0F172A]">
                Tabla B1 · Contraste entre Cálculo Manual y Salida Computacional
              </span>
              <span className="text-[13px] font-bold text-[#047857]">Coincidencia 100% Exacta</span>
            </div>
            <table className="w-full text-left border-collapse text-[14px]">
              <thead>
                <tr className="border-b border-[#DCE3EE] text-[12px] font-bold text-[#64748B]">
                  <th className="py-1.5 px-4">Parámetro Validado</th>
                  <th className="py-1.5 px-4">Cálculo Manual</th>
                  <th className="py-1.5 px-4">Salida Python</th>
                  <th className="py-1.5 px-4 text-right">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDF2F8]">
                {PARITY_ROWS.map((r) => (
                  <tr key={r.param} className="bg-white">
                    <td className="py-1.5 px-4 font-semibold text-[#0F172A]">{r.param}</td>
                    <td className="py-1.5 px-4 tabular-math text-[13.5px] text-[#334155]">{r.manual}</td>
                    <td className="py-1.5 px-4 code-literal text-[13.5px] font-bold text-[#1D4ED8]">{r.python}</td>
                    <td className="py-1.5 px-4 text-right">
                      <span className="inline-flex items-center gap-1 text-[13px] font-bold text-[#047857]">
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
            <div className="col-span-7 surface-elevated rounded-2xl overflow-hidden border-[#CBD5E1]">
              <div className="px-4 py-1.5 bg-[#EDF2F8] border-b border-[#DCE3EE] flex items-center justify-between">
                <div className="flex items-center gap-2 min-w-0">
                  <FileCode2 className="w-4 h-4 text-[#1D4ED8] shrink-0" />
                  <span className="code-literal text-[12px] font-bold text-[#0F172A] truncate">
                    {activeScript.filename}
                  </span>
                </div>
                <span className="text-[11.5px] font-semibold text-[#475569] shrink-0">
                  {activeScript.role}
                </span>
              </div>
              <div className="px-3.5 py-2 bg-white">
                <pre className="code-literal text-[11px] leading-[1.36] m-0">
                  {activeScript.code.split('\n').map((ln, idx) => (
                    <div key={idx} className="flex">
                      <span className="w-5 text-right pr-2 text-[#64748B] select-none text-[10px]">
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

            <div className="col-span-5 rounded-2xl bg-[#F8FAFF] border border-[#BFDBFE] p-3.5 flex flex-col justify-between gap-2">
              <div>
                <div className="flex items-center gap-2 text-[#1D4ED8] mb-1">
                  <Cpu className="w-4 h-4 shrink-0" />
                  <span className="font-display text-[15px] font-bold">
                    ¿Qué hace este archivo?
                  </span>
                </div>
                <p className="text-[13px] text-[#1E3A8A] leading-snug">
                  {activeScript.modulePurpose}
                </p>
              </div>

              <div className="space-y-1.5 text-[12px]">
                <div className="rounded-lg bg-white border border-[#DCE3EE] px-2.5 py-1.5">
                  <strong className="text-[#047857]">Entrada:</strong>{' '}
                  <span className="text-[#334155]">{activeScript.inputLabel}</span>
                </div>
                <div className="rounded-lg bg-white border border-[#DCE3EE] px-2.5 py-1.5">
                  <strong className="text-[#1D4ED8]">Proceso:</strong>{' '}
                  <span className="text-[#334155]">{activeScript.processLabel}</span>
                </div>
                <div className="rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] px-2.5 py-1.5">
                  <strong className="text-[#065F46]">Salida:</strong>{' '}
                  <span className="text-[#065F46] font-semibold">{activeScript.outputLabel}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </SlideLayout>
  );
};

/* ── SLIDE 31: CÓDIGO PYTHON (1/2) · PROBADOR INTERACTIVO DE CADA FUNCIÓN DE HILL.PY ── */
const ALPHABET_SAMPLES = ['RED', 'CUSCO', 'ÑANDU', 'BANCO'];

export const Slide31CodeWalkthrough1: React.FC<SlideProps> = () => {
  const { index: activeIdx, isAuto, selectManual, resumeAuto } = useAutoCycle(
    HILL_CORE_ANNOTATIONS.length,
    3600,
    0,
  );
  const [sampleWord, setSampleWord] = useState('ÑANDU');
  const [presetKeyIdx, setPresetKeyIdx] = useState(0);
  const [codeOpen, setCodeOpen] = useState(false);

  const activeAnn = HILL_CORE_ANNOTATIONS[activeIdx];
  const [startLine, endLine] = activeAnn.lines;
  const activePalette = toneClasses(activeAnn.accent);
  const lines = HILL_CORE_CODE.split('\n');

  const activePreset = PRESET_KEYS[presetKeyIdx];
  const sarrusRes = useMemo(() => determinanteSarrus(activePreset.matrix), [activePreset]);
  const keyRes = useMemo(() => analizarClave(activePreset.matrix), [activePreset]);

  const cleanSample = sampleWord
    .toUpperCase()
    .replace(/[^A-ZÑ]/g, '')
    .slice(0, 10) || 'RED';

  return (
    <SlideLayout
      title="Código Python (1/2): Probador de Funciones de Hill.py"
      subtitle="Selecciona cada función del núcleo algebraico y comprueba al instante su salida amigable con palabras o matrices válidas e inválidas."
      slideNumber={31}
      sectionLabel="Código Python"
      bottomControls={
        <div className="flex items-center gap-2 bg-white border border-[#DCE3EE] rounded-full px-4 py-1.5 shadow-xs flex-wrap justify-center">
          {HILL_CORE_ANNOTATIONS.map((a, idx) => (
            <button
              key={a.badge}
              type="button"
              onClick={() => selectManual(idx)}
              className={`pressable text-[12.5px] font-bold px-3.5 py-1 rounded-full border cursor-pointer ${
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
              className="pressable inline-flex items-center gap-1 text-[12px] font-bold px-3 py-1 rounded-full bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE] cursor-pointer"
            >
              <Play className="w-3 h-3 fill-current" /> Auto
            </button>
          )}
        </div>
      }
    >
      <div className="grid grid-cols-12 gap-4 h-full min-h-0 items-stretch">
        {/* Left: Highlighted Hill.py source code */}
        <div className="col-span-6 surface-elevated rounded-2xl overflow-hidden flex flex-col border-[#CBD5E1]">
          <div className="px-4 py-1.5 bg-[#EDF2F8] border-b border-[#DCE3EE] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <FileCode2 className="w-4 h-4 text-[#1D4ED8] shrink-0" />
              <span className="code-literal text-[12px] font-bold text-[#0F172A] truncate">
                Hill.py — Núcleo Algebraico
              </span>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <span
                className={`tabular-math text-[11px] font-bold px-2.5 py-0.5 rounded-full whitespace-nowrap shrink-0 ${activePalette.badgeBg}`}
              >
                Líneas {startLine}–{endLine}
              </span>
              <FullCodeButton compact onClick={() => setCodeOpen(true)} />
            </div>
          </div>
          <FullCodeModal open={codeOpen} initialScriptId="hill" onClose={() => setCodeOpen(false)} />

          <div className="px-2.5 py-1.5 bg-white flex-1 flex flex-col justify-center overflow-hidden">
            <pre className="code-literal text-[10.8px] leading-[1.28] m-0">
              {lines.map((line, idx) => {
                const lineNo = idx + 1;
                const isHighlighted = lineNo >= startLine && lineNo <= endLine;
                return (
                  <motion.div
                    key={lineNo}
                    animate={{
                      transform: isHighlighted ? 'translateX(3px)' : 'translateX(0px)',
                    }}
                    transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                    className={`flex items-start px-1.5 py-[0px] rounded transition-colors ${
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

        {/* Right: Concept + Live Friendly Function Tester */}
        <div data-interactive="true" className="col-span-6 flex flex-col gap-3 min-h-0 justify-between">
          {/* Concept explanation card */}
          <div className={`rounded-2xl p-4 border ${activePalette.bg} ${activePalette.border}`}>
            <div className="flex items-center justify-between gap-2 mb-1">
              <h2 className={`font-display text-[18px] font-bold ${activePalette.text}`}>
                {activeIdx + 1}. {activeAnn.title}
              </h2>
              <span className={`tabular-math text-[11px] font-bold px-2.5 py-0.5 rounded-full ${activePalette.badgeBg}`}>
                {activeAnn.badge}
              </span>
            </div>
            <p className="text-[14px] text-[#1E293B] leading-snug">{activeAnn.explanation}</p>
          </div>

          {/* Interactive friendly output box tailored to the active function */}
          <div className="surface-elevated rounded-2xl p-4 flex-1 flex flex-col justify-between gap-3 border-[#CBD5E1]">
            {activeIdx === 0 ? (
              /* TESTER 1: ALFABETO Z27 */
              <>
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-[13px] font-bold text-[#0F172A]">
                    Probar conversión en ℤ₂₇:
                  </span>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {ALPHABET_SAMPLES.map((w) => (
                      <button
                        key={w}
                        type="button"
                        onClick={() => {
                          selectManual(0);
                          setSampleWord(w);
                        }}
                        className={`pressable tabular-math text-[12px] font-bold px-2.5 py-0.5 rounded-full border cursor-pointer ${
                          cleanSample === w
                            ? 'bg-[#B45309] text-white border-[#B45309]'
                            : 'bg-[#F8FAFC] text-[#334155] border-[#DCE3EE]'
                        }`}
                      >
                        {w}
                      </button>
                    ))}
                  </div>
                </div>

                <input
                  type="text"
                  value={sampleWord}
                  maxLength={10}
                  aria-label="Palabra para probar índices en Z27"
                  onChange={(e) => {
                    selectManual(0);
                    setSampleWord(e.target.value);
                  }}
                  placeholder="Escribe una palabra..."
                  className="w-full rounded-xl bg-[#F6F8FB] border border-[#CBD5E1] px-3 py-1.5 tabular-math text-[16px] font-bold uppercase text-[#0F172A] focus:border-[#1D4ED8] outline-none"
                />

                <div>
                  <p className="text-[12px] font-bold text-[#64748B] mb-2">
                    Salida de <code className="code-literal text-[#1D4ED8]">ALFABETO.index(letra)</code>:
                  </p>
                  <div className="flex items-center gap-2 flex-wrap">
                    {[...cleanSample].map((ch, i) => (
                      <div
                        key={`${ch}-${i}`}
                        className={`rounded-xl px-3 py-2 border text-center tabular-math ${
                          ch === 'Ñ'
                            ? 'bg-[#FFFBEB] border-[#F59E0B] text-[#92400E]'
                            : 'bg-[#EFF6FF] border-[#BFDBFE] text-[#1E3A8A]'
                        }`}
                      >
                        <div className="font-display text-[18px] font-extrabold leading-none">{ch}</div>
                        <div className="mt-1 text-[12px] font-bold">→ {ALFABETO.indexOf(ch)}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] px-3.5 py-2 tabular-math text-[13px] font-bold text-[#065F46]">
                  Vector generado: [{[...cleanSample].map((ch) => ALFABETO.indexOf(ch)).join(', ')}] · Módulo = 27 · Bloques = 3
                </div>
              </>
            ) : (
              /* TESTERS 2, 3, 4: SARRUS, COFACTORES, INVERSA MODULAR */
              <>
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-[12.5px] font-bold text-[#0F172A]">
                    Probar matriz de entrada M:
                  </span>
                  <div className="flex items-center gap-1 flex-wrap">
                    {PRESET_KEYS.map((pk, idx) => (
                      <button
                        key={pk.label}
                        type="button"
                        onClick={() => {
                          selectManual(activeIdx);
                          setPresetKeyIdx(idx);
                        }}
                        className={`pressable text-[11.5px] font-bold px-2.5 py-1 rounded-full border cursor-pointer ${
                          presetKeyIdx === idx
                            ? idx >= 2
                              ? 'bg-[#BE123C] text-white border-[#BE123C]'
                              : 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                            : 'bg-[#F8FAFC] text-[#334155] border-[#DCE3EE]'
                        }`}
                      >
                        {idx === 0 ? 'K (det=8)' : idx === 1 ? 'Alterna (det=1)' : idx === 2 ? 'Singular (0)' : 'Múltiplo 3 (3)'}
                      </button>
                    ))}
                  </div>
                </div>

                {activeIdx === 1 && (
                  /* Output of determinante_sarrus(M) */
                  <div className="flex flex-col gap-2.5">
                    <div className="matrix-eq-row flex items-center justify-around gap-3">
                      <MatrixGrid values={activePreset.matrix} label="Entrada M" tone="cobalt" size="xs" />
                      <div className="space-y-1.5 tabular-math text-[13px]">
                        <div className="rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] px-3 py-1.5 text-[#065F46]">
                          <strong>Diagonales (+):</strong> {sarrusRes.posTerms.join(' + ')} = <strong>{sarrusRes.posSum}</strong>
                        </div>
                        <div className="rounded-lg bg-[#FFF1F2] border border-[#FECDD3] px-3 py-1.5 text-[#9F1239]">
                          <strong>Diagonales (−):</strong> {sarrusRes.negTerms.join(' + ')} = <strong>{sarrusRes.negSum}</strong>
                        </div>
                        <div className="rounded-lg bg-[#EFF6FF] border border-[#BFDBFE] px-3 py-1.5 text-[#1E3A8A] font-bold">
                          return {sarrusRes.posSum} − {sarrusRes.negSum} = <span className="text-[16px] text-[#1D4ED8]">{sarrusRes.detRaw}</span> (mod 27 → {sarrusRes.detMod})
                        </div>
                      </div>
                    </div>
                    <div
                      className={`rounded-xl px-3.5 py-2 text-[13px] font-bold flex items-center gap-2 ${
                        keyRes.valid
                          ? 'bg-[#ECFDF5] border border-[#A7F3D0] text-[#065F46]'
                          : 'bg-[#FFF1F2] border border-[#FECDD3] text-[#9F1239]'
                      }`}
                    >
                      {keyRes.valid ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 shrink-0 text-[#047857]" />
                          <span>MCD({sarrusRes.detMod}, 27) = 1 → Entero exacto sin decimales, clave aceptada.</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4 shrink-0 text-[#BE123C]" />
                          <span>MCD({sarrusRes.detMod}, 27) = {keyRes.mcd} ≠ 1 → Múltiplo de 3; será rechazada al invertir.</span>
                        </>
                      )}
                    </div>
                  </div>
                )}

                {activeIdx === 2 && (
                  /* Output of matriz_cofactores(M) */
                  <div className="flex flex-col gap-2.5">
                    <div className="matrix-eq-row flex items-center justify-around gap-3">
                      <MatrixGrid values={activePreset.matrix} label="Entrada M" tone="cobalt" size="xs" />
                      <ArrowRight className="w-5 h-5 text-[#5B21B6] shrink-0" />
                      <MatrixGrid values={keyRes.cofMatrix} label="return Cof(M) % 27" tone="violet" size="xs" />
                    </div>
                    <div className="rounded-xl bg-[#F5F3FF] border border-[#DDD6FE] px-3.5 py-2 tabular-math text-[12.5px] text-[#4C1D95]">
                      <strong>Ejemplo C₁₁:</strong> quita fila 1 y col 1 → menor 2×2 → signo (+) → residuo mod 27 ={' '}
                      <strong className="text-[14px]">{keyRes.cofMatrix[0][0]}</strong>. Todas las entradas quedan en [0, 26].
                    </div>
                  </div>
                )}

                {activeIdx === 3 && (
                  /* Output of inversa_modular(M) */
                  keyRes.valid && keyRes.invMatrix ? (
                    <div className="flex flex-col gap-2.5">
                      <div className="matrix-eq-row flex items-center justify-around gap-3">
                        <MatrixGrid values={keyRes.adjMatrix} label="Adj(M) = Cofᵀ" tone="amber" size="xs" />
                        <span className="tabular-math text-[14px] font-extrabold text-[#5B21B6]">
                          × {keyRes.invDet} (mod 27) →
                        </span>
                        <MatrixGrid values={keyRes.invMatrix} label="return K⁻¹" tone="violet" size="xs" />
                      </div>
                      <div className="rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] px-3.5 py-2 tabular-math text-[12.5px] font-bold text-[#065F46] flex items-center justify-between gap-2 flex-wrap">
                        <span>
                          det = {keyRes.detMod} · pow({keyRes.detMod}, -1, 27) = {keyRes.invDet}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-white border border-[#A7F3D0] text-[#047857]">
                          ✓ K · K⁻¹ ≡ I₃
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-xl bg-[#FFF4F6] border border-[#FECDD3] p-3.5 space-y-1.5 text-[13px] text-[#9F1239]">
                      <div className="flex items-center gap-2 font-bold text-[#BE123C]">
                        <XCircle className="w-4.5 h-4.5 shrink-0" />
                        <span>raise ValueError(&quot;M no es invertible mod 27&quot;)</span>
                      </div>
                      <p className="text-[#881337] leading-snug">{keyRes.failureReason}</p>
                      <p className="tabular-math text-[12px] font-bold text-[#BE123C]">
                        det = {keyRes.detMod} · MCD({keyRes.detMod}, 27) = {keyRes.mcd} ≠ 1 → Sin inverso modular
                      </p>
                    </div>
                  )
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </SlideLayout>
  );
};

/* ── SLIDE 32: CÓDIGO PYTHON (2/2) · PIPELINE VISUAL DE FUNCIONES + TERMINAL ── */
export const Slide32CodeWalkthrough2: React.FC<SlideProps> = () => {
  const { index: activeAnnIdx, isAuto, selectManual, resumeAuto } = useAutoCycle(
    HILL_BLOCKS_ANNOTATIONS.length,
    3600,
    0,
  );
  const [runnerMode, setRunnerMode] = useState<RunnerMode>('min');
  const [liveInput, setLiveInput] = useState('BANCO SEGURO');
  const [runNonce, setRunNonce] = useState(0);
  const [codeOpen, setCodeOpen] = useState(false);

  const activeAnn = HILL_BLOCKS_ANNOTATIONS[activeAnnIdx];
  const [startLine, endLine] = activeAnn.lines;
  const pal = toneClasses(activeAnn.accent);

  const hillRes = useMemo(
    () => procesarTextoHill(liveInput || 'RED', DEFAULT_KEY_K),
    [liveInput],
  );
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
      title="Código Python (2/2): Flujo por Bloques y Terminal"
      subtitle="Escribe cualquier palabra o frase para probar cada función paso a paso a la izquierda y ver la salida real en la Terminal a la derecha."
      slideNumber={32}
      sectionLabel="Código Python"
      bottomControls={
        <div className="flex items-center gap-1.5 bg-white border border-[#DCE3EE] rounded-full px-3.5 py-1.5 shadow-xs flex-wrap justify-center">
          <span className="text-[12px] font-bold text-[#475569]">Script:</span>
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
              className={`pressable text-[12px] font-bold px-3 py-1 rounded-full border cursor-pointer ${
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
          <span className="w-[1px] h-4 bg-[#DCE3EE] mx-0.5" />
          <span className="text-[12px] font-bold text-[#475569]">Probar:</span>
          {['RED', 'SISTEMA', 'BANCO SEGURO', 'ALGEBRA LINEAL'].map((w) => (
            <button
              key={w}
              type="button"
              onClick={() => triggerRun(runnerMode === 'error' ? 'step' : runnerMode, w)}
              className={`pressable tabular-math text-[11.5px] font-bold px-2.5 py-1 rounded-full border cursor-pointer ${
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
        {/* Left: Highlighted Python blocks + Friendly Live Pipeline Output */}
        <div className="col-span-6 flex flex-col gap-2.5 min-h-0">
          <div className="surface-elevated rounded-2xl overflow-hidden flex flex-col shrink-0">
            <div className="px-3.5 py-1.5 bg-[#EDF2F8] border-b border-[#DCE3EE] flex items-center justify-between gap-2">
              <span className="code-literal text-[12px] font-bold text-[#0F172A] truncate">
                Hill.py — Bloques
              </span>
              <div data-interactive="true" className="flex flex-wrap items-center gap-1 shrink-0 max-w-full">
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
                    {idx + 1}. {a.badge}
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
                <FullCodeButton compact onClick={() => setCodeOpen(true)} />
              </div>
            </div>
            <FullCodeModal
              open={codeOpen}
              initialScriptId={runnerMode === 'error' ? 'hill' : runnerMode}
              onClose={() => setCodeOpen(false)}
            />

            <div className="px-2.5 py-1.5 bg-white overflow-hidden">
              <pre className="code-literal text-[10.4px] leading-[1.27] m-0">
                {HILL_BLOCKS_CODE.split('\n').map((line, idx) => {
                  const n = idx + 1;
                  const on = n >= startLine && n <= endLine;
                  return (
                    <div
                      key={n}
                      className={`flex px-1.5 py-[0px] rounded transition-colors duration-200 ${
                        on ? `${pal.bg} ring-1 ring-inset ring-black/5` : ''
                      }`}
                    >
                      <span className="w-5 text-right pr-2 text-[#64748B] select-none text-[9.5px]">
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

          {/* Friendly real-time visual output of each function on the typed word/phrase */}
          <div className="surface-card rounded-2xl px-3 py-2 flex-1 min-h-0 flex flex-col justify-between gap-1 bg-[#FAFBFD]">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[12px] font-bold text-[#1D4ED8]">
                Salida amigable función por función · «{liveInput || 'RED'}»
              </span>
              <span className="tabular-math text-[11px] font-bold text-[#047857]">
                {hillRes.blocks.length} {hillRes.blocks.length === 1 ? 'bloque' : 'bloques'}
              </span>
            </div>

            <div className="space-y-1 tabular-math text-[11.5px] leading-[1.4]">
              <div
                className={`rounded-lg px-2.5 py-0.5 border flex items-center justify-between gap-2 ${
                  activeAnnIdx === 0 ? 'bg-[#F5F3FF] border-[#C4B5FD]' : 'bg-white border-[#E2E8F0]'
                }`}
              >
                <span className="font-bold text-[#5B21B6] shrink-0">1. texto_a_vector()</span>
                <span className="text-[#334155] truncate">
                  {hillRes.clean} → [{hillRes.blocks.flatMap((b) => b.plainVec).slice(0, 6).join(', ')}
                  {hillRes.clean.length > 6 ? ', …' : ''}]
                </span>
              </div>

              <div
                className={`rounded-lg px-2.5 py-0.5 border flex items-center justify-between gap-2 ${
                  activeAnnIdx === 1 ? 'bg-[#FFFBEB] border-[#FCD34D]' : 'bg-white border-[#E2E8F0]'
                }`}
              >
                <span className="font-bold text-[#B45309] shrink-0">2. rellenar_bloque()</span>
                <span className="text-[#334155] truncate">
                  {hillRes.blocks.map((b) => b.plainChars).join(' | ')}{' '}
                  <strong className="text-[#B45309]">
                    ({hillRes.padCount > 0 ? `+${hillRes.padCount} X` : 'exacto'})
                  </strong>
                </span>
              </div>

              <div
                className={`rounded-lg px-2.5 py-0.5 border flex items-center justify-between gap-2 ${
                  activeAnnIdx === 2 ? 'bg-[#ECFDF5] border-[#6EE7B7]' : 'bg-white border-[#E2E8F0]'
                }`}
              >
                <span className="font-bold text-[#047857] shrink-0">3. cifrar / descifrar</span>
                <span className="truncate">
                  <strong className="text-[#B45309]">
                    {hillRes.blocks.map((b) => b.cipherChars).join('|')}
                  </strong>{' '}
                  →{' '}
                  <strong className="text-[#047857]">
                    {hillRes.recoveredText} ✓
                  </strong>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Clean Interactive Terminal */}
        <div
          data-interactive="true"
          className="col-span-6 surface-elevated rounded-2xl overflow-hidden flex flex-col border-[#CBD5E1] min-h-0"
        >
          <div className="px-3.5 py-2 bg-[#EDF2F8] border-b border-[#DCE3EE] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <Terminal className="w-4 h-4 text-[#047857] shrink-0" />
              <span className="text-[13px] font-bold text-[#0F172A] truncate">Terminal</span>
            </div>

            <div className="flex items-center gap-1.5">
              <input
                type="text"
                value={liveInput}
                maxLength={28}
                aria-label="Texto de entrada para ejecutar en consola Python"
                onChange={(e) => {
                  setLiveInput(e.target.value);
                  if (runnerMode === 'error') setRunnerMode('step');
                }}
                placeholder="Palabra o frase..."
                className="w-36 rounded-lg bg-white border border-[#CBD5E1] px-2.5 py-1 code-literal text-[12px] font-bold uppercase text-[#0F172A] focus:border-[#1D4ED8] outline-none"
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

          <div className="p-3.5 bg-[#FAFCFF] flex-1 min-h-0 overflow-y-auto thin-scroll code-literal text-[11.8px] leading-[1.5]">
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
                  transition={{ duration: 0.16, delay: idx * 0.03, ease: [0.23, 1, 0.32, 1] }}
                  className={
                    ln.includes('ValueError') || ln.includes('Traceback')
                      ? 'text-[#BE123C] font-bold'
                      : ln.includes('True') ||
                          ln.includes('exitosa') ||
                          ln.includes('¡SÍ!') ||
                          ln.includes('coincide 100%') ||
                          ln.includes('invertible')
                        ? 'text-[#047857] font-bold'
                        : ln.startsWith('══') ||
                            ln.startsWith('╔') ||
                            ln.startsWith('║') ||
                            ln.startsWith('╚')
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
