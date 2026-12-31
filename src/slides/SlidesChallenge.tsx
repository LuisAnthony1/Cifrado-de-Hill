import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, HelpCircle, Landmark, Play, Variable } from 'lucide-react';
import { SlideProps } from '../types/presentation';
import { SlideLayout, SectionDivider } from '../components/SlidePrimitives';
import { MatrixGrid, StepReveal, VectorColumn } from '../components/MathBlocks';
import { FlyingDotProductBar, SarrusMovingDiagram } from '../components/MathMotion';
import { DEFAULT_KEY_K } from '../lib/hillMath';
import { ENCRYPT_EXAMPLES, formatRowArithmetic } from '../data/phraseExamples';
import { useAutoCycle } from '../hooks/useAutoCycle';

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
            <h2 className="font-display text-[20px] font-bold text-[#0F172A]">
              Escenario ERP / Cajeros
            </h2>
          </div>
          <ul className="space-y-2 text-[16px] text-[#334155]">
            <li>• <strong>Objetivo:</strong> proteger un PIN alfabético de 3 letras (<strong>«RED»</strong>).</li>
            <li>• <strong>Riesgo:</strong> inyección SQL expone credenciales almacenadas en texto plano.</li>
            <li>• <strong>Enfoque:</strong> criptografía simétrica poligráfica 3×3.</li>
          </ul>
        </div>

        <StepReveal visible={step >= 1} dimmedWhenHidden>
          <div className="surface-card rounded-2xl p-5 h-full">
            <div className="flex items-center gap-2.5 mb-2.5 text-[#047857]">
              <Variable className="w-5 h-5" />
              <h2 className="font-display text-[20px] font-bold text-[#0F172A]">
                Variables del Modelo
              </h2>
            </div>
            <ul className="space-y-2 text-[16px] text-[#334155]">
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
              <h2 className="font-display text-[20px] font-bold text-[#0F172A]">
                Desafío Algebraico
              </h2>
            </div>
            <ul className="space-y-2 text-[16px] text-[#334155]">
              <li>• <strong>Existencia de K⁻¹:</strong> exige <span className="tabular-math font-bold">MCD(det K, 27) = 1</span>.</li>
              <li>• <strong>Cifrado:</strong> <span className="tabular-math font-bold">C ≡ K · P (mod 27)</span>.</li>
              <li>• <strong>Reversibilidad:</strong> recuperar <span className="tabular-math font-bold">(18, 4, 3)ᵀ</span> exacto.</li>
            </ul>
          </div>
        </StepReveal>
      </div>

      <div className="grid grid-cols-12 gap-5 items-center">
        <div className="col-span-4 surface-card rounded-2xl p-4 flex items-center justify-center gap-3.5">
          {([
            ['R', 18],
            ['E', 4],
            ['D', 3],
          ] as const).map(([l, v]) => (
            <div
              key={l}
              className="rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] px-4.5 py-2.5 text-center"
            >
              <div className="font-display text-[24px] font-extrabold text-[#047857]">{l}</div>
              <div className="tabular-math text-[14px] font-bold text-[#065F46]">{v}</div>
            </div>
          ))}
        </div>

        <StepReveal visible={step >= 2} dimmedWhenHidden className="col-span-8">
          <div className="rounded-2xl bg-[#EFF6FF] border border-[#1D4ED8]/40 p-5 flex items-start gap-3.5">
            <HelpCircle className="w-6 h-6 text-[#1D4ED8] shrink-0 mt-0.5" />
            <div>
              <p className="text-[13.5px] font-bold text-[#1D4ED8]">Pregunta Central del Reto</p>
              <p className="mt-1 font-display text-[20px] font-bold text-[#0F172A] leading-snug">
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

