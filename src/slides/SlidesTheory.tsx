import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Play, RotateCcw, XCircle } from 'lucide-react';
import { SlideProps } from '../types/presentation';
import { SlideLayout } from '../components/SlidePrimitives';
import { FormulaBanner, MatrixGrid, StepReveal, VectorColumn } from '../components/MathBlocks';
import { FlyingDotProductBar } from '../components/MathMotion';
import { ALFABETO, DEFAULT_KEY_K, extendedGcd, gcd } from '../lib/hillMath';
import { useAutoCycle } from '../hooks/useAutoCycle';

/* ── SLIDE 10: ESPACIOS VECTORIALES Y MULTIPLICACIÓN MATRICIAL EN BUCLE AUTOMÁTICO ── */
export const Slide10VectorSpaces: React.FC<SlideProps> = () => {
  const { index: demoRow, isAuto, selectManual, resumeAuto } = useAutoCycle(3, 2200, 0);
  const internalAxioms = [
    '1. u + v ∈ V (Cerradura)',
    '2. u + v = v + u (Conmutativa)',
    '3. (u+v)+w = u+(v+w)',
    '4. Vector nulo 0: u + 0 = u',
    '5. Inverso aditivo: u + (−u) = 0',
  ];
  const externalAxioms = [
    '6. c·u ∈ V (Cerradura escalar)',
    '7. c(u + v) = cu + cv',
    '8. (c + d)u = cu + du',
    '9. c(du) = (cd)u',
    '10. Neutro escalar: 1·u = u',
  ];

  return (
    <SlideLayout
      title="Fundamento Matemático: Espacios Vectoriales y Matrices"
      subtitle="Base estructural de Lay (2012) y Kolman & Hill (2006) para operar bloques de texto como vectores columna."
      slideNumber={10}
      sectionLabel="Marco Matemático"
      bottomControls={
        <div className="flex items-center gap-2 bg-white border border-[#DCE3EE] rounded-full px-4 py-1.5 shadow-xs">
          <span className="text-[13px] font-bold text-[#475569]">Producto (3×3)·(3×1):</span>
          {[0, 1, 2].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => selectManual(r)}
              className={`pressable tabular-math text-[13px] font-bold px-3.5 py-1 rounded-full border cursor-pointer ${
                demoRow === r
                  ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                  : 'bg-[#F8FAFC] text-[#334155] border-[#DCE3EE] hover:border-[#93C5FD]'
              }`}
            >
              Fila {r + 1}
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
      <div className="flex flex-col gap-3.5 h-full justify-center">
        <div className="grid grid-cols-12 gap-5 items-stretch">
          {/* 10 Axioms */}
          <div className="col-span-6 surface-card rounded-2xl p-4.5 flex flex-col justify-between">
            <div>
              <h2 className="font-display text-[19px] font-bold text-[#0F172A]">
                1. Espacios Vectoriales (10 Axiomas)
              </h2>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] p-3">
                  <p className="text-[12.5px] font-bold text-[#1D4ED8] mb-1.5">5 Composición Interna (+)</p>
                  <ul className="space-y-1 tabular-math text-[12.5px] text-[#1E293B]">
                    {internalAxioms.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] p-3">
                  <p className="text-[12.5px] font-bold text-[#047857] mb-1.5">5 Composición Externa (·)</p>
                  <ul className="space-y-1 tabular-math text-[12.5px] text-[#1E293B]">
                    {externalAxioms.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            <p className="text-[13px] text-[#64748B] pt-2.5 mt-2 border-t border-[#EDF2F8]">
              En el Cifrado de Hill las entradas se operan en el anillo finito ℤ₂₇ = {'{0,…,26}'}.
            </p>
          </div>

          {/* Matrices & Dimension rule */}
          <div className="col-span-6 surface-card rounded-2xl p-4.5 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-[19px] font-bold text-[#0F172A]">
                2. Regla de Dimensiones: (3×3)·(3×1) = (3×1)
              </h2>
            </div>
            <div className="matrix-eq-row my-1 flex items-center justify-around">
              <MatrixGrid
                values={DEFAULT_KEY_K}
                label="K (3×3)"
                tone="cobalt"
                size="xs"
                highlightRow={demoRow}
              />
              <span className="tabular-math text-xl font-bold text-[#64748B]">·</span>
              <VectorColumn
                values={[18, 4, 3]}
                letters={['p₁', 'p₂', 'p₃']}
                label="P (3×1)"
                tone="emerald"
                size="xs"
              />
              <span className="tabular-math text-xl font-bold text-[#64748B]">=</span>
              <VectorColumn
                values={[51, 28, 65]}
                letters={['c₁', 'c₂', 'c₃']}
                label="K·P (3×1)"
                tone="amber"
                size="xs"
                highlightIndex={demoRow}
              />
            </div>
            <p className="text-[13.5px] text-[#475569] text-center">
              Como columnas de K (<strong>3</strong>) = filas de P (<strong>3</strong>), cada bloque tiene exactamente 3 letras.
            </p>
          </div>
        </div>

        {/* Moving numbers choreography looping smoothly across rows 1 -> 2 -> 3 */}
        <FlyingDotProductBar
          animKey={`s10-${demoRow}`}
          rowLabel={`Movimiento Fila ${demoRow + 1} × P`}
          rowValues={DEFAULT_KEY_K[demoRow]}
          colValues={[18, 4, 3]}
          colLetters={['R', 'E', 'D']}
          resultLetter={['X', 'B', 'L'][demoRow]}
        />
      </div>
    </SlideLayout>
  );
};

/* ── SLIDE 11: ARITMÉTICA MODULAR (RELOJ INTERACTIVO Z12 CON CONTROLES ABAJO) ── */
export const Slide11ModularClock: React.FC<SlideProps> = ({ step }) => {
  const [totalHours, setTotalHours] = useState(15);
  const startHour = 10;
  const addedHours = totalHours - startHour;
  const turns = Math.floor(totalHours / 12);
  const remainder = ((totalHours % 12) + 12) % 12;
  const displayHour = remainder === 0 ? 12 : remainder;
  const handRad = ((remainder * 30 - 90) * Math.PI) / 180;
  const handTipX = 130 + Math.cos(handRad) * 62;
  const handTipY = 130 + Math.sin(handRad) * 62;

  const startAngleDeg = startHour * 30 - 90;
  const sweepSteps = ((remainder - startHour) % 12 + 12) % 12 || 12;
  const sweepDeg = sweepSteps * 30;
  const arcR = 74;
  const startRad = (startAngleDeg * Math.PI) / 180;
  const endRad = ((startAngleDeg + sweepDeg) * Math.PI) / 180;
  const arcStartX = 130 + Math.cos(startRad) * arcR;
  const arcStartY = 130 + Math.sin(startRad) * arcR;
  const arcEndX = 130 + Math.cos(endRad) * arcR;
  const arcEndY = 130 + Math.sin(endRad) * arcR;
  const largeArc = sweepDeg > 180 ? 1 : 0;
  const orbitalPath =
    sweepSteps === 12
      ? `M 130 ${130 - arcR} A ${arcR} ${arcR} 0 1 1 129.99 ${130 - arcR}`
      : `M ${arcStartX.toFixed(1)} ${arcStartY.toFixed(1)} A ${arcR} ${arcR} 0 ${largeArc} 1 ${arcEndX.toFixed(1)} ${arcEndY.toFixed(1)}`;

  return (
    <SlideLayout
      title="Aritmética Modular: Sistema Cíclico (Módulo 12)"
      subtitle="Al alcanzar el módulo n, los valores reinician desde cero; así los productos matriciales nunca escapan del alfabeto."
      slideNumber={11}
      sectionLabel="Marco Matemático"
      bottomControls={
        <div className="flex items-center gap-2 bg-white border border-[#DCE3EE] rounded-full px-4 py-1.5 shadow-xs">
          <span className="text-[13px] font-bold text-[#475569]">Avanzar reloj:</span>
          {[1, 3, 5, 12].map((inc) => (
            <button
              key={inc}
              type="button"
              onClick={() => setTotalHours((h) => h + inc)}
              className="pressable tabular-math text-[13px] font-bold px-3.5 py-1 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] hover:bg-[#1D4ED8] hover:text-white cursor-pointer"
            >
              +{inc} h
            </button>
          ))}
          <button
            type="button"
            onClick={() => setTotalHours(15)}
            title="Reiniciar al ejemplo 15 h"
            className="pressable inline-flex items-center gap-1 text-[13px] font-bold px-3 py-1 rounded-full bg-[#EDF2F8] text-[#475569] hover:text-[#0F172A] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> 15 h
          </button>
        </div>
      }
    >
      <div className="grid grid-cols-12 gap-8 items-center h-full">
        {/* Interactive SVG clock with orbital wrap-around arc */}
        <div className="col-span-5 flex flex-col items-center justify-center">
          <div className="surface-elevated rounded-full p-4 relative">
            <svg viewBox="0 0 260 260" className="w-[280px] h-[280px]">
              <circle cx="130" cy="130" r="120" fill="#FFFFFF" stroke="#DCE3EE" strokeWidth="2.5" />
              <circle cx="130" cy="130" r="98" fill="#F6F8FB" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="3 4" />

              {Array.from({ length: 24 }).map((_, t) => {
                const rad = ((t * 15 - 90) * Math.PI) / 180;
                const inner = t % 2 === 0 ? 110 : 114;
                return (
                  <line
                    key={t}
                    x1={130 + Math.cos(rad) * inner}
                    y1={130 + Math.sin(rad) * inner}
                    x2={130 + Math.cos(rad) * 118}
                    y2={130 + Math.sin(rad) * 118}
                    stroke={t % 2 === 0 ? '#94A3B8' : '#CBD5E1'}
                    strokeWidth={t % 2 === 0 ? '1.5' : '1'}
                    strokeLinecap="round"
                  />
                );
              })}

              <path
                d={orbitalPath}
                fill="none"
                stroke="#B45309"
                strokeWidth="3.2"
                strokeDasharray="6 4"
                strokeLinecap="round"
                opacity="0.75"
              />

              {Array.from({ length: 12 }).map((_, i) => {
                const angle = ((i * 30 - 90) * Math.PI) / 180;
                const x = 130 + Math.cos(angle) * 96;
                const y = 130 + Math.sin(angle) * 96;
                const active = i === remainder;
                const isOrigin = i === startHour;
                return (
                  <g key={i}>
                    <circle
                      cx={x}
                      cy={y}
                      r={active ? 15 : isOrigin ? 14 : 12}
                      fill={active ? '#1D4ED8' : isOrigin ? '#ECFDF5' : '#FFFFFF'}
                      stroke={active ? '#1D4ED8' : isOrigin ? '#047857' : '#CBD5E1'}
                      strokeWidth={active || isOrigin ? '2' : '1.5'}
                    />
                    <text
                      x={x}
                      y={y + 4.5}
                      textAnchor="middle"
                      className="tabular-math text-[13px] font-bold"
                      fill={active ? '#FFFFFF' : isOrigin ? '#047857' : '#334155'}
                    >
                      {i === 0 ? '12' : i}
                    </text>
                  </g>
                );
              })}

              <motion.line
                x1={130}
                y1={130}
                animate={{ x2: handTipX, y2: handTipY }}
                transition={{ type: 'spring', stiffness: 180, damping: 20 }}
                stroke="#1D4ED8"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <motion.circle
                animate={{ cx: handTipX, cy: handTipY }}
                transition={{ type: 'spring', stiffness: 180, damping: 20 }}
                r="5"
                fill="#B45309"
              />
              <circle cx="130" cy="130" r="6.5" fill="#0F172A" />
            </svg>
          </div>

          <div className="mt-3 flex items-center gap-4 text-[13px] font-semibold text-[#64748B]">
            <span className="inline-flex items-center gap-1.5 text-[#047857]">
              <span className="w-3 h-3 rounded-full bg-[#ECFDF5] border border-[#047857]" /> Inicio: 10 h
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#B45309]">
              <span className="w-4 border-t-2 border-dashed border-[#B45309]" /> Recorrido +{addedHours} h
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#1D4ED8]">
              <span className="w-3 h-3 rounded-full bg-[#1D4ED8]" /> Residuo: {displayHour} h
            </span>
          </div>
        </div>

        {/* Right: Formal explanation & live equation */}
        <div className="col-span-7 flex flex-col gap-5">
          <div className="surface-card rounded-2xl p-6">
            <h2 className="font-display text-[22px] font-bold text-[#0F172A]">
              Analogía del Reloj (Roldán López, 2022)
            </h2>
            <p className="mt-2 text-[18px] text-[#334155] leading-relaxed">
              Si a las <strong>10:00 h</strong> avanzamos{' '}
              <strong className="tabular-math text-[#1D4ED8]">{addedHours} horas</strong>, sumamos{' '}
              <strong className="tabular-math text-[#0F172A]">{totalHours} horas</strong>. El reloj
              completa <strong className="tabular-math">{turns}</strong>{' '}
              {turns === 1 ? 'vuelta' : 'vueltas'} y marca las{' '}
              <strong className="tabular-math text-[#B45309]">{displayHour}:00 h</strong>.
            </p>
          </div>

          <FormulaBanner tone="cobalt" className="text-[25px] py-4">
            {totalHours} = 12 × {turns} + {remainder} &nbsp;⇒&nbsp; {totalHours} ≡ {remainder} (mod 12)
          </FormulaBanner>

          <StepReveal visible={step >= 1} dimmedWhenHidden>
            <div className="rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0] p-5">
              <p className="text-[16px] font-bold text-[#047857]">¿Por qué es vital en Hill?</p>
              <p className="mt-1.5 text-[17px] text-[#065F46] leading-relaxed">
                Un producto matricial como{' '}
                <span className="tabular-math font-bold">3(18) + 2(4) + 1(3) = 65</span> excede el
                alfabeto. Al aplicar <strong>módulo 27</strong>, el número retorna a{' '}
                <span className="tabular-math font-bold">[0, 26]</span>:{' '}
                <span className="tabular-math font-bold">65 = 2×27 + 11 → L</span>.
              </p>
            </div>
          </StepReveal>
        </div>
      </div>
    </SlideLayout>
  );
};

/* ── SLIDE 12: CONGRUENCIA Y NEGATIVOS EN Z27 ── */
export const Slide12Congruence: React.FC<SlideProps> = ({ step }) => {
  const negatives = [
    { raw: '−3', formula: '27 − 3', res: '24' },
    { raw: '−1', formula: '27 − 1', res: '26' },
    { raw: '−10', formula: '27 − 10', res: '17' },
  ];

  return (
    <SlideLayout
      title="Congruencia Modular y Conversión de Negativos"
      subtitle="Dos enteros son congruentes módulo n si dejan el mismo residuo o si su diferencia es múltiplo exacto de n."
      slideNumber={12}
      sectionLabel="Marco Matemático"
    >
      <div className="grid grid-cols-12 gap-6 h-full items-center">
        <div className="col-span-7 flex flex-col gap-4">
          <FormulaBanner tone="cobalt" className="text-[23px] py-4">
            a ≡ b (mod n) &nbsp;⇔&nbsp; n divide a (a − b)
          </FormulaBanner>

          <div className="surface-card rounded-2xl p-6 space-y-3.5">
            <h2 className="font-display text-[21px] font-bold text-[#0F172A]">
              Ejemplo Verificado: 24 ≡ −1 (mod 5)
            </h2>
            <div className="grid grid-cols-2 gap-4 text-[16px]">
              <div className="rounded-xl bg-[#F6F8FB] border border-[#DCE3EE] p-4">
                <p className="text-[13.5px] font-bold text-[#1D4ED8]">Condición 1 · Mismo residuo</p>
                <p className="mt-2 tabular-math text-[#0F172A]">24 = 4 × 5 + <strong>4</strong></p>
                <p className="tabular-math text-[#0F172A]">−1 = (−1) × 5 + <strong>4</strong></p>
              </div>
              <div className="rounded-xl bg-[#F6F8FB] border border-[#DCE3EE] p-4">
                <p className="text-[13.5px] font-bold text-[#047857]">Condición 2 · Resta divisible</p>
                <p className="mt-2 tabular-math text-[#0F172A]">24 − (−1) = <strong>25</strong></p>
                <p className="tabular-math text-[#047857]">25 = 5 × 5 (múltiplo de 5)</p>
              </div>
            </div>
            <p className="text-[16px] text-[#475569]">
              Ambos comparten el residuo <strong className="tabular-math text-[#B45309]">4</strong>{' '}
              dentro del límite circular permitido <span className="tabular-math">[0, 4]</span>.
            </p>
          </div>
        </div>

        <div className="col-span-5">
          <StepReveal visible={step >= 1} dimmedWhenHidden>
            <div className="surface-elevated rounded-2xl p-6 border-[#FDE68A] bg-[#FFFDF7]">
              <h3 className="font-display text-[20px] font-bold text-[#B45309]">
                Aplicación directa a negativos en ℤ₂₇
              </h3>
              <p className="mt-1.5 text-[16px] text-[#475569]">
                En cofactores y Euclides extendido aparecen negativos; todo{' '}
                <span className="tabular-math font-bold">−a</span> se normaliza como{' '}
                <span className="tabular-math font-bold">27 − a</span>:
              </p>

              <div className="mt-4 space-y-3">
                {negatives.map((item, idx) => (
                  <StepReveal key={item.raw} visible={step >= idx + 1} dimmedWhenHidden>
                    <div className="flex items-center justify-between rounded-xl bg-white border border-[#FDE68A] px-4 py-3 tabular-math">
                      <span className="text-lg font-bold text-[#BE123C]">{item.raw}</span>
                      <span className="text-sm text-[#64748B]">≡ {item.formula} =</span>
                      <span className="text-xl font-extrabold text-[#047857]">{item.res}</span>
                      <span className="text-xs font-bold px-2.5 py-1 rounded bg-[#FEF3C7] text-[#92400E]">
                        mod 27
                      </span>
                    </div>
                  </StepReveal>
                ))}
              </div>
            </div>
          </StepReveal>
        </div>
      </div>
    </SlideLayout>
  );
};

/* ── SLIDE 13: EL ANILLO Z27 Y EL ALFABETO ESPAÑOL (BUCLE AUTOMÁTICO + CONTROLES ABAJO) ── */
const RING_PRESETS = ['RED', 'XBL', 'SOL', 'Ñ'] as const;

export const Slide13RingAlphabet: React.FC<SlideProps> = () => {
  const { index: presetIdx, isAuto, selectManual, resumeAuto } = useAutoCycle(
    RING_PRESETS.length,
    2400,
    0,
  );
  const preset = RING_PRESETS[presetIdx];
  const highlighted = new Set([...preset]);

  return (
    <SlideLayout
      title="El Anillo ℤ₂₇ y el Alfabeto Español de 27 Letras"
      subtitle="Correspondencia biunívoca sin espacios ni tildes, integrando la letra Ñ exactamente en la posición 14."
      slideNumber={13}
      sectionLabel="Marco Matemático"
      bottomControls={
        <div className="flex items-center gap-2 bg-white border border-[#DCE3EE] rounded-full px-4 py-1.5 shadow-xs">
          <span className="text-[13px] font-bold text-[#475569]">Resaltar bloque:</span>
          {RING_PRESETS.map((word, idx) => (
            <button
              key={word}
              type="button"
              onClick={() => selectManual(idx)}
              className={`pressable tabular-math text-[13px] font-bold px-3.5 py-1 rounded-full border cursor-pointer ${
                preset === word
                  ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                  : 'bg-[#F8FAFC] text-[#334155] border-[#DCE3EE] hover:border-[#93C5FD]'
              }`}
            >
              {word === 'Ñ' ? 'Solo Ñ' : `"${word}"`}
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
      <div className="flex flex-col gap-4 h-full justify-center">
        <div className="grid grid-cols-9 gap-2.5">
          {[...ALFABETO].map((letter, idx) => {
            const isActive = highlighted.has(letter);
            const isEnye = letter === 'Ñ';
            return (
              <motion.div
                key={letter}
                animate={{ transform: isActive ? 'scale(1.05)' : 'scale(1)' }}
                transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
                className={`rounded-2xl p-3 border flex flex-col items-center justify-center transition-colors ${
                  isActive
                    ? preset === 'XBL'
                      ? 'bg-[#B45309] border-[#B45309] text-white shadow-md'
                      : 'bg-[#047857] border-[#047857] text-white shadow-md'
                    : isEnye
                      ? 'bg-[#FFFBEB] border-[#F59E0B] text-[#92400E]'
                      : 'bg-white border-[#DCE3EE] text-[#0F172A]'
                }`}
              >
                <span className="font-display text-[26px] font-extrabold leading-none">{letter}</span>
                <span
                  className={`mt-1.5 tabular-math text-[13px] font-bold px-2.5 py-0.5 rounded-md ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : isEnye
                        ? 'bg-[#FEF3C7] text-[#92400E]'
                        : 'bg-[#EDF2F8] text-[#475569]'
                  }`}
                >
                  {idx}
                </span>
              </motion.div>
            );
          })}
        </div>

        <div className="surface-card rounded-2xl px-6 py-3.5 flex items-center justify-between">
          <div className="text-[16px] text-[#334155]">
            Conjunto de residuos{' '}
            <span className="tabular-math font-bold text-[#1D4ED8]">
              ℤ₂₇ = {'{0, 1, 2, …, 26}'}
            </span>{' '}
            con suma y producto módulo 27. La letra{' '}
            <strong className="text-[#B45309]">Ñ = 14</strong> desplaza de O (15) a Z (26).
          </div>
          <div className="tabular-math text-[16px] font-extrabold px-4 py-2 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8]">
            {preset} → ({[...preset].map((ch) => ALFABETO.indexOf(ch)).join(', ')})ᵀ
          </div>
        </div>
      </div>
    </SlideLayout>
  );
};

/* ── SLIDE 14: INVERSO MULTIPLICATIVO MODULAR ── */
export const Slide14ModInverse: React.FC<SlideProps> = ({ step }) => (
  <SlideLayout
    title="Inverso Multiplicativo Modular"
    subtitle="En aritmética modular no existen divisiones decimales: «dividir» entre a equivale a multiplicar por a⁻¹."
    slideNumber={14}
    sectionLabel="Marco Matemático"
  >
    <div className="grid grid-cols-12 gap-6 h-full items-center">
      <div className="col-span-6 flex flex-col gap-4">
        <FormulaBanner tone="violet" className="text-[26px] py-4">
          a · x ≡ 1 (mod n) &nbsp;·&nbsp; x ∈ [0, n − 1]
        </FormulaBanner>

        <div className="surface-card rounded-2xl p-6 space-y-3.5">
          <h2 className="font-display text-[20px] font-bold text-[#0F172A]">
            Restricción Obligatoria de Existencia
          </h2>
          <p className="text-[17px] text-[#334155] leading-relaxed">
            Un entero <span className="tabular-math font-bold">a</span> posee inverso multiplicativo
            módulo <span className="tabular-math font-bold">n</span> <strong>si y solo si</strong>{' '}
            son coprimos (no comparten divisores primos):
          </p>
          <div className="rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] px-4 py-3 tabular-math text-center text-[19px] font-bold text-[#047857]">
            Existe a⁻¹ (mod n) &nbsp;⇔&nbsp; MCD(a, n) = 1
          </div>
          <p className="text-[14px] text-[#64748B]">
            Cálculo formal: Algoritmo de Euclides Extendido en tiempo O(log n) (<code className="code-literal text-[#5B21B6] font-bold">pow(a, -1, n)</code> en Python 3.8+).
          </p>
        </div>
      </div>

      <div className="col-span-6 flex flex-col gap-4">
        <StepReveal visible={step >= 1} dimmedWhenHidden>
          <div className="surface-card rounded-2xl p-5">
            <p className="text-[13.5px] font-bold text-[#1D4ED8] mb-1.5">Ejemplo 1 · Inverso en ℤ₂₇</p>
            <p className="text-[17px] text-[#334155]">
              ¿Cuál es el inverso multiplicativo de <strong>2</strong> en módulo 27?
            </p>
            <p className="mt-2.5 tabular-math text-[18px] font-bold text-[#0F172A] bg-[#EFF6FF] border border-[#BFDBFE] rounded-xl px-4 py-3">
              2 · 14 = 28 = 1(27) + 1 &nbsp;⇒&nbsp; 2⁻¹ ≡ 14 (mod 27)
            </p>
          </div>
        </StepReveal>

        <StepReveal visible={step >= 2} dimmedWhenHidden>
          <div className="surface-elevated rounded-2xl p-5 border-[#DDD6FE]">
            <p className="text-[13.5px] font-bold text-[#5B21B6] mb-1.5">
              Ejemplo 2 · Despeje de Congruencia Lineal
            </p>
            <p className="text-[16px] text-[#475569] mb-2">
              Resolver <span className="tabular-math font-bold text-[#0F172A]">3x ≡ 4 (mod 5)</span>{' '}
              usando <span className="tabular-math font-bold text-[#5B21B6]">3⁻¹ ≡ 2</span> (pues 3·2 = 6 ≡ 1):
            </p>
            <div className="space-y-1.5 tabular-math text-[16px] bg-[#F5F3FF] rounded-xl p-4 border border-[#DDD6FE]">
              <p>2 · (3x) ≡ 2 · 4 (mod 5)</p>
              <p>6x ≡ 8 (mod 5)</p>
              <p className="font-extrabold text-[#047857]">1·x ≡ 3 (mod 5) &nbsp;⇒&nbsp; x ≡ 3</p>
            </div>
          </div>
        </StepReveal>
      </div>
    </div>
  </SlideLayout>
);

/* ── SLIDE 15: ¿POR QUÉ Z27 ES ANILLO Y NO CUERPO? (BUCLE AUTOMÁTICO + TOQUE LIBRE) ── */
const RING_TOUR = [8, 9, 2, 3, 17, 0];

export const Slide15RingVsField: React.FC<SlideProps> = () => {
  const [manualNumber, setManualNumber] = useState<number | null>(null);
  const { index: tourIdx } = useAutoCycle(RING_TOUR.length, 2100, 0, manualNumber !== null);
  const selected = manualNumber ?? RING_TOUR[tourIdx];
  const selectedGcd = gcd(selected, 27);
  const selectedInv = selectedGcd === 1 ? extendedGcd(selected, 27).inverse : null;

  return (
    <SlideLayout
      title="¿Por qué ℤ₂₇ es un Anillo y no un Cuerpo?"
      subtitle="Al ser 27 = 3³ un número compuesto, los 9 múltiplos de 3 carecen de inverso multiplicativo; solo las 18 unidades son invertibles."
      slideNumber={15}
      sectionLabel="Marco Matemático"
    >
      <div className="grid grid-cols-12 gap-6 h-full items-center">
        {/* Interactive 3x9 ring map */}
        <div className="col-span-7 surface-elevated rounded-2xl p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[14px] font-bold text-[#334155]">
              Mapa de los 27 residuos de ℤ₂₇
            </span>
            <div className="flex items-center gap-3 text-[13px] font-semibold">
              <span className="inline-flex items-center gap-1.5 text-[#047857]">
                <span className="w-3 h-3 rounded-sm bg-[#047857]" /> 18 unidades (MCD = 1)
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#BE123C]">
                <span className="w-3 h-3 rounded-sm bg-[#BE123C]" /> 9 múltiplos de 3
              </span>
            </div>
          </div>

          <div data-interactive="true" className="grid grid-cols-9 gap-2">
            {Array.from({ length: 27 }).map((_, n) => {
              const forbidden = n % 3 === 0;
              const active = selected === n;
              return (
                <button
                  key={n}
                  type="button"
                  onClick={() => setManualNumber(n)}
                  className={`pressable h-12 rounded-xl border tabular-math text-[17px] font-bold transition-all cursor-pointer ${
                    active
                      ? forbidden
                        ? 'bg-[#BE123C] border-[#BE123C] text-white ring-2 ring-[#BE123C]/30'
                        : 'bg-[#047857] border-[#047857] text-white ring-2 ring-[#047857]/30'
                      : forbidden
                        ? 'bg-[#FFF1F2] border-[#FECDD3] text-[#BE123C] hover:border-[#E11D48]'
                        : 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46] hover:border-[#047857]'
                  }`}
                >
                  {n}
                </button>
              );
            })}
          </div>

          {/* Live inspector bar */}
          <div
            className={`mt-4 rounded-xl border px-4 py-3 flex items-center justify-between ${
              selectedInv !== null
                ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]'
                : 'bg-[#FFF1F2] border-[#FECDD3] text-[#9F1239]'
            }`}
          >
            <div className="flex items-center gap-2.5 text-[15px] font-semibold">
              {selectedInv !== null ? (
                <CheckCircle2 className="w-5 h-5 text-[#047857] shrink-0" />
              ) : (
                <XCircle className="w-5 h-5 text-[#BE123C] shrink-0" />
              )}
              <span className="tabular-math">
                {selectedInv !== null
                  ? `MCD(${selected}, 27) = 1 → ${selected}⁻¹ ≡ ${selectedInv} (mod 27)`
                  : `MCD(${selected}, 27) = ${selectedGcd} ≠ 1 → Sin inverso (múltiplo de 3)`}
              </span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {selectedInv !== null && (
                <span className="tabular-math text-[13px] font-bold bg-white/85 px-3 py-1 rounded-lg">
                  {selected} · {selectedInv} = {selected * selectedInv} ≡ 1
                </span>
              )}
              {manualNumber !== null && (
                <button
                  type="button"
                  data-interactive="true"
                  onClick={() => setManualNumber(null)}
                  className="pressable inline-flex items-center gap-1 text-[12px] font-bold px-2.5 py-1 rounded-lg bg-white/90 text-[#1D4ED8] border border-[#BFDBFE] cursor-pointer"
                >
                  <Play className="w-3 h-3 fill-current" /> Auto
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right: Sculptural Z27 ring visual + Ring vs Field distinction */}
        <div className="col-span-5 flex flex-col gap-3.5">
          <div className="surface-card rounded-2xl p-3 flex items-center gap-4">
            <img
              src="/assets/z27-modular-ring.jpg"
              alt="Escultura circular de 27 prismas representando el anillo modular Z27"
              className="w-32 h-24 object-cover rounded-xl shrink-0"
            />
            <div className="text-[14.5px] text-[#334155] leading-snug">
              <p className="font-bold text-[#0F172A]">Anillo ℤ₂₇ (27 = 3³)</p>
              <p className="mt-1">
                La paridad no importa; <strong>el único factor primo prohibido es el 3</strong>.
              </p>
            </div>
          </div>

          <div className="surface-card rounded-2xl p-4.5 text-[15.5px] text-[#334155] space-y-2">
            <p>
              <strong className="text-[#1D4ED8]">Cuerpo (ℤₚ primo):</strong> todos en [1, p−1] tienen inverso.
            </p>
            <p>
              <strong className="text-[#B45309]">Anillo (ℤ₂₇):</strong> solo las <strong>18 unidades</strong> coprimas con 27 permiten invertir K.
            </p>
          </div>

          <FormulaBanner tone="cobalt" className="text-[18px] py-3.5">
            MCD(det K, 27) = 1 &nbsp;⇔&nbsp; det(K) ≢ 0 (mod 3)
          </FormulaBanner>
        </div>
      </div>
    </SlideLayout>
  );
};

/* ── SLIDE 16: TEOREMA DE LA MATRIZ INVERSA MODIFICADA ── */
export const Slide16InverseTheorem: React.FC<SlideProps> = ({ step }) => (
  <SlideLayout
    title="Teorema de la Matriz Inversa Modificada en ℤ₂₇"
    subtitle="Sustituimos la división real por el producto con el inverso multiplicativo modular del determinante."
    slideNumber={16}
    sectionLabel="Marco Matemático"
  >
    <div className="flex flex-col gap-5 h-full justify-center">
      <div className="grid grid-cols-2 gap-5">
        <div className="surface-card rounded-2xl p-5 opacity-85">
          <p className="text-[13.5px] font-bold text-[#64748B]">Álgebra clásica en ℝ (decimales)</p>
          <p className="mt-2 tabular-math text-[23px] font-bold text-[#475569]">
            K⁻¹ = (1 / det K) · Adj(K)
          </p>
          <p className="mt-1.5 text-[15px] text-[#64748B]">
            Produce fracciones (ej. 1/8 = 0.125), incompatibles con letras enteras en [0, 26].
          </p>
        </div>

        <div className="surface-elevated rounded-2xl p-5 border-[#DDD6FE] bg-[#FAF8FF]">
          <p className="text-[13.5px] font-bold text-[#5B21B6]">Fórmula Central en el Anillo ℤ₂₇</p>
          <p className="mt-2 tabular-math text-[25px] font-extrabold text-[#5B21B6]">
            K⁻¹ ≡ (det K)⁻¹ · Adj(K) (mod 27)
          </p>
          <p className="mt-1.5 text-[15px] text-[#4C1D95] font-medium">
            Donde Adj(K) = [Cof(K)]ᵀ y garantiza exactamente K · K⁻¹ ≡ I₃ (mod 27).
          </p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-5">
        {[
          {
            n: '1',
            title: 'Determinante (det K)',
            tone: 'text-[#1D4ED8] bg-[#EFF6FF] border-[#BFDBFE]',
            body: 'Se calcula por Sarrus o desarrollo de Laplace. Debe reducirse mod 27 y cumplir det(K) ≢ 0 (mod 3).',
          },
          {
            n: '2',
            title: 'Cofactores y Adjunta',
            tone: 'text-[#B45309] bg-[#FFFBEB] border-[#FDE68A]',
            body: 'Cada cofactor es Cᵢⱼ = (−1)ⁱ⁺ʲ · Mᵢⱼ con Mᵢⱼ menor 2×2. Luego se transpone: Adj(K) = [Cof(K)]ᵀ.',
          },
          {
            n: '3',
            title: 'Escalar Inverso (det K)⁻¹',
            tone: 'text-[#047857] bg-[#ECFDF5] border-[#A7F3D0]',
            body: 'Se multiplica cada entrada entera de Adj(K) por (det K)⁻¹ y se reduce módulo 27 para construir K⁻¹.',
          },
        ].map((item, idx) => (
          <StepReveal key={item.n} visible={step >= idx} dimmedWhenHidden>
            <div className="surface-card rounded-2xl p-5 h-full">
              <span className={`tabular-math text-[13px] font-bold px-3 py-1 rounded-lg border ${item.tone}`}>
                Componente {item.n}
              </span>
              <h3 className="mt-3 font-display text-[20px] font-bold text-[#0F172A]">{item.title}</h3>
              <p className="mt-2 text-[16px] text-[#475569] leading-relaxed">{item.body}</p>
            </div>
          </StepReveal>
        ))}
      </div>
    </div>
  </SlideLayout>
);

/* ── SLIDE 17: EJEMPLO DIDÁCTICO 2x2 (PALABRA «ALGEBRA» Y FRASE «HOLA MUNDO») ── */
const EXAMPLE_2X2_CASES = {
  algebra: {
    label: 'ALGEBRA (4 bloques)',
    question: 'Cifrar «ALGEBRA» en ℤ₂₇ con clave K (2×2), det(K) = 1.',
    prep: 'ALGEBRA (7) + relleno X → ALGEBRAX (4 bloques)',
    finalSummary: 'ALGEBRA → BVLÑMKMU',
    blocks: [
      { block: 'AL', v: [0, 11], letters: ['A', 'L'], out: ['B', 'V'], kp: '(55, 22)', mod: '(1, 22)' },
      { block: 'GE', v: [6, 4], letters: ['G', 'E'], out: ['L', 'Ñ'], kp: '(38, 14)', mod: '(11, 14)' },
      { block: 'BR', v: [1, 18], letters: ['B', 'R'], out: ['M', 'K'], kp: '(93, 37)', mod: '(12, 10)' },
      { block: 'AX', v: [0, 24], letters: ['A', 'X'], out: ['M', 'U'], kp: '(120, 48)', mod: '(12, 21)' },
    ],
  },
  holamundo: {
    label: 'HOLA MUNDO (5 bloques)',
    question: 'Cifrar la frase «HOLA MUNDO» en ℤ₂₇ con clave K (2×2), det(K) = 1.',
    prep: 'Sin espacio: HOLAMUNDO (9) + relleno X → HOLAMUNDOX (5 bloques)',
    finalSummary: 'HOLA MUNDO → OKGLGAASDJ',
    blocks: [
      { block: 'HO', v: [7, 15], letters: ['H', 'O'], out: ['O', 'K'], kp: '(96, 37)', mod: '(15, 10)' },
      { block: 'LA', v: [11, 0], letters: ['L', 'A'], out: ['G', 'L'], kp: '(33, 11)', mod: '(6, 11)' },
      { block: 'MU', v: [12, 21], letters: ['M', 'U'], out: ['G', 'A'], kp: '(141, 54)', mod: '(6, 0)' },
      { block: 'ND', v: [13, 3], letters: ['N', 'D'], out: ['A', 'S'], kp: '(54, 19)', mod: '(0, 19)' },
      { block: 'OX', v: [15, 24], letters: ['O', 'X'], out: ['D', 'J'], kp: '(165, 63)', mod: '(3, 9)' },
    ],
  },
} as const;

const K_2X2 = [
  [3, 5],
  [1, 2],
];

export const Slide17Example2x2: React.FC<SlideProps> = () => {
  const [caseId, setCaseId] = useState<'algebra' | 'holamundo'>('algebra');
  const activeCase = EXAMPLE_2X2_CASES[caseId];
  const { index: rawIdx, isAuto, selectManual, resumeAuto } = useAutoCycle(
    activeCase.blocks.length,
    2200,
    0,
  );
  const activeBlockIdx = rawIdx % activeCase.blocks.length;
  const current = activeCase.blocks[activeBlockIdx];

  return (
    <SlideLayout
      title={`Calentamiento Didáctico 2×2: «${caseId === 'algebra' ? 'ALGEBRA' : 'HOLA MUNDO'}»`}
      subtitle="División en bloques de longitud 2 con relleno «X» y multiplicación matricial por clave unimodular 2×2 (det K = 1) en ℤ₂₇."
      slideNumber={17}
      sectionLabel="Marco Teórico"
      bottomControls={
        <div className="flex items-center gap-2 bg-white border border-[#DCE3EE] rounded-full px-4 py-1.5 shadow-xs flex-wrap justify-center">
          {(['algebra', 'holamundo'] as const).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setCaseId(id);
                resumeAuto();
              }}
              className={`pressable text-[12.5px] font-bold px-3 py-1 rounded-full border cursor-pointer ${
                caseId === id
                  ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                  : 'bg-[#F8FAFC] text-[#334155] border-[#DCE3EE]'
              }`}
            >
              {EXAMPLE_2X2_CASES[id].label}
            </button>
          ))}
          <span className="w-[1px] h-4 bg-[#DCE3EE] mx-0.5" />
          {activeCase.blocks.map((b, idx) => (
            <button
              key={b.block}
              type="button"
              onClick={() => selectManual(idx)}
              className={`pressable tabular-math text-[12.5px] font-bold px-3 py-1 rounded-full border cursor-pointer ${
                activeBlockIdx === idx
                  ? 'bg-[#B45309] text-white border-[#B45309]'
                  : 'bg-[#F8FAFC] text-[#334155] border-[#DCE3EE]'
              }`}
            >
              {b.block}→{b.out.join('')}
            </button>
          ))}
          {!isAuto && (
            <button
              type="button"
              onClick={resumeAuto}
              className="pressable inline-flex items-center gap-1 text-[12px] font-bold px-2.5 py-1 rounded-full bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE] cursor-pointer"
            >
              <Play className="w-3 h-3 fill-current" /> Auto
            </button>
          )}
        </div>
      }
    >
      <div className="flex flex-col gap-3 h-full justify-center">
        <div className="grid grid-cols-12 gap-5 items-center">
          <div className="col-span-4 surface-elevated rounded-2xl p-4 flex flex-col items-center gap-2">
            <p className="text-[12.5px] font-bold text-[#1D4ED8] text-center leading-snug">
              {activeCase.question}
            </p>
            <MatrixGrid values={K_2X2} label="Clave K (2×2)" tone="cobalt" size="xs" highlightRow={0} />
            <div className="text-center tabular-math text-[12.5px] font-bold text-[#047857] bg-[#ECFDF5] border border-[#A7F3D0] rounded-lg px-2.5 py-1">
              det(K) = 3·2 − 5·1 = 1 · MCD(1, 27) = 1
            </div>
            <p className="text-center text-[12.5px] text-[#475569] leading-snug">
              <strong>Paso 1:</strong> {activeCase.prep}
            </p>
          </div>

          <div className="col-span-8 surface-card rounded-2xl overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#EDF2F8] text-[12.5px] font-bold text-[#334155]">
                  <th className="py-2 px-3.5">Bloque</th>
                  <th className="py-2 px-3.5">Vector P</th>
                  <th className="py-2 px-3.5">K · P</th>
                  <th className="py-2 px-3.5">Módulo 27</th>
                  <th className="py-2 px-3.5">Salida</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDF2F8] tabular-math text-[14px]">
                {activeCase.blocks.map((row, idx) => (
                  <tr
                    key={row.block}
                    data-interactive="true"
                    onClick={() => selectManual(idx)}
                    className={`cursor-pointer transition-colors ${
                      activeBlockIdx === idx ? 'bg-[#FFFBEB]' : 'bg-white hover:bg-[#F8FAFC]'
                    }`}
                  >
                    <td className="py-2 px-3.5 font-extrabold text-[#047857]">{row.block}</td>
                    <td className="py-2 px-3.5 text-[#334155]">({row.v.join(', ')})</td>
                    <td className="py-2 px-3.5 text-[#1D4ED8] font-bold">{row.kp}</td>
                    <td className="py-2 px-3.5 font-bold text-[#0F172A]">{row.mod}</td>
                    <td className="py-2 px-3.5">
                      <span className="px-2.5 py-0.5 rounded-md bg-[#FEF3C7] text-[#92400E] font-extrabold">
                        {row.out.join('')}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="px-4 py-2 bg-[#ECFDF5] border-t-2 border-[#047857]/30 flex items-center justify-between text-[14px]">
              <span className="font-bold text-[#065F46]">Respuesta verificada (K⁻¹ · C ≡ P)</span>
              <span className="tabular-math font-extrabold text-[#047857] bg-white border border-[#047857] rounded-lg px-2.5 py-0.5">
                {activeCase.finalSummary}
              </span>
            </div>
          </div>
        </div>

        {/* Moving numbers row for active 2x2 block */}
        <FlyingDotProductBar
          animKey={`alg-${caseId}-${current.block}`}
          rowLabel={`Fila 1 × ${current.block}`}
          rowValues={K_2X2[0]}
          colValues={[...current.v]}
          colLetters={[...current.letters]}
          resultLetter={current.out[0]}
        />
      </div>
    </SlideLayout>
  );
};
