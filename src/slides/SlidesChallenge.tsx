import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, HelpCircle, Landmark, Variable } from 'lucide-react';
import { SlideProps } from '../types/presentation';
import { SlideLayout, SectionDivider } from '../components/SlidePrimitives';
import { FormulaBanner, MatrixGrid, StepReveal, VectorColumn } from '../components/MathBlocks';
import { DEFAULT_KEY_K } from '../lib/hillMath';

/* ── SLIDE 18: SEPARADOR 03 · PONIENDO EN PRÁCTICA EL RETO ── */
export const Slide18ChallengeDivider: React.FC<SlideProps> = ({ step }) => (
  <SectionDivider
    indexNumber="03"
    title="Poniendo en Práctica lo Planteado"
    description="Escenario de autenticación en un sistema ERP bancario y red de cajeros: cifrar y recuperar exactamente el PIN alfabético «RED» mediante matrices 3×3 en ℤ₂₇."
    formula='PIN "RED" → P = (18, 4, 3)ᵀ → Cifrado → Recuperación'
    tone="emerald"
    imageSrc="/assets/hero-banking-vault.jpg"
    imageAlt="Escenario bancario de cajero y bóveda matricial para proteger el PIN RED"
    highlights={['Matriz clave K (3×3)', 'Anillo ℤ₂₇ con Ñ = 14', 'Reversibilidad sin pérdida']}
    step={step}
  />
);

/* ── SLIDE 19: ESCENARIO, VARIABLES Y PREGUNTA CENTRAL ── */
export const Slide19ScenarioVariables: React.FC<SlideProps> = ({ step }) => (
  <SlideLayout
    title="Planteamiento del Reto: Escenario, Variables y Pregunta Central"
    subtitle="Definición formal del caso ERP bancario / cajero automático, variables algebraicas y restricción de invertibilidad."
    slideNumber={19}
    sectionLabel="Planteamiento"
  >
    <div className="flex flex-col gap-5 h-full justify-center">
      <div className="grid grid-cols-3 gap-5">
        <div className="surface-card rounded-2xl p-5">
          <div className="flex items-center gap-2.5 mb-2.5 text-[#1D4ED8]">
            <Landmark className="w-5 h-5" />
            <h2 className="font-display text-lg font-bold text-[#0F172A]">
              Escenario ERP / Cajeros
            </h2>
          </div>
          <ul className="space-y-2 text-sm text-[#334155]">
            <li>• <strong>Objetivo:</strong> proteger un PIN alfabético de 3 letras (<strong>«RED»</strong>).</li>
            <li>• <strong>Riesgo:</strong> inyección SQL expone credenciales almacenadas en texto plano.</li>
            <li>• <strong>Enfoque:</strong> criptografía simétrica poligráfica 3×3.</li>
          </ul>
        </div>

        <StepReveal visible={step >= 1} dimmedWhenHidden>
          <div className="surface-card rounded-2xl p-5 h-full">
            <div className="flex items-center gap-2.5 mb-2.5 text-[#047857]">
              <Variable className="w-5 h-5" />
              <h2 className="font-display text-lg font-bold text-[#0F172A]">Variables del Modelo</h2>
            </div>
            <ul className="space-y-2 text-sm text-[#334155]">
              <li>• <strong className="tabular-math text-[#1D4ED8]">K (3×3):</strong> matriz clave secreta entera invertible.</li>
              <li>• <strong className="tabular-math text-[#047857]">P (3×1):</strong> vector texto claro <span className="tabular-math">(18, 4, 3)ᵀ</span>.</li>
              <li>• <strong className="tabular-math text-[#B45309]">C (3×1):</strong> vector cifrado en <span className="tabular-math">ℤ₂₇ = {'{0,…,26}'}</span>.</li>
            </ul>
          </div>
        </StepReveal>

        <StepReveal visible={step >= 2} dimmedWhenHidden>
          <div className="surface-card rounded-2xl p-5 h-full">
            <div className="flex items-center gap-2.5 mb-2.5 text-[#5B21B6]">
              <CheckCircle2 className="w-5 h-5" />
              <h2 className="font-display text-lg font-bold text-[#0F172A]">Desafío Algebraico</h2>
            </div>
            <ul className="space-y-2 text-sm text-[#334155]">
              <li>• <strong>Existencia de K⁻¹:</strong> exige <span className="tabular-math font-bold">MCD(det K, 27) = 1</span>.</li>
              <li>• <strong>Cifrado:</strong> <span className="tabular-math font-bold">C ≡ K · P (mod 27)</span>.</li>
              <li>• <strong>Reversibilidad:</strong> recuperar <span className="tabular-math font-bold">(18, 4, 3)ᵀ</span> exacto.</li>
            </ul>
          </div>
        </StepReveal>
      </div>

      {/* Vectorization highlight + Central question */}
      <div className="grid grid-cols-12 gap-5 items-center">
        <div className="col-span-4 surface-card rounded-2xl p-4 flex items-center justify-center gap-3">
          {([
            ['R', 18],
            ['E', 4],
            ['D', 3],
          ] as const).map(([l, v]) => (
            <div
              key={l}
              className="rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] px-4 py-2.5 text-center"
            >
              <div className="font-display text-xl font-extrabold text-[#047857]">{l}</div>
              <div className="tabular-math text-xs font-bold text-[#065F46]">{v}</div>
            </div>
          ))}
        </div>

        <StepReveal visible={step >= 2} dimmedWhenHidden className="col-span-8">
          <div className="rounded-2xl bg-[#EFF6FF] border border-[#1D4ED8]/40 p-5 flex items-start gap-3.5">
            <HelpCircle className="w-6 h-6 text-[#1D4ED8] shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold text-[#1D4ED8]">Pregunta Central del Reto</p>
              <p className="mt-1 font-display text-[18px] font-bold text-[#0F172A] leading-snug">
                «¿Es la matriz clave K invertible en ℤ₂₇ y, de serlo, permite cifrar el PIN &quot;RED&quot; y
                recuperarlo exactamente mediante operaciones matriciales módulo 27?»
              </p>
            </div>
          </div>
        </StepReveal>
      </div>
    </div>
  </SlideLayout>
);