/* ── SLIDE 20: MATRIZ CLAVE K Y REGLA DE SARRUS CON DIAGONALES ANIMADAS Y CONTROLES ABAJO ── */
export const Slide20Sarrus: React.FC<SlideProps> = ({ step, setStep }) => {
  const mode = step === 0 ? 'idle' : step === 1 ? 'pos' : step === 2 ? 'neg' : 'done';

  return (
    <SlideLayout
      title="Matriz Clave K y Validación por Regla de Sarrus"
      subtitle="Cálculo exacto del determinante por diagonales principales (+) y secundarias (−) para verificar MCD(det K, 27) = 1."
      slideNumber={20}
      sectionLabel="Validación"
      bottomControls={
        <div className="flex items-center gap-2 bg-white border border-[#DCE3EE] rounded-full px-4 py-1.5 shadow-xs">
          {['Inicio', 'Diagonales (+)', 'Diagonales (−)', 'Resultado'].map((lbl, idx) => (
            <button
              key={lbl}
              type="button"
              onClick={() => setStep(idx)}
              className={`pressable text-[13.5px] font-bold px-4 py-1.5 rounded-full border cursor-pointer ${
                step === idx
                  ? idx === 1
                    ? 'bg-[#047857] text-white border-[#047857]'
                    : idx === 2
                      ? 'bg-[#BE123C] text-white border-[#BE123C]'
                      : 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                  : 'bg-[#F8FAFC] text-[#475569] border-[#DCE3EE]'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>
      }
    >
      <div className="grid grid-cols-12 gap-6 items-center h-full">
        {/* Left: Animated 5-column Sarrus diagram with drawing diagonal beams */}
        <div className="col-span-6 flex flex-col items-center gap-3">
          <SarrusMovingDiagram matrix={DEFAULT_KEY_K} mode={mode} />
          <span className="tabular-math text-[14px] font-bold px-3.5 py-1.5 rounded-xl bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0]">
            PIN «RED» → P = (18, 4, 3)ᵀ · Criterio: MCD(det K, 27) = 1
          </span>
        </div>

        {/* Right: Stepped Sarrus arithmetic with moving factor chips */}
        <div className="col-span-6 flex flex-col gap-3.5">
          <StepReveal visible={step >= 1} dimmedWhenHidden>
            <div className="surface-card rounded-2xl p-4 border-[#A7F3D0] bg-[#F4FDF9]">
              <p className="text-[13.5px] font-bold text-[#047857]">1. Diagonales Principales (+)</p>
              <div className="mt-1.5 flex items-center gap-2 flex-wrap tabular-math text-[16px] text-[#0F172A]">
                {['(2·1·1)', '(3·2·3)', '(1·1·2)'].map((t, i) => (
                  <motion.span
                    key={t}
                    initial={false}
                    animate={{
                      opacity: step >= 1 ? 1 : 0,
                      transform: step >= 1 ? 'translateX(0px)' : 'translateX(-16px)',
                    }}
                    transition={{ duration: 0.3, delay: i * 0.14 }}
                    className="px-2.5 py-1 rounded-lg bg-white border border-[#A7F3D0] font-bold"
                  >
                    {t}
                  </motion.span>
                ))}
                <span className="font-bold text-[#047857] text-[18px]">= 2 + 18 + 2 = 22</span>
              </div>
            </div>
          </StepReveal>

          <StepReveal visible={step >= 2} dimmedWhenHidden>
            <div className="surface-card rounded-2xl p-4 border-[#FECDD3] bg-[#FFF7F8]">
              <p className="text-[13.5px] font-bold text-[#BE123C]">2. Diagonales Secundarias (−)</p>
              <div className="mt-1.5 flex items-center gap-2 flex-wrap tabular-math text-[16px] text-[#0F172A]">
                {['(1·1·3)', '(2·2·2)', '(3·1·1)'].map((t, i) => (
                  <motion.span
                    key={t}
                    initial={false}
                    animate={{
                      opacity: step >= 2 ? 1 : 0,
                      transform: step >= 2 ? 'translateX(0px)' : 'translateX(-16px)',
                    }}
                    transition={{ duration: 0.3, delay: i * 0.14 }}
                    className="px-2.5 py-1 rounded-lg bg-white border border-[#FECDD3] font-bold"
                  >
                    {t}
                  </motion.span>
                ))}
                <span className="font-bold text-[#BE123C] text-[18px]">= 3 + 8 + 3 = 14</span>
              </div>
            </div>
          </StepReveal>

          <StepReveal visible={step >= 3} dimmedWhenHidden>
            <div className="surface-elevated rounded-2xl p-4.5 border-[#BFDBFE] bg-[#EFF6FF] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[13.5px] font-bold text-[#1D4ED8]">
                  3. Determinante y Coprimalidad en ℤ₂₇
                </span>
                <span className="inline-flex items-center gap-1 tabular-math text-xs font-bold px-3 py-1 rounded-full bg-[#047857] text-white">
                  <CheckCircle2 className="w-3.5 h-3.5" /> K INVERTIBLE
                </span>
              </div>
              <p className="tabular-math text-[24px] font-extrabold text-[#0F172A]">
                det(K) = 22 − 14 = <span className="text-[#1D4ED8]">8</span> ≡ 8 (mod 27)
              </p>
              <p className="text-[15.5px] text-[#1E3A8A]">
                Como <strong>8</strong> no es múltiplo de 3, se cumple{' '}
                <span className="tabular-math font-bold">MCD(8, 27) = 1</span>. La transformación es
                reversible.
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

/* ── SLIDE 22: DESARROLLO DE ENCRIPTACIÓN PASO A PASO (PIN «RED», PALABRA «SISTEMA» Y FRASES COMPLETAS) ── */
export const Slide22EncryptSteps: React.FC<SlideProps> = ({ step, setStep }) => {
  const [exampleIdx, setExampleIdx] = useState(0);
  const example = ENCRYPT_EXAMPLES[exampleIdx];
  const isBaseRed = exampleIdx === 0;

  const {
    index: rawBlockIdx,
    isAuto: isBlockAuto,
    selectManual: selectBlockManual,
    resumeAuto: resumeBlockAuto,
  } = useAutoCycle(example.blocks.length, 2600, 0, isBaseRed);

  const activeBlockIdx = isBaseRed ? 0 : rawBlockIdx % example.blocks.length;
  const block = example.blocks[activeBlockIdx];

  const {
    index: autoRowIdx,
    selectManual: selectRowManual,
  } = useAutoCycle(3, 1800, 0, isBaseRed);

  const activeRow = isBaseRed ? (step >= 1 && step <= 3 ? step - 1 : 0) : autoRowIdx;
  const highlightRow = isBaseRed ? (step >= 1 ? activeRow : null) : activeRow;

  const rowsData = ([0, 1, 2] as const).map((rIdx) => {
    const calc = formatRowArithmetic(DEFAULT_KEY_K[rIdx], block.plainVec);
    return {
      rowIdx: rIdx,
      rowName: `Fila ${rIdx + 1}`,
      expr: calc.expr,
      total: calc.total,
      div: calc.divText,
      rem: calc.remainder,
      letter: block.cipherChars[rIdx],
    };
  });

  return (
    <SlideLayout
      title={`Desarrollo de Encriptación: «${example.originalInput}» → «${example.cipherText}»`}
      subtitle={example.questionEncrypt}
      slideNumber={22}
      sectionLabel="Encriptación Matemática"
      bottomControls={
        <div className="flex items-center gap-1.5 bg-white border border-[#DCE3EE] rounded-full px-3.5 py-1.5 shadow-xs flex-wrap justify-center">
          {ENCRYPT_EXAMPLES.map((ex, idx) => (
            <button
              key={ex.id}
              type="button"
              onClick={() => {
                setExampleIdx(idx);
                resumeBlockAuto();
              }}
              className={`pressable text-[12px] font-bold px-3 py-1 rounded-full border cursor-pointer ${
                exampleIdx === idx
                  ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                  : 'bg-[#F8FAFC] text-[#334155] border-[#DCE3EE]'
              }`}
            >
              {ex.shortLabel}
            </button>
          ))}
          <span className="w-[1px] h-4 bg-[#DCE3EE] mx-0.5" />
          {isBaseRed ? (
            [0, 1, 2, 3].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStep(s)}
                className={`pressable tabular-math text-[12px] font-bold px-3 py-1 rounded-full border cursor-pointer ${
                  step === s
                    ? 'bg-[#B45309] text-white border-[#B45309]'
                    : 'bg-[#F8FAFC] text-[#475569] border-[#DCE3EE]'
                }`}
              >
                {s === 0 ? 'Planteo' : `Fila ${s}→${rowsData[s - 1].letter}`}
              </button>
            ))
          ) : (
            <>
              {example.blocks.map((b, bIdx) => (
                <button
                  key={b.blockIndex}
                  type="button"
                  onClick={() => selectBlockManual(bIdx)}
                  className={`pressable tabular-math text-[12px] font-bold px-2.5 py-1 rounded-full border cursor-pointer ${
                    activeBlockIdx === bIdx
                      ? 'bg-[#B45309] text-white border-[#B45309]'
                      : 'bg-[#F8FAFC] text-[#475569] border-[#DCE3EE]'
                  }`}
                >
                  B{bIdx + 1}:{b.plainChars}→{b.cipherChars}
                </button>
              ))}
              {!isBlockAuto && (
                <button
                  type="button"
                  onClick={resumeBlockAuto}
                  className="pressable inline-flex items-center gap-1 text-[11.5px] font-bold px-2.5 py-1 rounded-full bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE] cursor-pointer"
                >
                  <Play className="w-2.5 h-2.5 fill-current" /> Auto
                </button>
              )}
            </>
          )}
        </div>
      }
    >
      <div className="flex flex-col gap-2.5 h-full justify-center">
        {/* Paso 1: Bloques y Respuesta Final en recuadro para frases/palabras largas */}
        {!isBaseRed && (
          <div className="surface-card rounded-2xl px-4 py-2 flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-1.5 flex-wrap text-[12.5px]">
              <span className="font-bold text-[#1D4ED8]">Paso 1 · Bloques (3×1):</span>
              {example.blocks.map((b, bIdx) => (
                <button
                  key={b.blockIndex}
                  type="button"
                  data-interactive="true"
                  onClick={() => selectBlockManual(bIdx)}
                  className={`pressable tabular-math text-[12px] font-bold px-2 py-0.5 rounded-lg border cursor-pointer ${
                    activeBlockIdx === bIdx
                      ? 'bg-[#FFFBEB] border-[#B45309] text-[#92400E]'
                      : 'bg-[#F8FAFC] border-[#DCE3EE] text-[#475569]'
                  }`}
                >
                  B{bIdx + 1}: {b.plainChars} → {b.cipherChars}
                </button>
              ))}
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl bg-[#ECFDF5] border-2 border-[#047857] px-3 py-1 tabular-math text-[12.5px] font-extrabold text-[#065F46]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#047857] shrink-0" />
              <span>Respuesta: {example.cipherText}</span>
            </div>
          </div>
        )}

        {/* Paso 2: Ecuación matricial (en móvil apila de una matriz en una vía .matrix-eq-row) */}
        <div className="matrix-eq-row surface-card rounded-2xl px-5 py-2.5 flex items-center justify-center gap-4">
          <MatrixGrid
            values={DEFAULT_KEY_K}
            label="K (3×3)"
            tone="cobalt"
            size="xs"
            highlightRow={highlightRow}
          />
          <span className="tabular-math text-xl font-bold text-[#64748B]">·</span>
          <VectorColumn
            values={[...block.plainVec]}
            letters={[...block.plainChars]}
            label={`P${isBaseRed ? '' : ` · B${activeBlockIdx + 1}`} (${block.plainChars})`}
            tone="emerald"
            size="xs"
          />
          <span className="tabular-math text-xl font-bold text-[#64748B]">=</span>
          <VectorColumn
            values={[...block.rawCipherVec]}
            label="K · P"
            tone="slate"
            size="xs"
            highlightIndex={highlightRow}
          />
          <span className="tabular-math text-base font-bold text-[#B45309]">mod 27 ≡</span>
          <VectorColumn
            values={[...block.cipherVec]}
            letters={[...block.cipherChars]}
            label={`C (${block.cipherChars})`}
            tone="amber"
            size="xs"
            highlightIndex={highlightRow}
          />
        </div>

        {/* Paso 3: Producto fila × columna con números en movimiento */}
        <FlyingDotProductBar
          animKey={`enc-${example.id}-${activeBlockIdx}-${activeRow}-${step}`}
          rowLabel={`Fila ${activeRow + 1} × ${block.plainChars}`}
          rowValues={DEFAULT_KEY_K[activeRow]}
          colValues={[...block.plainVec]}
          colLetters={[...block.plainChars]}
          resultLetter={rowsData[activeRow].letter}
        />

        {/* Tabla completa sin saltarse cálculos + recuadro de verificación */}
        <div className="surface-card rounded-2xl overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#EDF2F8] text-[12.5px] font-bold text-[#334155]">
                <th className="py-1.5 px-3.5">Fila</th>
                <th className="py-1.5 px-3.5">Producto (Fila × P)</th>
                <th className="py-1.5 px-3.5">Suma</th>
                <th className="py-1.5 px-3.5">÷ 27</th>
                <th className="py-1.5 px-3.5">Mod</th>
                <th className="py-1.5 px-3.5">Letra</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EDF2F8] tabular-math text-[14px]">
              {rowsData.map((r, idx) => {
                const isRevealed = isBaseRed ? step >= idx + 1 : true;
                const isFocus = highlightRow === idx;
                return (
                  <motion.tr
                    key={`${example.id}-${activeBlockIdx}-${r.rowName}`}
                    data-interactive="true"
                    onClick={() => (isBaseRed ? setStep(idx + 1) : selectRowManual(idx))}
                    animate={{ opacity: isRevealed ? 1 : 0.3 }}
                    transition={{ duration: 0.2 }}
                    className={`cursor-pointer ${
                      isFocus ? 'bg-[#FFFBEB]' : 'bg-white hover:bg-[#F8FAFC]'
                    }`}
                  >
                    <td className="py-2 px-3.5 font-bold text-[#1D4ED8]">{r.rowName}</td>
                    <td className="py-2 px-3.5 text-[#0F172A]">{r.expr}</td>
                    <td className="py-2 px-3.5 font-bold text-[#0F172A]">{r.total}</td>
                    <td className="py-2 px-3.5 text-[#475569]">{r.div}</td>
                    <td className="py-2 px-3.5 font-extrabold text-[#B45309]">{r.rem}</td>
                    <td className="py-2 px-3.5">
                      <span className="inline-flex w-7 h-7 rounded-lg bg-[#FEF3C7] border border-[#FDE68A] text-[#92400E] font-extrabold items-center justify-center">
                        {r.letter}
                      </span>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </SlideLayout>
  );
};
