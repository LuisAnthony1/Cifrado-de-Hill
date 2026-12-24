import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SlideProps } from '../types/presentation';
import { SlideLayout } from '../components/SlidePrimitives';
import { FormulaBanner, MatrixGrid, StepReveal, VectorColumn } from '../components/MathBlocks';
import { calcularCofactores, DEFAULT_INV_K, DEFAULT_KEY_K } from '../lib/hillMath';

/* ── SLIDE 23: FLUJO DE DESENCRIPTACIÓN (7 PASOS) Y LAPLACE ── */
const FLOW_STEPS = [
  { n: '1', label: 'Determinante', val: 'det(K) = 8' },
  { n: '2', label: 'Cofactores', val: 'Cof(K) mod 27' },
  { n: '3', label: 'Adjunta', val: 'Adj = Cofᵀ' },
  { n: '4', label: 'Inverso det', val: '8⁻¹ ≡ 17' },
  { n: '5', label: 'Inversa K⁻¹', val: '17·Adj mod 27' },
  { n: '6', label: 'Verificación', val: 'K·K⁻¹ ≡ I₃' },
  { n: '7', label: 'Recuperación', val: 'XBL → RED' },
];

export const Slide23DecryptFlowLaplace: React.FC<SlideProps> = ({ step }) => (
  <SlideLayout
    title="Fase de Desencriptación: Flujo en 7 Pasos y Verificación por Laplace"
    subtitle="Construcción auditada de K⁻¹ ≡ (det K)⁻¹ · Adj(K) (mod 27) y doble comprobación del determinante."
    slideNumber={23}
    sectionLabel="Desencriptación"
  >
    <div className="flex flex-col gap-5 h-full justify-center">
      {/* 7-step instrument strip */}
      <div className="grid grid-cols-7 gap-2.5">
        {FLOW_STEPS.map((fs, idx) => (
          <motion.div
            key={fs.n}
            initial={false}
            animate={{
              opacity: step >= 1 || idx === 0 ? 1 : 0.35,
              transform: step >= 1 || idx === 0 ? 'translateY(0px)' : 'translateY(6px)',
            }}
            transition={{ duration: 0.24, delay: idx * 0.03, ease: [0.23, 1, 0.32, 1] }}
            className={`rounded-2xl p-3.5 border text-center flex flex-col justify-between ${
              idx === 6
                ? 'bg-[#ECFDF5] border-[#A7F3D0]'
                : idx === 4
                  ? 'bg-[#F5F3FF] border-[#DDD6FE]'
                  : 'bg-white border-[#DCE3EE]'
            }`}
          >
            <span className="tabular-math text-[11px] font-bold text-[#64748B]">PASO {fs.n}</span>
            <p className="mt-1 font-display text-sm font-bold text-[#0F172A]">{fs.label}</p>
            <p className="mt-1.5 tabular-math text-[11px] font-bold text-[#1D4ED8]">{fs.val}</p>
          </motion.div>
        ))}
      </div>

      {/* Laplace verification card */}
      <StepReveal visible={step >= 1} dimmedWhenHidden>
        <div className="surface-elevated rounded-2xl p-6 grid grid-cols-12 gap-6 items-center">
          <div className="col-span-4 flex justify-center">
            <MatrixGrid
              values={DEFAULT_KEY_K}
              label="Desarrollo Fila 1: [2, 3, 1]"
              tone="cobalt"
              highlightRow={0}
              size="md"
            />
          </div>

          <div className="col-span-8 space-y-3">
            <h2 className="font-display text-xl font-bold text-[#0F172A]">
              Comprobación del Determinante por Cofactores de Laplace
            </h2>
            <div className="rounded-xl bg-[#F6F8FB] border border-[#DCE3EE] p-4 tabular-math text-[15px] space-y-2">
              <p>
                det(K) = <strong className="text-[#1D4ED8]">+2</strong>·(1·1 − 2·2){' '}
                <strong className="text-[#BE123C]">− 3</strong>·(1·1 − 2·3){' '}
                <strong className="text-[#1D4ED8]">+ 1</strong>·(1·2 − 1·3)
              </p>
              <p>
                det(K) = 2(−3) − 3(−5) + 1(−1) = −6 + 15 − 1 ={' '}
                <strong className="text-xl text-[#047857]">8</strong>
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] px-4 py-1.5 text-sm font-bold text-[#047857]">
                <CheckCircle2 className="w-4 h-4" /> Coincidencia total: Sarrus = Laplace = 8
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] px-4 py-1.5 text-sm font-bold text-[#1D4ED8] tabular-math">
                MCD(8, 27) = 1 → Invertible en ℤ₂₇
              </span>
            </div>
          </div>
        </div>
      </StepReveal>
    </div>
  </SlideLayout>
);

