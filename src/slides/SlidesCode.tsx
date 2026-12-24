import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, FileCode2, Terminal, XCircle } from 'lucide-react';
import { SlideProps } from '../types/presentation';
import { SlideLayout } from '../components/SlidePrimitives';
import { StepReveal, toneClasses } from '../components/MathBlocks';
import {
  CodeAnnotation,
  CONSOLE_SCENARIOS,
  HILL_BLOCKS_ANNOTATIONS,
  HILL_BLOCKS_CODE,
  HILL_CORE_ANNOTATIONS,
  HILL_CORE_CODE,
  PYTHON_MODULES,
} from '../data/pythonCode';

/* Reusable animated highlighter-sweep Python code viewer */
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
    <div className="grid grid-cols-12 gap-5 h-full items-stretch">
      {/* Left: Crisp daylight code sheet with animated line highlighter */}
      <div className="col-span-7 surface-elevated rounded-2xl overflow-hidden flex flex-col border-[#CBD5E1]">
        <div className="px-4 py-2.5 bg-[#EDF2F8] border-b border-[#DCE3EE] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileCode2 className="w-4 h-4 text-[#1D4ED8]" />
            <span className="tabular-math text-xs font-bold text-[#0F172A]">{filename}</span>
          </div>
          <span
            className={`tabular-math text-[11px] font-bold px-2.5 py-0.5 rounded-full ${activePalette.badgeBg}`}
          >
            Líneas {startLine}–{endLine}
          </span>
        </div>

        <div className="px-3 py-2 bg-white flex-1 flex flex-col justify-center overflow-hidden">
          <pre className="tabular-math text-[11.2px] leading-[1.38] m-0">
            {lines.map((line, idx) => {
              const lineNo = idx + 1;
              const isHighlighted = lineNo >= startLine && lineNo <= endLine;
              return (
                <motion.div
                  key={lineNo}
                  animate={{
                    opacity: isHighlighted ? 1 : 0.42,
                    transform: isHighlighted ? 'translateX(3px)' : 'translateX(0px)',
                  }}
                  transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                  className={`flex items-start px-2 py-[0.5px] rounded-md transition-colors ${
                    isHighlighted ? `${activePalette.bg} font-semibold` : ''
                  }`}
                >
                  <span className="w-6 shrink-0 select-none text-[10.5px] text-[#94A3B8] text-right pr-2.5">
                    {lineNo}
                  </span>
                  <code className="text-[#0F172A] whitespace-pre">{line || ' '}</code>
                </motion.div>
              );
            })}
          </pre>
        </div>
      </div>

      {/* Right: Interactive explanation steps synced to highlighter */}
      <div data-interactive="true" className="col-span-5 flex flex-col justify-center gap-3">
        {annotations.map((ann, idx) => {
          const isCurrent = idx === safeIdx;
          const pal = toneClasses(ann.accent);
          return (
            <button
              key={ann.title}
              type="button"
              onClick={() => onSelectStep(idx)}
              className={`pressable text-left rounded-2xl p-4 border transition-all cursor-pointer ${
                isCurrent
                  ? `${pal.bg} ${pal.border} shadow-sm ring-1 ring-current/15`
                  : 'bg-white border-[#DCE3EE] opacity-75 hover:opacity-100'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className={`font-display text-sm font-bold ${isCurrent ? pal.text : 'text-[#0F172A]'}`}>
                  {idx + 1}. {ann.title}
                </span>
                <span className={`tabular-math text-[10px] font-bold px-2 py-0.5 rounded-full ${pal.badgeBg}`}>
                  {ann.badge}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-[#334155]">{ann.explanation}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
};

/* ── SLIDE 30: ARQUITECTURA EN 4 MÓDULOS PYTHON + TABLA B1 ── */
const PARITY_ROWS = [
  { param: 'Vector del PIN «RED»', manual: 'P = (18, 4, 3)ᵀ', python: '[18, 4, 3]' },
  { param: 'det(K) mod 27', manual: '8 (Sarrus y Laplace)', python: '8' },
  { param: 'Inverso modular 8⁻¹', manual: '17 (Euclides ext.)', python: '17 (pow(8,-1,27))' },
  { param: 'Cifrado «RED»', manual: 'XBL (24, 1, 11)ᵀ', python: 'XBL [24, 1, 11]' },
  { param: 'Verificación K·K⁻¹ ≡ I₃', manual: 'Matriz Identidad I₃', python: 'True ✔' },
];

export const Slide30PythonArchitecture: React.FC<SlideProps> = ({ step }) => (
  <SlideLayout
    title="Implementación Computacional: Arquitectura en 4 Módulos Python"
    subtitle="Separación de responsabilidades con Python 3.8+ y NumPy, validando coincidencia del 100% frente al cálculo manual."
    slideNumber={30}
    sectionLabel="Código Python"
  >
    <div className="flex flex-col gap-5 h-full justify-center">
      {/* 4 module cards */}
      <div className="grid grid-cols-4 gap-4">
        {PYTHON_MODULES.map((mod, idx) => {
          const pal = toneClasses(mod.accent);
          return (
            <div key={mod.name} className="surface-card rounded-2xl p-4 flex flex-col justify-between">
              <div>
                <span className={`tabular-math text-[11px] font-bold px-2.5 py-0.5 rounded-full ${pal.badgeBg}`}>
                  Módulo {idx + 1} · {mod.role}
                </span>
                <h2 className="mt-2.5 tabular-math text-[13px] font-extrabold text-[#0F172A] leading-snug">
                  {mod.name}
                </h2>
                <p className="mt-2 text-xs text-[#475569] leading-relaxed">{mod.summary}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Parity Table B1 */}
      <StepReveal visible={step >= 1} dimmedWhenHidden>
        <div className="surface-elevated rounded-2xl overflow-hidden">
          <div className="px-5 py-2.5 bg-[#EDF2F8] flex items-center justify-between">
            <span className="text-xs font-bold text-[#0F172A]">
              Tabla B1 · Contraste entre Cálculo Manual y Salida Computacional
            </span>
            <span className="text-xs font-bold text-[#047857]">Coincidencia 100% Exacta</span>
          </div>
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#DCE3EE] text-[11px] font-bold text-[#64748B]">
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
                  <td className="py-2 px-4 tabular-math text-xs text-[#334155]">{r.manual}</td>
                  <td className="py-2 px-4 tabular-math text-xs font-bold text-[#1D4ED8]">{r.python}</td>
                  <td className="py-2 px-4 text-right">
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#047857]">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Exacto
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </StepReveal>
    </div>
  </SlideLayout>
);

/* ── SLIDE 31: CÓDIGO ANIMADO (1/2) · NÚCLEO ALGEBRAICO HILL.PY ── */
export const Slide31CodeWalkthrough1: React.FC<SlideProps> = ({ step, setStep }) => (
  <SlideLayout
    title="Código Python Animado (1/2): Núcleo Algebraico en Hill.py"
    subtitle="Avanza con clic o flechas para recorrer paso a paso Sarrus entero, cofactores 2×2 e inversión modular."
    slideNumber={31}
    sectionLabel="Código Python"
  >
    <AnimatedCodeStage
      filename="Hill.py — determinante_sarrus(), matriz_cofactores() & inversa_modular()"
      code={HILL_CORE_CODE}
      annotations={HILL_CORE_ANNOTATIONS}
      activeStep={step}
      onSelectStep={setStep}
    />
  </SlideLayout>
);

/* ── SLIDE 32: CÓDIGO ANIMADO (2/2) · BLOQUES + CONSOLA INTERACTIVA ── */
export const Slide32CodeWalkthrough2: React.FC<SlideProps> = ({ step, setStep }) => {
  const [scenarioId, setScenarioId] = useState(CONSOLE_SCENARIOS[0].id);
  const scenario =
    CONSOLE_SCENARIOS.find((s) => s.id === scenarioId) ?? CONSOLE_SCENARIOS[0];
  const activeAnnIdx = Math.min(step, HILL_BLOCKS_ANNOTATIONS.length - 1);
  const activeAnn = HILL_BLOCKS_ANNOTATIONS[activeAnnIdx];
  const [startLine, endLine] = activeAnn.lines;
  const pal = toneClasses(activeAnn.accent);

  return (
    <SlideLayout
      title="Código Python (2/2): Relleno, Bloques y Evidencias en Consola"
      subtitle="Recorrido de las funciones de bloque a la izquierda y simulador interactivo del Anexo B a la derecha."
      slideNumber={32}
      sectionLabel="Código Python"
    >
      <div className="grid grid-cols-12 gap-5 h-full items-stretch">
        {/* Left: Compact highlighted code + step pills */}
        <div className="col-span-6 flex flex-col gap-3">
          <div className="surface-elevated rounded-2xl overflow-hidden flex-1 flex flex-col">
            <div className="px-4 py-2 bg-[#EDF2F8] border-b border-[#DCE3EE] flex items-center justify-between">
              <span className="tabular-math text-xs font-bold text-[#0F172A]">
                Hill.py — Relleno y Bloques
              </span>
              <div data-interactive="true" className="flex gap-1">
                {HILL_BLOCKS_ANNOTATIONS.map((a, idx) => (
                  <button
                    key={a.badge}
                    type="button"
                    onClick={() => setStep(idx)}
                    className={`pressable text-[10px] font-bold px-2 py-0.5 rounded-full cursor-pointer ${
                      idx === activeAnnIdx
                        ? 'bg-[#1D4ED8] text-white'
                        : 'bg-white text-[#475569] border border-[#DCE3EE]'
                    }`}
                  >
                    {a.badge}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-3 bg-white flex-1 flex flex-col justify-center">
              <pre className="tabular-math text-[12px] leading-[1.55] m-0">
                {HILL_BLOCKS_CODE.split('\n').map((line, idx) => {
                  const n = idx + 1;
                  const on = n >= startLine && n <= endLine;
                  return (
                    <div
                      key={n}
                      className={`flex px-2 py-[1px] rounded transition-all duration-200 ${
                        on ? `${pal.bg} font-semibold opacity-100` : 'opacity-40'
                      }`}
                    >
                      <span className="w-5 text-right pr-2 text-[#94A3B8] select-none">{n}</span>
                      <code className="text-[#0F172A] whitespace-pre">{line || ' '}</code>
                    </div>
                  );
                })}
              </pre>
            </div>
          </div>

          <div className={`rounded-2xl p-3.5 border ${pal.bg} ${pal.border}`}>
            <p className={`font-display text-sm font-bold ${pal.text}`}>{activeAnn.title}</p>
            <p className="mt-1 text-xs text-[#334155] leading-relaxed">{activeAnn.explanation}</p>
          </div>
        </div>

        {/* Right: Interactive execution console (Anexo B) */}
        <div
          data-interactive="true"
          className="col-span-6 surface-elevated rounded-2xl overflow-hidden flex flex-col border-[#CBD5E1]"
        >
          <div className="px-4 py-2.5 bg-[#EDF2F8] border-b border-[#DCE3EE] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-[#047857]" />
              <span className="text-xs font-bold text-[#0F172A]">Evidencias de Ejecución (Anexo B)</span>
            </div>
            <span
              className={`inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full ${
                scenario.status === 'ok'
                  ? 'bg-[#D1FAE5] text-[#065F46]'
                  : 'bg-[#FFE4E6] text-[#9F1239]'
              }`}
            >
              {scenario.status === 'ok' ? (
                <CheckCircle2 className="w-3 h-3" />
              ) : (
                <XCircle className="w-3 h-3" />
              )}
              {scenario.status === 'ok' ? 'Salida Exitosa' : 'Error Controlado'}
            </span>
          </div>

          {/* Scenario switcher tabs */}
          <div className="px-3 py-2 bg-[#F8FAFC] border-b border-[#DCE3EE] flex flex-wrap gap-1.5">
            {CONSOLE_SCENARIOS.map((sc) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => setScenarioId(sc.id)}
                className={`pressable text-[11px] font-bold px-2.5 py-1 rounded-lg border cursor-pointer ${
                  sc.id === scenario.id
                    ? sc.status === 'error'
                      ? 'bg-[#BE123C] text-white border-[#BE123C]'
                      : 'bg-[#0F172A] text-white border-[#0F172A]'
                    : 'bg-white text-[#475569] border-[#DCE3EE] hover:border-[#94A3B8]'
                }`}
              >
                {sc.label}
              </button>
            ))}
          </div>

          {/* Daylight architectural console output */}
          <div className="p-4 bg-[#FAFCFF] flex-1 flex flex-col justify-start tabular-math text-[12px] leading-[1.6]">
            <p className="text-[#1D4ED8] font-bold mb-2 pb-2 border-b border-[#E2E8F0]">
              $ {scenario.command}
            </p>
            <motion.div
              key={scenario.id}
              initial={{ opacity: 0, transform: 'translateY(6px)' }}
              animate={{ opacity: 1, transform: 'translateY(0px)' }}
              transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
              className="space-y-1"
            >
              {scenario.lines.map((ln, idx) => (
                <div
                  key={idx}
                  className={
                    ln.includes('✘') || ln.includes('ValueError')
                      ? 'text-[#BE123C] font-bold'
                      : ln.includes('✔') || ln.includes('exitosa')
                        ? 'text-[#047857] font-bold'
                        : ln.startsWith('══')
                          ? 'text-[#5B21B6] font-bold pt-1'
                          : 'text-[#1E293B]'
                  }
                >
                  {ln || '\u00A0'}
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
};