/* ── SLIDE 20: MATRIZ CLAVE K Y REGLA DE SARRUS ANIMADA ── */
export const Slide20Sarrus: React.FC<SlideProps> = ({ step, setStep }) => {
  const posCells: Array<[number, number]> =
    step === 1
      ? [
          [0, 0],
          [1, 1],
          [2, 2],
        ]
      : [];
  const negCells: Array<[number, number]> =
    step === 2
      ? [
          [0, 2],
          [1, 1],
          [2, 0],
        ]
      : [];

  return (
    <SlideLayout
      title="Matriz Clave K y Validación por Regla de Sarrus"
      subtitle="Comprobación paso a paso de det(K) y de la condición de coprimalidad MCD(det K, 27) = 1."
      slideNumber={20}
      sectionLabel="Validación"
      rightBadge={
        <div data-interactive="true" className="flex items-center gap-1.5">
          {['Inicio', 'Diagonales (+)', 'Diagonales (−)', 'Resultado'].map((lbl, idx) => (
            <button
              key={lbl}
              type="button"
              onClick={() => setStep(idx)}
              className={`pressable text-xs font-semibold px-2.5 py-1 rounded-full border cursor-pointer ${
                step === idx
                  ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                  : 'bg-white text-[#475569] border-[#DCE3EE]'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>
      }
    >
      <div className="grid grid-cols-12 gap-7 items-center h-full">
        {/* Left: Matrix K + extended Sarrus visual */}
        <div className="col-span-5 flex flex-col items-center gap-4">
          <div className="surface-elevated rounded-2xl p-6 w-full flex flex-col items-center">
            <MatrixGrid
              values={DEFAULT_KEY_K}
              label="Matriz Clave K (3×3)"
              tone={step === 1 ? 'emerald' : 'cobalt'}
              secondaryTone="crimson"
              highlightCells={posCells}
              secondaryHighlightCells={negCells}
              size="lg"
            />
            <div className="mt-4 flex items-center gap-3 text-xs tabular-math font-semibold">
              <span className="px-2.5 py-1 rounded-lg bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0]">
                PIN «RED» → P = (18, 4, 3)ᵀ
              </span>
            </div>
          </div>
        </div>

        {/* Right: Stepped Sarrus arithmetic */}
        <div className="col-span-7 flex flex-col gap-3.5">
          <StepReveal visible={step >= 1} dimmedWhenHidden>
            <div className="surface-card rounded-2xl p-4 border-[#A7F3D0] bg-[#F4FDF9]">
              <p className="text-xs font-bold text-[#047857]">1. Diagonales Principales (+)</p>
              <p className="mt-1 tabular-math text-[15px] text-[#0F172A]">
                (2 · 1 · 1) + (3 · 2 · 3) + (1 · 1 · 2) = 2 + 18 + 2 ={' '}
                <strong className="text-lg text-[#047857]">22</strong>
              </p>
            </div>
          </StepReveal>

          <StepReveal visible={step >= 2} dimmedWhenHidden>
            <div className="surface-card rounded-2xl p-4 border-[#FECDD3] bg-[#FFF7F8]">
              <p className="text-xs font-bold text-[#BE123C]">2. Diagonales Secundarias (−)</p>
              <p className="mt-1 tabular-math text-[15px] text-[#0F172A]">
                (1 · 1 · 3) + (2 · 2 · 2) + (3 · 1 · 1) = 3 + 8 + 3 ={' '}
                <strong className="text-lg text-[#BE123C]">14</strong>
              </p>
            </div>
          </StepReveal>

          <StepReveal visible={step >= 3} dimmedWhenHidden>
            <div className="surface-elevated rounded-2xl p-5 border-[#BFDBFE] bg-[#EFF6FF] space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#1D4ED8]">
                  3. Determinante y Condición en ℤ₂₇
                </span>
                <span className="tabular-math text-xs font-bold px-2.5 py-1 rounded-full bg-[#047857] text-white">
                  K ES INVERTIBLE ✔
                </span>
              </div>
              <p className="tabular-math text-2xl font-extrabold text-[#0F172A]">
                det(K) = 22 − 14 = <span className="text-[#1D4ED8]">8</span> ≡ 8 (mod 27)
              </p>
              <p className="text-sm text-[#1E3A8A]">
                Como <strong>8</strong> no es múltiplo de 3, se verifica{' '}
                <span className="tabular-math font-bold">MCD(8, 27) = 1</span>. La clave garantiza
                una transformación biyectiva y reversible.
              </p>
            </div>
          </StepReveal>
        </div>
      </div>
    </SlideLayout>
  );
};

/* ── SLIDE 21: SEPARADOR 04 · FASE DE ENCRIPTACIÓN ── */
export const Slide21EncryptDivider: React.FC<SlideProps> = ({ step }) => (
  <SectionDivider
    indexNumber="04"
    title="Fase de Encriptación"
    description="Transformación lineal del vector columna del PIN «RED» mediante el producto matricial fila por columna y reducción circular módulo 27."
    formula="C ≡ K · P (mod 27)"
    tone="amber"
    highlights={['P = (18, 4, 3)ᵀ', 'Producto lineal (51, 28, 65)', 'Criptograma C = «XBL»']}
    step={step}
  />
);

/* ── SLIDE 22: DESARROLLO ANIMADO DE ENCRIPTACIÓN ("RED" -> "XBL") ── */
const ENCRYPT_ROWS = [
  {
    rowIdx: 0,
    rowName: 'Fila 1',
    expr: '2(18) + 3(4) + 1(3) = 36 + 12 + 3',
    total: 51,
    div: '1 × 27 + 24',
    rem: 24,
    letter: 'X',
  },
  {
    rowIdx: 1,
    rowName: 'Fila 2',
    expr: '1(18) + 1(4) + 2(3) = 18 + 4 + 6',
    total: 28,
    div: '1 × 27 + 1',
    rem: 1,
    letter: 'B',
  },
  {
    rowIdx: 2,
    rowName: 'Fila 3',
    expr: '3(18) + 2(4) + 1(3) = 54 + 8 + 3',
    total: 65,
    div: '2 × 27 + 11',
    rem: 11,
    letter: 'L',
  },
];

export const Slide22EncryptSteps: React.FC<SlideProps> = ({ step, setStep }) => {
  const activeRow = step >= 1 && step <= 3 ? step - 1 : null;

  return (
    <SlideLayout
      title="Desarrollo de Encriptación: «RED» → «XBL»"
      subtitle="Avanza paso a paso (o toca cada fila) para seguir la multiplicación fila × columna y su residuo en ℤ₂₇."
      slideNumber={22}
      sectionLabel="Encriptación"
      rightBadge={
        <div data-interactive="true" className="flex items-center gap-1.5">
          {[0, 1, 2, 3].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStep(s)}
              className={`pressable tabular-math text-xs font-bold px-2.5 py-1 rounded-full border cursor-pointer ${
                step === s
                  ? 'bg-[#B45309] text-white border-[#B45309]'
                  : 'bg-white text-[#475569] border-[#DCE3EE]'
              }`}
            >
              {s === 0 ? 'Planteo' : `Fila ${s}`}
            </button>
          ))}
        </div>
      }
    >
      <div className="flex flex-col gap-5 h-full justify-center">
        {/* Top matrix multiplication diagram */}
        <div className="surface-elevated rounded-2xl px-6 py-4 flex items-center justify-center gap-5">
          <MatrixGrid
            values={DEFAULT_KEY_K}
            label="K (3×3)"
            tone="cobalt"
            size="sm"
            highlightRow={activeRow}
          />
          <span className="tabular-math text-2xl font-bold text-[#64748B]">·</span>
          <VectorColumn
            values={[18, 4, 3]}
            letters={['R', 'E', 'D']}
            label="P (PIN)"
            tone="emerald"
            size="sm"
          />
          <span className="tabular-math text-2xl font-bold text-[#64748B]">=</span>
          <VectorColumn
            values={[51, 28, 65]}
            label="K · P"
            tone="slate"
            size="sm"
            highlightIndex={activeRow}
          />
          <span className="tabular-math text-xl font-bold text-[#B45309]">mod 27 ≡</span>
          <VectorColumn
            values={[24, 1, 11]}
            letters={['X', 'B', 'L']}
            label="C (Cifrado)"
            tone="amber"
            size="sm"
            highlightIndex={activeRow}
          />
        </div>

        {/* Bottom breakdown table */}
        <div className="surface-card rounded-2xl overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#EDF2F8] text-xs font-bold text-[#334155]">
                <th className="py-2.5 px-4">Fila K</th>
                <th className="py-2.5 px-4">Producto Lineal (Fila × P)</th>
                <th className="py-2.5 px-4">Total</th>
                <th className="py-2.5 px-4">División Entera (÷ 27)</th>
                <th className="py-2.5 px-4">Residuo ℤ₂₇</th>
                <th className="py-2.5 px-4">Letra</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EDF2F8] tabular-math text-sm">
              {ENCRYPT_ROWS.map((r, idx) => {
                const isRevealed = step >= idx + 1;
                const isFocus = activeRow === idx;
                return (
                  <motion.tr
                    key={r.rowName}
                    data-interactive="true"
                    onClick={() => setStep(idx + 1)}
                    animate={{ opacity: isRevealed ? 1 : 0.2 }}
                    transition={{ duration: 0.22 }}
                    className={`cursor-pointer ${
                      isFocus ? 'bg-[#FFFBEB]' : 'bg-white hover:bg-[#F8FAFC]'
                    }`}
                  >
                    <td className="py-3 px-4 font-bold text-[#1D4ED8]">{r.rowName}</td>
                    <td className="py-3 px-4 text-[#0F172A]">{r.expr}</td>
                    <td className="py-3 px-4 font-bold text-[#0F172A]">{r.total}</td>
                    <td className="py-3 px-4 text-[#475569]">{r.div}</td>
                    <td className="py-3 px-4 font-extrabold text-[#B45309]">{r.rem}</td>
                    <td className="py-3 px-4">
                      <span className="inline-flex w-8 h-8 rounded-lg bg-[#FEF3C7] border border-[#FDE68A] text-[#92400E] font-extrabold items-center justify-center">
                        {r.letter}
                      </span>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <StepReveal visible={step >= 3} dimmedWhenHidden>
          <FormulaBanner tone="amber" className="text-base py-2.5">
            Vector Cifrado Resultante: C = (24, 1, 11)ᵀ &nbsp;→&nbsp; Criptograma «XBL»
          </FormulaBanner>
        </StepReveal>
      </div>
    </SlideLayout>
  );
};