/* ── SLIDE 24: CÁLCULO INTERACTIVO DE LOS 9 COFACTORES Y MATRIZ ADJUNTA ── */
export const Slide24CofactorsAdjugate: React.FC<SlideProps> = ({ step }) => {
  const { details, cofMatrix, adjMatrix } = calcularCofactores(DEFAULT_KEY_K);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = details[selectedIdx];

  return (
    <SlideLayout
      title="Cálculo de los Nueve Cofactores y Matriz Adjunta"
      subtitle="Toca cualquier celda de K para tachar su fila/columna y aislar su menor 2×2. Al final transponemos Cof(K) → Adj(K)."
      slideNumber={24}
      sectionLabel="Desencriptación"
    >
      <div className="grid grid-cols-12 gap-5 h-full items-center">
        {/* Left: Interactive K grid + Active Cofactor Inspector */}
        <div className="col-span-5 flex flex-col gap-3.5">
          <div className="surface-elevated rounded-2xl p-4 flex items-center justify-around">
            <MatrixGrid
              values={DEFAULT_KEY_K}
              label="Toca una celda (i, j)"
              tone="cobalt"
              crossedRow={current.row}
              crossedCol={current.col}
              highlightCells={[[current.row, current.col]]}
              onCellClick={(r, c) => setSelectedIdx(r * 3 + c)}
              size="sm"
            />

            <div className="flex flex-col items-center">
              <span className="text-xs font-bold text-[#5B21B6] mb-1">
                Menor M{current.row + 1}
                {current.col + 1}
              </span>
              <MatrixGrid values={current.minor} tone="violet" size="sm" />
            </div>
          </div>

          {/* Detail formula box */}
          <div className="rounded-2xl bg-[#F5F3FF] border border-[#DDD6FE] p-4 tabular-math text-sm space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#5B21B6]">
                Cofactor C{current.row + 1}
                {current.col + 1} = ({current.sign > 0 ? '+' : '−'}) · M{current.row + 1}
                {current.col + 1}
              </span>
              <span className="text-xs px-2 py-0.5 rounded bg-white text-[#4C1D95] border border-[#DDD6FE]">
                Signo (−1)^{current.row + current.col + 2}
              </span>
            </div>
            <p className="text-[#0F172A]">
              = ({current.sign > 0 ? '+' : '−'})({current.minor[0][0]}·{current.minor[1][1]} −{' '}
              {current.minor[0][1]}·{current.minor[1][0]}) ={' '}
              <strong>{current.rawValue}</strong> ≡{' '}
              <strong className="text-[#047857] text-base">{current.modValue} (mod 27)</strong>
            </p>
          </div>
        </div>

        {/* Center/Right: All 9 cofactors + Cof(K) -> Adj(K) */}
        <div className="col-span-7 flex flex-col gap-4">
          <div data-interactive="true" className="grid grid-cols-3 gap-2">
            {details.map((d, idx) => {
              const active = idx === selectedIdx;
              return (
                <button
                  key={`${d.row}-${d.col}`}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={`pressable text-left rounded-xl px-3 py-2 border tabular-math text-xs transition-all cursor-pointer ${
                    active
                      ? 'bg-[#5B21B6] border-[#5B21B6] text-white shadow-sm'
                      : 'bg-white border-[#DCE3EE] text-[#334155] hover:border-[#A78BFA]'
                  }`}
                >
                  <span className="font-bold">
                    C{d.row + 1}
                    {d.col + 1}
                  </span>
                  <span className="ml-1.5 opacity-85">
                    = {d.rawValue} ≡ <strong>{d.modValue}</strong>
                  </span>
                </button>
              );
            })}
          </div>

          <StepReveal visible={step >= 1} dimmedWhenHidden>
            <div className="surface-card rounded-2xl p-4 flex items-center justify-around">
              <MatrixGrid values={cofMatrix} label="Cof(K) mod 27" tone="amber" size="sm" />
              <div className="flex flex-col items-center gap-1 text-[#5B21B6]">
                <span className="tabular-math text-xs font-bold">[Cof(K)]ᵀ</span>
                <ArrowRight className="w-6 h-6" />
                <span className="text-[11px] font-medium text-[#64748B]">Transponer</span>
              </div>
              <MatrixGrid values={adjMatrix} label="Adj(K) mod 27" tone="violet" size="sm" />
            </div>
          </StepReveal>
        </div>
      </div>
    </SlideLayout>
  );
};

