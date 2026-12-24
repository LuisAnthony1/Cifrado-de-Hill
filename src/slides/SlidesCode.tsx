import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, FileCode2, Terminal, XCircle } from 'lucide-react';
import { SlideProps } from '../types/presentation';
import { SlideLayout } from '../components/SlidePrimitives';
import { toneClasses } from '../components/MathBlocks';
import { PythonSyntaxLine } from '../components/PythonSyntax';
import {
  CodeAnnotation,
  CONSOLE_SCENARIOS,
  HILL_BLOCKS_ANNOTATIONS,
  HILL_BLOCKS_CODE,
  HILL_CORE_ANNOTATIONS,
  HILL_CORE_CODE,
  PYTHON_MODULES,
  REAL_SCRIPTS,
} from '../data/pythonCode';

/* Animated highlighter-sweep VS Code / IDLE colored Python viewer */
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
      {/* Left: Crisp VS Code Light+ / Python IDLE colored code sheet */}
      <div className="col-span-7 surface-elevated rounded-2xl overflow-hidden flex flex-col border-[#CBD5E1]">
        <div className="px-4 py-1.5 bg-[#EDF2F8] border-b border-[#DCE3EE] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <FileCode2 className="w-4 h-4 text-[#1D4ED8] shrink-0" />
            <span className="code-literal text-[12.5px] font-bold text-[#0F172A] truncate">{filename}</span>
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

      {/* Right: Interactive explanation cards */}
      <div data-interactive="true" className="col-span-5 flex flex-col justify-center gap-2.5">
        {annotations.map((ann, idx) => {
          const isCurrent = idx === safeIdx;
          const pal = toneClasses(ann.accent);
          return (
            <button
              key={ann.title}
              type="button"
              onClick={() => onSelectStep(idx)}
              className={`pressable text-left rounded-2xl p-3.5 border transition-all cursor-pointer ${
                isCurrent
                  ? `${pal.bg} ${pal.border} shadow-sm`
                  : 'bg-white border-[#DCE3EE] opacity-80 hover:opacity-100'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className={`font-display text-[16px] font-bold ${isCurrent ? pal.text : 'text-[#0F172A]'}`}>
                  {idx + 1}. {ann.title}
                </span>
                <span className={`tabular-math text-[11px] font-bold px-2.5 py-0.5 rounded-full ${pal.badgeBg}`}>
                  {ann.badge}
                </span>
              </div>
              <p className="text-[14px] leading-snug text-[#334155]">{ann.explanation}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
};

/* ── SLIDE 30: ARQUITECTURA 4 MÓDULOS + INSPECTOR DE LOS 3 SCRIPTS CONSUMIDORES Y TABLA B1 ── */
const PARITY_ROWS = [
  { param: 'Vector del PIN «RED»', manual: 'P = (18, 4, 3)ᵀ', python: '[18, 4, 3]' },
  { param: 'det(K) mod 27', manual: '8 (Sarrus y Laplace)', python: '8' },
  { param: 'Inverso modular 8⁻¹', manual: '17 (Euclides ext.)', python: '17 (pow(8,-1,27))' },
  { param: 'Cifrado «RED»', manual: 'XBL (24, 1, 11)ᵀ', python: 'XBL [24, 1, 11]' },
  { param: 'Verificación K·K⁻¹ ≡ I₃', manual: 'Matriz Identidad I₃', python: 'True' },
];

export const Slide30PythonArchitecture: React.FC<SlideProps> = () => {
  const [activeTab, setActiveTab] = useState<'tabla' | 'min' | 'step' | 'menu'>('tabla');
  const activeScript = REAL_SCRIPTS.find((s) => s.id === activeTab);

  return (
    <SlideLayout
      title="Implementación Computacional: 4 Módulos Python"
      subtitle="Separación de responsabilidades en Python 3.8+ y NumPy, validando coincidencia del 100% frente al cálculo manual."
      slideNumber={30}
      sectionLabel="Código Python"
      bottomControls={
        <div className="flex items-center gap-2 bg-white border border-[#DCE3EE] rounded-full px-4 py-1.5 shadow-xs">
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
              onClick={() => setActiveTab(sc.id as 'min' | 'step' | 'menu')}
              className={`pressable text-[13px] font-bold px-3.5 py-1 rounded-full border cursor-pointer ${
                activeTab === sc.id
                  ? 'bg-[#0F172A] text-white border-[#0F172A]'
                  : 'bg-[#F8FAFC] text-[#475569] border-[#DCE3EE]'
              }`}
            >
              Ver: {sc.shortLabel}
            </button>
          ))}
        </div>
      }
    >
      <div className="flex flex-col gap-4 h-full justify-center">
        {/* 4 module cards */}
        <div className="grid grid-cols-4 gap-3.5">
          {PYTHON_MODULES.map((mod, idx) => {
            const pal = toneClasses(mod.accent);
            return (
              <div key={mod.name} className="surface-card rounded-2xl p-4 flex flex-col justify-between">
                <div>
                  <span className={`tabular-math text-[11.5px] font-bold px-2.5 py-0.5 rounded-full ${pal.badgeBg}`}>
                    Módulo {idx + 1} · {mod.role}
                  </span>
                  <h2 className="mt-2 code-literal text-[13.5px] font-extrabold text-[#0F172A] leading-snug">
                    {mod.name}
                  </h2>
                  <p className="mt-1.5 text-[13.5px] text-[#475569] leading-snug">{mod.summary}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom panel: either Tabla B1 OR real VS Code syntax-highlighted script */}
        {activeTab === 'tabla' || !activeScript ? (
          <div className="surface-elevated rounded-2xl overflow-hidden">
            <div className="px-5 py-2.5 bg-[#EDF2F8] flex items-center justify-between">
              <span className="text-[13.5px] font-bold text-[#0F172A]">
                Tabla B1 · Contraste entre Cálculo Manual y Salida Computacional
              </span>
              <span className="text-[13.5px] font-bold text-[#047857]">Coincidencia 100% Exacta</span>
            </div>
            <table className="w-full text-left border-collapse text-[15px]">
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
          <div className="surface-elevated rounded-2xl overflow-hidden border-[#CBD5E1]">
            <div className="px-4 py-2 bg-[#EDF2F8] border-b border-[#DCE3EE] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileCode2 className="w-4 h-4 text-[#1D4ED8]" />
                <span className="code-literal text-[13px] font-bold text-[#0F172A]">
                  {activeScript.filename}
                </span>
              </div>
              <span className="text-[12.5px] font-semibold text-[#475569]">{activeScript.role}</span>
            </div>
            <div className="px-4 py-2.5 bg-white">
              <pre className="code-literal text-[12.5px] leading-[1.42] m-0">
                {activeScript.code.split('\n').map((ln, idx) => (
                  <div key={idx} className="flex">
                    <span className="w-6 text-right pr-3 text-[#64748B] select-none text-[11px]">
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
        )}
      </div>
    </SlideLayout>
  );
};

/* ── SLIDE 31: CÓDIGO PYTHON REAL COLOREADO ESTILO VS CODE (1/2) · HILL.PY ── */
export const Slide31CodeWalkthrough1: React.FC<SlideProps> = ({ step, setStep }) => (
  <SlideLayout
    title="Código Python Animado (1/2): Núcleo Algebraico en Hill.py"
    subtitle="Recorrido con resaltado de sintaxis estilo VS Code / IDLE sobre Sarrus entero, cofactores e inversa modular."
    slideNumber={31}
    sectionLabel="Código Python"
    bottomControls={
      <div className="flex items-center gap-2 bg-white border border-[#DCE3EE] rounded-full px-4 py-1.5 shadow-xs">
        {HILL_CORE_ANNOTATIONS.map((a, idx) => (
          <button
            key={a.badge}
            type="button"
            onClick={() => setStep(idx)}
            className={`pressable text-[13px] font-bold px-3.5 py-1 rounded-full border cursor-pointer ${
              Math.min(step, HILL_CORE_ANNOTATIONS.length - 1) === idx
                ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                : 'bg-[#F8FAFC] text-[#475569] border-[#DCE3EE]'
            }`}
          >
            {idx + 1}. {a.badge}
          </button>
        ))}
      </div>
    }
  >
    <AnimatedCodeStage
      filename="Hill.py — Núcleo Algebraico (Sarrus, Cofactores e Inversa)"
      code={HILL_CORE_CODE}
      annotations={HILL_CORE_ANNOTATIONS}
      activeStep={step}
      onSelectStep={setStep}
    />
  </SlideLayout>
);

/* ── SLIDE 32: CÓDIGO PYTHON COLOREADO (2/2) + CONSOLA INTERACTIVA SIN ANTHONY (CONTROLES ABAJO) ── */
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
      subtitle="Funciones reales de vectorización y bloque a la izquierda; terminal de pruebas interactiva a la derecha."
      slideNumber={32}
      sectionLabel="Código Python"
      bottomControls={
        <div className="flex items-center gap-2 bg-white border border-[#DCE3EE] rounded-full px-4 py-1.5 shadow-xs flex-wrap justify-center">
          <span className="text-[12.5px] font-bold text-[#475569]">Bloque código:</span>
          {HILL_BLOCKS_ANNOTATIONS.map((a, idx) => (
            <button
              key={a.badge}
              type="button"
              onClick={() => setStep(idx)}
              className={`pressable text-[12.5px] font-bold px-3 py-1 rounded-full border cursor-pointer ${
                idx === activeAnnIdx
                  ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                  : 'bg-[#F8FAFC] text-[#475569] border-[#DCE3EE]'
              }`}
            >
              {a.badge}
            </button>
          ))}
          <span className="w-[1px] h-4 bg-[#DCE3EE] mx-1" />
          <span className="text-[12.5px] font-bold text-[#475569]">Consola:</span>
          {CONSOLE_SCENARIOS.map((sc) => (
            <button
              key={sc.id}
              type="button"
              onClick={() => setScenarioId(sc.id)}
              className={`pressable text-[12.5px] font-bold px-3 py-1 rounded-full border cursor-pointer ${
                sc.id === scenario.id
                  ? sc.status === 'error'
                    ? 'bg-[#BE123C] text-white border-[#BE123C]'
                    : 'bg-[#047857] text-white border-[#047857]'
                  : 'bg-[#F8FAFC] text-[#475569] border-[#DCE3EE]'
              }`}
            >
              {sc.label}
            </button>
          ))}
        </div>
      }
    >
      <div className="grid grid-cols-12 gap-5 h-full min-h-0 items-stretch">
        {/* Left: VS Code / IDLE colored Python code */}
        <div className="col-span-6 flex flex-col gap-2.5 min-h-0">
          <div className="surface-elevated rounded-2xl overflow-hidden flex-1 min-h-0 flex flex-col">
            <div className="px-4 py-1.5 bg-[#EDF2F8] border-b border-[#DCE3EE] flex items-center justify-between">
              <span className="code-literal text-[12.5px] font-bold text-[#0F172A]">
                Hill.py — Vectorización, Relleno y Bloques
              </span>
              <span className={`tabular-math text-[11.5px] font-bold px-2.5 py-0.5 rounded-full whitespace-nowrap ${pal.badgeBg}`}>
                Líneas {startLine}–{endLine}
              </span>
            </div>

            <div className="px-3 py-1.5 bg-white flex-1 min-h-0 flex flex-col justify-center overflow-hidden">
              <pre className="code-literal text-[11.5px] leading-[1.34] m-0">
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

          <div className={`rounded-2xl px-4 py-2.5 border shrink-0 ${pal.bg} ${pal.border}`}>
            <p className={`font-display text-[15px] font-bold ${pal.text}`}>{activeAnn.title}</p>
            <p className="mt-0.5 text-[13.5px] text-[#334155] leading-snug">{activeAnn.explanation}</p>
          </div>
        </div>

        {/* Right: Interactive execution console styled like Python IDLE / VS Code Terminal */}
        <div className="col-span-6 surface-elevated rounded-2xl overflow-hidden flex flex-col border-[#CBD5E1]">
          <div className="px-4 py-2.5 bg-[#EDF2F8] border-b border-[#DCE3EE] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-[#047857]" />
              <span className="text-[13.5px] font-bold text-[#0F172A]">
                Terminal Python · Evidencias de Ejecución
              </span>
            </div>
            <span
              className={`inline-flex items-center gap-1 text-[12px] font-bold px-2.5 py-0.5 rounded-full ${
                scenario.status === 'ok'
                  ? 'bg-[#D1FAE5] text-[#065F46]'
                  : 'bg-[#FFE4E6] text-[#9F1239]'
              }`}
            >
              {scenario.status === 'ok' ? (
                <CheckCircle2 className="w-3.5 h-3.5" />
              ) : (
                <XCircle className="w-3.5 h-3.5" />
              )}
              {scenario.status === 'ok' ? 'Salida Exitosa' : 'Error Controlado'}
            </span>
          </div>

          <div className="p-4 bg-[#FAFCFF] flex-1 flex flex-col justify-start code-literal text-[13px] leading-[1.65]">
            <p className="text-[#1D4ED8] font-bold mb-2.5 pb-2 border-b border-[#E2E8F0]">
              <span className="text-[#047857]">PS&gt;</span> {scenario.command}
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
                    ln.includes('ValueError') || ln.includes('!= 1')
                      ? 'text-[#BE123C] font-bold'
                      : ln.includes('True') || ln.includes('exitosa') || ln.includes('¡SÍ!') || ln.includes('verificado')
                        ? 'text-[#047857] font-bold'
                        : ln.startsWith('══')
                          ? 'text-[#5B21B6] font-bold pt-1'
                          : 'text-[#0F172A]'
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