/* ── SLIDE 25: ALGORITMO DE EUCLIDES EXTENDIDO Y MATRIZ INVERSA K⁻¹ ── */
export const Slide25ExtendedEuclid: React.FC<SlideProps> = ({ step }) => {
  const { adjMatrix } = calcularCofactores(DEFAULT_KEY_K);

  return (
    <SlideLayout
      title="Euclides Extendido (8⁻¹ ≡ 17) y Matriz Inversa Modular K⁻¹"
      subtitle="Hallamos el inverso de det(K) = 8 módulo 27 y lo multiplicamos por cada elemento de la adjunta."
      slideNumber={25}
      sectionLabel="Desencriptación"
    >
      <div className="grid grid-cols-12 gap-6 h-full items-center">
        {/* Left: Extended Euclid */}
        <div className="col-span-6 flex flex-col gap-3.5">
          <div className="surface-card rounded-2xl p-5">
            <p className="text-xs font-bold text-[#1D4ED8] mb-2">1. Divisiones Sucesivas · MCD(27, 8)</p>
            <div className="space-y-1.5 tabular-math text-[15px] text-[#0F172A]">
              <p>27 = 3 · 8 + <strong className="text-[#B45309]">3</strong></p>
              <p>&nbsp;8 = 2 · 3 + <strong className="text-[#B45309]">2</strong></p>
              <p>&nbsp;3 = 1 · 2 + <strong className="text-[#047857]">1</strong></p>
            </div>
          </div>

          <StepReveal visible={step >= 1} dimmedWhenHidden>
            <div className="surface-elevated rounded-2xl p-5 border-[#DDD6FE] bg-[#FAF8FF]">
              <p className="text-xs font-bold text-[#5B21B6] mb-2">2. Sustitución Regresiva</p>
              <div className="space-y-1.5 tabular-math text-sm text-[#0F172A]">
                <p>1 = 3 − 2 = 3 − (8 − 2·3) = 3·3 − 8</p>
                <p>1 = 3(27 − 3·8) − 8 = 3·27 − <strong>10</strong>·8</p>
                <p className="pt-2 text-base font-extrabold text-[#5B21B6]">
                  −10 ≡ 27 − 10 = 17 (mod 27)
                </p>
              </div>
              <p className="mt-2.5 text-xs tabular-math font-bold text-[#047857] bg-[#ECFDF5] border border-[#A7F3D0] rounded-lg px-3 py-1.5">
                Verificación: 8 · 17 = 136 = 5(27) + 1 ≡ 1 (mod 27) ✔
              </p>
            </div>
          </StepReveal>
        </div>

        {/* Right: Scalar multiplication -> K⁻¹ */}
        <div className="col-span-6 flex flex-col gap-4">
          <StepReveal visible={step >= 2} dimmedWhenHidden>
            <div className="surface-card rounded-2xl p-5">
              <p className="text-xs font-bold text-[#B45309] mb-2.5">
                3. Solo existen 3 valores distintos en Adj(K): {'{24, 26, 5}'}
              </p>
              <div className="space-y-2 tabular-math text-sm">
                <div className="flex justify-between items-center rounded-xl bg-[#FFFBEB] border border-[#FDE68A] px-3.5 py-2">
                  <span>17 × 24 = 408 = 15(27) + 3</span>
                  <strong className="text-[#5B21B6]">24 → 3</strong>
                </div>
                <div className="flex justify-between items-center rounded-xl bg-[#FFFBEB] border border-[#FDE68A] px-3.5 py-2">
                  <span>17 × 26 = 442 = 16(27) + 10</span>
                  <strong className="text-[#5B21B6]">26 → 10</strong>
                </div>
                <div className="flex justify-between items-center rounded-xl bg-[#FFFBEB] border border-[#FDE68A] px-3.5 py-2">
                  <span>17 × 5 = 85 = 3(27) + 4</span>
                  <strong className="text-[#5B21B6]">5 → 4</strong>
                </div>
              </div>
            </div>
          </StepReveal>

          <StepReveal visible={step >= 3} dimmedWhenHidden>
            <div className="surface-elevated rounded-2xl p-4 border-[#DDD6FE] flex items-center justify-around">
              <div className="text-center">
                <span className="tabular-math text-lg font-extrabold text-[#5B21B6]">17 ·</span>
              </div>
              <MatrixGrid values={adjMatrix} label="Adj(K)" tone="amber" size="sm" />
              <span className="tabular-math text-lg font-extrabold text-[#64748B]">≡</span>
              <MatrixGrid values={DEFAULT_INV_K} label="K⁻¹ (mod 27)" tone="violet" size="sm" />
            </div>
          </StepReveal>
        </div>
      </div>
    </SlideLayout>
  );
};

/* ── SLIDE 26: VERIFICACIÓN ALGEBRAICA K · K⁻¹ ≡ I₃ (MOD 27) ── */
const RAW_PROD: number[][] = [
  [28, 54, 27],
  [27, 28, 27],
  [27, 54, 28],
];
const IDENTITY: number[][] = [
  [1, 0, 0],
  [0, 1, 0],
  [0, 0, 1],
];

export const Slide26IdentityCheck: React.FC<SlideProps> = ({ step }) => {
  const [cell, setCell] = useState<[number, number]>([0, 0]);
  const [r, c] = cell;
  const kRow = DEFAULT_KEY_K[r];
  const invCol = [DEFAULT_INV_K[0][c], DEFAULT_INV_K[1][c], DEFAULT_INV_K[2][c]];
  const rawSum = RAW_PROD[r][c];
  const modRes = IDENTITY[r][c];

  return (
    <SlideLayout
      title="Verificación Algebraica: K · K⁻¹ ≡ I₃ (mod 27)"
      subtitle="Comprobamos que el producto modular devuelve exactamente la matriz identidad de orden 3. Toca cualquier celda del producto."
      slideNumber={26}
      sectionLabel="Desencriptación"
    >
      <div className="flex flex-col gap-5 h-full justify-center">
        {/* Matrix chain */}
        <div className="surface-elevated rounded-2xl p-5 flex items-center justify-center gap-3.5">
          <MatrixGrid
            values={DEFAULT_KEY_K}
            label="K"
            tone="cobalt"
            highlightRow={r}
            size="sm"
          />
          <span className="tabular-math text-xl font-bold text-[#64748B]">·</span>
          <MatrixGrid
            values={DEFAULT_INV_K}
            label="K⁻¹"
            tone="violet"
            highlightCol={c}
            size="sm"
          />
          <span className="tabular-math text-xl font-bold text-[#64748B]">=</span>
          <MatrixGrid
            values={RAW_PROD}
            label="Producto Entero"
            tone="amber"
            highlightCells={[[r, c]]}
            onCellClick={(nr, nc) => setCell([nr, nc])}
            size="sm"
          />
          <span className="tabular-math text-xl font-bold text-[#047857]">≡</span>
          <MatrixGrid
            values={IDENTITY}
            label="I₃ (mod 27)"
            tone="emerald"
            highlightCells={[[r, c]]}
            onCellClick={(nr, nc) => setCell([nr, nc])}
            size="sm"
          />
        </div>

        {/* Interactive dot-product detail */}
        <div className="grid grid-cols-12 gap-5 items-center">
          <div className="col-span-8 surface-card rounded-2xl p-5">
            <p className="text-xs font-bold text-[#1D4ED8]">
              Auditoría en vivo · Fila {r + 1} de K × Columna {c + 1} de K⁻¹
            </p>
            <p className="mt-2 tabular-math text-lg font-bold text-[#0F172A]">
              ({kRow[0]}·{invCol[0]}) + ({kRow[1]}·{invCol[1]}) + ({kRow[2]}·{invCol[2]}) ={' '}
              {kRow[0] * invCol[0]} + {kRow[1] * invCol[1]} + {kRow[2] * invCol[2]} ={' '}
              <span className="text-[#B45309]">{rawSum}</span>
            </p>
            <p className="mt-1.5 tabular-math text-sm text-[#475569]">
              {rawSum} = {Math.floor(rawSum / 27)} × 27 +{' '}
              <strong className="text-[#047857] text-base">{modRes}</strong> &nbsp;⇒&nbsp; posición ({r + 1}, {c + 1}) ≡{' '}
              <strong>{modRes}</strong> (mod 27)
            </p>
          </div>

          <StepReveal visible={step >= 1} dimmedWhenHidden className="col-span-4">
            <div className="rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0] p-5 text-center">
              <CheckCircle2 className="w-8 h-8 text-[#047857] mx-auto mb-2" />
              <p className="font-display text-lg font-bold text-[#065F46]">Identidad Validada</p>
              <p className="mt-1 text-xs text-[#047857]">
                Diagonal principal = 28 ≡ 1 · Resto = 27 o 54 ≡ 0.
              </p>
            </div>
          </StepReveal>
        </div>
      </div>
    </SlideLayout>
  );
};

/* ── SLIDE 27: RECUPERACIÓN EXACTA DEL PIN ("XBL" -> "RED") Y VALIDACIÓN ("NCQ" -> "SOL") ── */
const RECOVERY_EXAMPLES = {
  red: {
    cipherLabel: '«XBL»',
    plainLabel: '«RED»',
    cVec: [24, 1, 11],
    cLetters: ['X', 'B', 'L'],
    pVec: [18, 4, 3],
    pLetters: ['R', 'E', 'D'],
    rows: [
      { row: '[3, 10, 4]', expr: '3(24) + 10(1) + 4(11) = 72 + 10 + 44', total: 126, div: '4×27 + 18', rem: 18, ch: 'R' },
      { row: '[4, 10, 3]', expr: '4(24) + 10(1) + 3(11) = 96 + 10 + 33', total: 139, div: '5×27 + 4', rem: 4, ch: 'E' },
      { row: '[10, 4, 10]', expr: '10(24) + 4(1) + 10(11) = 240 + 4 + 110', total: 354, div: '13×27 + 3', rem: 3, ch: 'D' },
    ],
  },
  sol: {
    cipherLabel: '«NCQ»',
    plainLabel: '«SOL»',
    cVec: [13, 2, 17],
    cLetters: ['N', 'C', 'Q'],
    pVec: [19, 15, 11],
    pLetters: ['S', 'O', 'L'],
    rows: [
      { row: '[3, 10, 4]', expr: '3(13) + 10(2) + 4(17) = 39 + 20 + 68', total: 127, div: '4×27 + 19', rem: 19, ch: 'S' },
      { row: '[4, 10, 3]', expr: '4(13) + 10(2) + 3(17) = 52 + 20 + 51', total: 123, div: '4×27 + 15', rem: 15, ch: 'O' },
      { row: '[10, 4, 10]', expr: '10(13) + 4(2) + 10(17) = 130 + 8 + 170', total: 308, div: '11×27 + 11', rem: 11, ch: 'L' },
    ],
  },
};

export const Slide27PinRecovery: React.FC<SlideProps> = ({ step }) => {
  const [activeKey, setActiveKey] = useState<'red' | 'sol'>('red');
  const effectiveKey = step >= 2 ? 'sol' : activeKey;
  const ex = RECOVERY_EXAMPLES[effectiveKey];

  return (
    <SlideLayout
      title={`Recuperación Exacta: ${ex.cipherLabel} → ${ex.plainLabel}`}
      subtitle="Multiplicamos K⁻¹ por el vector cifrado y comprobamos reversibilidad sin pérdida en dos bloques independientes."
      slideNumber={27}
      sectionLabel="Desencriptación"
      rightBadge={
        <div data-interactive="true" className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setActiveKey('red')}
            className={`pressable tabular-math text-xs font-bold px-3 py-1 rounded-full border cursor-pointer ${
              effectiveKey === 'red'
                ? 'bg-[#047857] text-white border-[#047857]'
                : 'bg-white text-[#475569] border-[#DCE3EE]'
            }`}
          >
            Reto: XBL → RED
          </button>
          <button
            type="button"
            onClick={() => setActiveKey('sol')}
            className={`pressable tabular-math text-xs font-bold px-3 py-1 rounded-full border cursor-pointer ${
              effectiveKey === 'sol'
                ? 'bg-[#047857] text-white border-[#047857]'
                : 'bg-white text-[#475569] border-[#DCE3EE]'
            }`}
          >
            2.º Bloque: NCQ → SOL
          </button>
        </div>
      }
    >
      <div className="flex flex-col gap-5 h-full justify-center">
        <div className="surface-elevated rounded-2xl py-4 px-6 flex items-center justify-center gap-6">
          <MatrixGrid values={DEFAULT_INV_K} label="K⁻¹ (mod 27)" tone="violet" size="sm" />
          <span className="tabular-math text-2xl font-bold text-[#64748B]">·</span>
          <VectorColumn values={ex.cVec} letters={ex.cLetters} label={`C ${ex.cipherLabel}`} tone="amber" size="sm" />
          <span className="tabular-math text-xl font-bold text-[#047857]">≡ (mod 27)</span>
          <VectorColumn values={ex.pVec} letters={ex.pLetters} label={`P ${ex.plainLabel}`} tone="emerald" size="sm" />
        </div>

        <div className="surface-card rounded-2xl overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#EDF2F8] text-xs font-bold text-[#334155]">
                <th className="py-2.5 px-4">Fila K⁻¹</th>
                <th className="py-2.5 px-4">Producto Fila × C</th>
                <th className="py-2.5 px-4">Total</th>
                <th className="py-2.5 px-4">Cociente y Residuo</th>
                <th className="py-2.5 px-4">Letra Recuperada</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EDF2F8] tabular-math text-sm">
              {ex.rows.map((row) => (
                <tr key={row.ch} className="bg-white">
                  <td className="py-3 px-4 font-bold text-[#5B21B6]">{row.row}</td>
                  <td className="py-3 px-4 text-[#0F172A]">{row.expr}</td>
                  <td className="py-3 px-4 font-bold">{row.total}</td>
                  <td className="py-3 px-4 text-[#475569]">{row.div}</td>
                  <td className="py-3 px-4">
                    <span className="px-3 py-1 rounded-lg bg-[#D1FAE5] text-[#065F46] font-extrabold">
                      {row.rem} → {row.ch}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <FormulaBanner tone="emerald" className="text-base py-2.5">
          ✔ K⁻¹ · (K · P) ≡ P (mod 27) &nbsp;·&nbsp; Recuperación exacta verificada: {ex.cipherLabel} → {ex.plainLabel}
        </FormulaBanner>
      </div>
    </SlideLayout>
  );
};
