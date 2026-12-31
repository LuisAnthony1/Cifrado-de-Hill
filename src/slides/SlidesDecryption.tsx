import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeftRight, CheckCircle2, Play } from 'lucide-react';
import { SlideProps } from '../types/presentation';
import { SlideLayout } from '../components/SlidePrimitives';
import { MatrixGrid, StepReveal, VectorColumn } from '../components/MathBlocks';
import { AnimatedTransposeMatrix, FlyingDotProductBar } from '../components/MathMotion';
import { calcularCofactores, DEFAULT_INV_K, DEFAULT_KEY_K } from '../lib/hillMath';
import { DECRYPT_EXAMPLES, formatRowArithmetic } from '../data/phraseExamples';
import { useAutoCycle } from '../hooks/useAutoCycle';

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
    title="Fase de Desencriptación: Flujo en 7 Pasos y Laplace"
    subtitle="Construcción auditada de K⁻¹ ≡ (det K)⁻¹ · Adj(K) (mod 27) y doble comprobación del determinante."
    slideNumber={23}
    sectionLabel="Desencriptación"
  >
    <div className="flex flex-col gap-5 h-full justify-center">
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
            <span className="tabular-math text-[12px] font-bold text-[#64748B]">PASO {fs.n}</span>
            <p className="mt-1 font-display text-[15.5px] font-bold text-[#0F172A]">{fs.label}</p>
            <p className="mt-1.5 tabular-math text-[12.5px] font-bold text-[#1D4ED8]">{fs.val}</p>
          </motion.div>
        ))}
      </div>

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

          <div className="col-span-8 space-y-3.5">
            <h2 className="font-display text-[22px] font-bold text-[#0F172A]">
              Comprobación del Determinante por Cofactores de Laplace
            </h2>
            <div className="rounded-xl bg-[#F6F8FB] border border-[#DCE3EE] p-4 tabular-math text-[17px] space-y-2">
              <p>
                det(K) = <strong className="text-[#1D4ED8]">+2</strong>·(1·1 − 2·2){' '}
                <strong className="text-[#BE123C]">− 3</strong>·(1·1 − 2·3){' '}
                <strong className="text-[#1D4ED8]">+ 1</strong>·(1·2 − 1·3)
              </p>
              <p>
                det(K) = 2(−3) − 3(−5) + 1(−1) = −6 + 15 − 1 ={' '}
                <strong className="text-[22px] text-[#047857]">8</strong>
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] px-4 py-1.5 text-[15px] font-bold text-[#047857]">
                <CheckCircle2 className="w-4 h-4" /> Coincidencia total: Sarrus = Laplace = 8
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] px-4 py-1.5 text-[15px] font-bold text-[#1D4ED8] tabular-math">
                MCD(8, 27) = 1 → Invertible en ℤ₂₇
              </span>
            </div>
          </div>
        </div>
      </StepReveal>
    </div>
  </SlideLayout>
);

/* ── SLIDE 24: COFACTORES + TRANSPOSICIÓN ANIMADA EN BUCLE AUTOMÁTICO (CONTROLES ABAJO) ── */
const COFACTOR_TOUR = [0, 1, 2, 4, 5, 8];

export const Slide24CofactorsAdjugate: React.FC<SlideProps> = () => {
  const { details, cofMatrix } = calcularCofactores(DEFAULT_KEY_K);
  const [manualCofIdx, setManualCofIdx] = useState<number | null>(null);
  const { index: cofTourPos } = useAutoCycle(
    COFACTOR_TOUR.length,
    2400,
    0,
    manualCofIdx !== null,
  );
  const {
    index: transposePhase,
    isAuto: isTransposeAuto,
    selectManual: setTransposeManual,
    resumeAuto: resumeTransposeAuto,
  } = useAutoCycle(2, 2600, 1);

  const selectedIdx = manualCofIdx ?? COFACTOR_TOUR[cofTourPos];
  const current = details[selectedIdx];
  const transposed = transposePhase === 1;

  return (
    <SlideLayout
      title="Cálculo de los Nueve Cofactores y Transposición a Adj(K)"
      subtitle="Determinación de los nueve cofactores Cᵢⱼ = (−1)ⁱ⁺ʲ · Mᵢⱼ en ℤ₂₇ y obtención de la adjunta Adj(K) = [Cof(K)]ᵀ."
      slideNumber={24}
      sectionLabel="Desencriptación"
      bottomControls={
        <div className="flex items-center gap-2 bg-white border border-[#DCE3EE] rounded-full px-4 py-1.5 shadow-xs">
          <button
            type="button"
            onClick={() => setTransposeManual(0)}
            className={`pressable text-[13.5px] font-bold px-4 py-1.5 rounded-full border cursor-pointer ${
              !transposed
                ? 'bg-[#B45309] text-white border-[#B45309]'
                : 'bg-[#F8FAFC] text-[#475569] border-[#DCE3EE]'
            }`}
          >
            Ver Matriz Cof(K)
          </button>
          <button
            type="button"
            onClick={() => setTransposeManual(transposed ? 0 : 1)}
            className={`pressable inline-flex items-center gap-1.5 text-[13.5px] font-bold px-4 py-1.5 rounded-full border cursor-pointer ${
              transposed
                ? 'bg-[#5B21B6] text-white border-[#5B21B6]'
                : 'bg-[#F5F3FF] text-[#5B21B6] border-[#DDD6FE] hover:bg-[#5B21B6] hover:text-white'
            }`}
          >
            <ArrowLeftRight className="w-4 h-4" />
            {transposed ? 'Adj(K) Transpuesta' : 'Transponer → Adj(K)'}
          </button>
          {(!isTransposeAuto || manualCofIdx !== null) && (
            <button
              type="button"
              onClick={() => {
                setManualCofIdx(null);
                resumeTransposeAuto();
              }}
              className="pressable inline-flex items-center gap-1 text-[12.5px] font-bold px-3 py-1 rounded-full bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE] cursor-pointer"
            >
              <Play className="w-3 h-3 fill-current" /> Auto
            </button>
          )}
        </div>
      }
    >
      <div className="grid grid-cols-12 gap-5 h-full items-center">
        {/* Left: Interactive K + animated extracted 2x2 minor */}
        <div className="col-span-6 flex flex-col gap-3.5">
          <div className="matrix-eq-row surface-elevated rounded-2xl p-4 flex items-center justify-around">
            <MatrixGrid
              values={DEFAULT_KEY_K}
              label="Matriz K (3×3)"
              tone="cobalt"
              crossedRow={current.row}
              crossedCol={current.col}
              highlightCells={[[current.row, current.col]]}
              onCellClick={(r, c) => setManualCofIdx(r * 3 + c)}
              size="sm"
            />

            <motion.div
              key={`minor-${selectedIdx}`}
              initial={{ opacity: 0, transform: 'translateX(-24px) scale(0.9)' }}
              animate={{ opacity: 1, transform: 'translateX(0px) scale(1)' }}
              transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
              className="flex flex-col items-center"
            >
              <span className="text-[13px] font-bold text-[#5B21B6] mb-1">
                Menor M{current.row + 1}
                {current.col + 1}
              </span>
              <MatrixGrid values={current.minor} tone="violet" size="sm" />
            </motion.div>
          </div>

          <div className="rounded-2xl bg-[#F5F3FF] border border-[#DDD6FE] p-4 tabular-math text-[15px] space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#5B21B6]">
                Cofactor C{current.row + 1}
                {current.col + 1} = ({current.sign > 0 ? '+' : '−'}) · M{current.row + 1}
                {current.col + 1}
              </span>
              <span className="text-xs px-2.5 py-0.5 rounded bg-white text-[#4C1D95] border border-[#DDD6FE]">
                Signo (−1)^{current.row + current.col + 2}
              </span>
            </div>
            <p className="text-[#0F172A]">
              = ({current.sign > 0 ? '+' : '−'})({current.minor[0][0]}·{current.minor[1][1]} −{' '}
              {current.minor[0][1]}·{current.minor[1][0]}) ={' '}
              <strong>{current.rawValue}</strong> ≡{' '}
              <strong className="text-[#047857] text-[17px]">{current.modValue} (mod 27)</strong>
            </p>
          </div>

          {/* 9 clickable cofactors */}
          <div data-interactive="true" className="grid grid-cols-3 gap-1.5">
            {details.map((d, idx) => {
              const active = idx === selectedIdx;
              return (
                <button
                  key={`${d.row}-${d.col}`}
                  type="button"
                  onClick={() => setManualCofIdx(idx)}
                  className={`pressable text-left rounded-xl px-3 py-1.5 border tabular-math text-[13px] transition-all cursor-pointer ${
                    active
                      ? 'bg-[#5B21B6] border-[#5B21B6] text-white shadow-sm'
                      : 'bg-white border-[#DCE3EE] text-[#334155] hover:border-[#A78BFA]'
                  }`}
                >
                  <strong>
                    C{d.row + 1}
                    {d.col + 1}
                  </strong>{' '}
                  = {d.rawValue} ≡ <strong>{d.modValue}</strong>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Physically transposing layout matrix Cof(K) <-> Adj(K) */}
        <div className="col-span-6 surface-elevated rounded-2xl p-6 flex flex-col items-center justify-center h-full">
          <AnimatedTransposeMatrix cofMatrix={cofMatrix} transposed={transposed} />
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
        <div className="col-span-6 flex flex-col gap-4">
          <div className="surface-card rounded-2xl p-5">
            <p className="text-[14px] font-bold text-[#1D4ED8] mb-2">
              1. Divisiones Sucesivas · MCD(27, 8)
            </p>
            <div className="space-y-1.5 tabular-math text-[17px] text-[#0F172A]">
              <p>27 = 3 · 8 + <strong className="text-[#B45309]">3</strong></p>
              <p>&nbsp;8 = 2 · 3 + <strong className="text-[#B45309]">2</strong></p>
              <p>&nbsp;3 = 1 · 2 + <strong className="text-[#047857]">1</strong></p>
            </div>
          </div>

          <StepReveal visible={step >= 1} dimmedWhenHidden>
            <div className="surface-elevated rounded-2xl p-5 border-[#DDD6FE] bg-[#FAF8FF]">
              <p className="text-[14px] font-bold text-[#5B21B6] mb-2">2. Sustitución Regresiva</p>
              <div className="space-y-1.5 tabular-math text-[16px] text-[#0F172A]">
                <p>1 = 3 − 2 = 3 − (8 − 2·3) = 3·3 − 8</p>
                <p>1 = 3(27 − 3·8) − 8 = 3·27 − <strong>10</strong>·8</p>
                <p className="pt-2 text-[19px] font-extrabold text-[#5B21B6]">
                  −10 ≡ 27 − 10 = 17 (mod 27)
                </p>
              </div>
              <p className="mt-3 text-[14px] tabular-math font-bold text-[#047857] bg-[#ECFDF5] border border-[#A7F3D0] rounded-lg px-3.5 py-2 inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                Verificación: 8 · 17 = 136 = 5(27) + 1 ≡ 1 (mod 27)
              </p>
            </div>
          </StepReveal>
        </div>

        <div className="col-span-6 flex flex-col gap-4">
          <StepReveal visible={step >= 2} dimmedWhenHidden>
            <div className="surface-card rounded-2xl p-5">
              <p className="text-[14px] font-bold text-[#B45309] mb-2.5">
                3. Multiplicación Escalar · Solo 3 valores distintos en Adj(K): {'{24, 26, 5}'}
              </p>
              <div className="space-y-2 tabular-math text-[15.5px]">
                {[
                  { lhs: '17 × 24 = 408 = 15(27) + 3', rhs: '24 → 3' },
                  { lhs: '17 × 26 = 442 = 16(27) + 10', rhs: '26 → 10' },
                  { lhs: '17 × 5 = 85 = 3(27) + 4', rhs: '5 → 4' },
                ].map((eq, i) => (
                  <motion.div
                    key={eq.rhs}
                    initial={false}
                    animate={{
                      opacity: step >= 2 ? 1 : 0.25,
                      transform: step >= 2 ? 'translateX(0px)' : 'translateX(-16px)',
                    }}
                    transition={{ duration: 0.28, delay: i * 0.1 }}
                    className="flex justify-between items-center rounded-xl bg-[#FFFBEB] border border-[#FDE68A] px-4 py-2.5"
                  >
                    <span>{eq.lhs}</span>
                    <strong className="text-[#5B21B6] text-[17px]">{eq.rhs}</strong>
                  </motion.div>
                ))}
              </div>
            </div>
          </StepReveal>

          <StepReveal visible={step >= 3} dimmedWhenHidden>
            <div className="matrix-eq-row surface-elevated rounded-2xl p-4 border-[#DDD6FE] flex items-center justify-around">
              <span className="tabular-math text-xl font-extrabold text-[#5B21B6]">17 ·</span>
              <MatrixGrid values={adjMatrix} label="Adj(K)" tone="amber" size="sm" />
              <span className="tabular-math text-xl font-extrabold text-[#64748B]">≡</span>
              <MatrixGrid values={DEFAULT_INV_K} label="K⁻¹ (mod 27)" tone="violet" size="sm" />
            </div>
          </StepReveal>
        </div>
      </div>
    </SlideLayout>
  );
};

/* ── SLIDE 26: VERIFICACIÓN ALGEBRAICA K · K⁻¹ ≡ I₃ CON NÚMEROS EN MOVIMIENTO Y CONTROLES ABAJO ── */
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

const IDENTITY_POSITIONS = [
  [0, 0, 'F1×C1 (28≡1)'],
  [0, 1, 'F1×C2 (54≡0)'],
  [1, 1, 'F2×C2 (28≡1)'],
  [2, 2, 'F3×C3 (28≡1)'],
] as const;

export const Slide26IdentityCheck: React.FC<SlideProps> = () => {
  const [manualCell, setManualCell] = useState<[number, number] | null>(null);
  const { index: autoIdx } = useAutoCycle(
    IDENTITY_POSITIONS.length,
    2200,
    0,
    manualCell !== null,
  );
  const [r, c] = manualCell ?? [IDENTITY_POSITIONS[autoIdx][0], IDENTITY_POSITIONS[autoIdx][1]];
  const kRow = DEFAULT_KEY_K[r];
  const invCol = [DEFAULT_INV_K[0][c], DEFAULT_INV_K[1][c], DEFAULT_INV_K[2][c]];

  return (
    <SlideLayout
      title="Verificación Algebraica: K · K⁻¹ ≡ I₃ (mod 27)"
      subtitle="Comprobación posición por posición de que el producto de K y su inversa modular K⁻¹ genera la identidad I₃ en ℤ₂₇."
      slideNumber={26}
      sectionLabel="Desencriptación"
      bottomControls={
        <div className="flex items-center gap-2 bg-white border border-[#DCE3EE] rounded-full px-4 py-1.5 shadow-xs">
          <span className="text-[13px] font-bold text-[#475569]">Probar posición:</span>
          {IDENTITY_POSITIONS.map(([nr, nc, lbl]) => (
            <button
              key={lbl}
              type="button"
              onClick={() => setManualCell([nr, nc])}
              className={`pressable tabular-math text-[13px] font-bold px-3.5 py-1 rounded-full border cursor-pointer ${
                r === nr && c === nc
                  ? 'bg-[#047857] text-white border-[#047857]'
                  : 'bg-[#F8FAFC] text-[#334155] border-[#DCE3EE]'
              }`}
            >
              {lbl}
            </button>
          ))}
          {manualCell !== null && (
            <button
              type="button"
              onClick={() => setManualCell(null)}
              className="pressable inline-flex items-center gap-1 text-[12.5px] font-bold px-3 py-1 rounded-full bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE] cursor-pointer"
            >
              <Play className="w-3 h-3 fill-current" /> Auto
            </button>
          )}
        </div>
      }
    >
      <div className="flex flex-col gap-4 h-full justify-center">
        <div className="matrix-eq-row surface-card rounded-2xl p-4 flex items-center justify-center gap-3.5">
          <MatrixGrid values={DEFAULT_KEY_K} label="K" tone="cobalt" highlightRow={r} size="sm" />
          <span className="tabular-math text-xl font-bold text-[#64748B]">·</span>
          <MatrixGrid values={DEFAULT_INV_K} label="K⁻¹" tone="violet" highlightCol={c} size="sm" />
          <span className="tabular-math text-xl font-bold text-[#64748B]">=</span>
          <MatrixGrid
            values={RAW_PROD}
            label="Producto Entero"
            tone="amber"
            highlightCells={[[r, c]]}
            onCellClick={(nr, nc) => setManualCell([nr, nc])}
            size="sm"
          />
          <span className="tabular-math text-xl font-bold text-[#047857]">≡</span>
          <MatrixGrid
            values={IDENTITY}
            label="I₃ (mod 27)"
            tone="emerald"
            highlightCells={[[r, c]]}
            onCellClick={(nr, nc) => setManualCell([nr, nc])}
            size="sm"
          />
        </div>

        {/* Live flying row x column dot product */}
        <FlyingDotProductBar
          animKey={`id-${r}-${c}`}
          rowLabel={`F${r + 1}(K) × C${c + 1}(K⁻¹)`}
          rowValues={kRow}
          colValues={invCol}
          rowTone="cobalt"
          colTone="violet"
          resultTone="emerald"
        />

        <div className="rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0] px-5 py-3 flex items-center justify-between text-[15px] font-semibold text-[#065F46]">
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-[#047857]" />
            Diagonal principal = 28 ≡ 1 (mod 27) · Resto de entradas = 27 o 54 ≡ 0 (mod 27)
          </span>
          <span className="tabular-math font-extrabold text-[#047857]">K · K⁻¹ ≡ I₃</span>
        </div>
      </div>
    </SlideLayout>
  );
};

/* ── SLIDE 27: RECUPERACIÓN EXACTA PASO A PASO (RED, SOL, SISTEMA, BANCO SEGURO, ALGEBRA LINEAL) ── */
export const Slide27PinRecovery: React.FC<SlideProps> = ({ step, setStep }) => {
  const [customExIdx, setCustomExIdx] = useState<number | null>(null);
  const exampleIdx = customExIdx !== null ? customExIdx : step >= 1 ? 1 : 0;
  const example = DECRYPT_EXAMPLES[exampleIdx];
  const isMultiBlock = example.blocks.length > 1;

  const {
    index: rawBlockIdx,
    isAuto: isBlockAuto,
    selectManual: selectBlockManual,
    resumeAuto: resumeBlockAuto,
  } = useAutoCycle(example.blocks.length, 2600, 0, !isMultiBlock);
  const activeBlockIdx = isMultiBlock ? rawBlockIdx % example.blocks.length : 0;
  const block = example.blocks[activeBlockIdx];

  const { index: rowIdx, isAuto: isRowAuto, selectManual: selectRowManual, resumeAuto: resumeRowAuto } =
    useAutoCycle(3, 2100, 0);

  const rows = ([0, 1, 2] as const).map((i) => {
    const calc = formatRowArithmetic(DEFAULT_INV_K[i], block.cipherVec);
    return {
      row: `[${DEFAULT_INV_K[i].join(', ')}]`,
      expr: calc.expr,
      total: calc.total,
      div: calc.divText,
      rem: calc.remainder,
      ch: block.decryptedChars?.[i] ?? block.plainChars[i],
    };
  });

  const handleSelectExample = (idx: number) => {
    if (idx === 0) {
      setCustomExIdx(null);
      setStep(0);
    } else if (idx === 1) {
      setCustomExIdx(null);
      setStep(1);
    } else {
      setCustomExIdx(idx);
    }
    resumeBlockAuto();
    resumeRowAuto();
  };

  return (
    <SlideLayout
      title={`Recuperación Exacta: «${example.cipherText}» → «${example.originalInput}»`}
      subtitle={example.questionDecrypt}
      slideNumber={27}
      sectionLabel="Desencriptación Matemática"
      bottomControls={
        <div className="flex items-center gap-1.5 bg-white border border-[#DCE3EE] rounded-full px-3.5 py-1.5 shadow-xs flex-wrap justify-center">
          {DECRYPT_EXAMPLES.map((ex, idx) => (
            <button
              key={ex.id}
              type="button"
              onClick={() => handleSelectExample(idx)}
              className={`pressable text-[12px] font-bold px-2.5 py-1 rounded-full border cursor-pointer ${
                exampleIdx === idx
                  ? 'bg-[#047857] text-white border-[#047857]'
                  : 'bg-[#F8FAFC] text-[#475569] border-[#DCE3EE]'
              }`}
            >
              {ex.shortLabel}
            </button>
          ))}
          <span className="w-[1px] h-4 bg-[#DCE3EE] mx-0.5" />
          {[0, 1, 2].map((i) => (
            <button
              key={i}
              type="button"
              onClick={() => selectRowManual(i)}
              className={`pressable tabular-math text-[12px] font-bold px-2.5 py-1 rounded-full border cursor-pointer ${
                rowIdx === i
                  ? 'bg-[#5B21B6] text-white border-[#5B21B6]'
                  : 'bg-[#F8FAFC] text-[#475569] border-[#DCE3EE]'
              }`}
            >
              F{i + 1}→{rows[i].ch}
            </button>
          ))}
          {(!isRowAuto || (isMultiBlock && !isBlockAuto)) && (
            <button
              type="button"
              onClick={() => {
                resumeRowAuto();
                resumeBlockAuto();
              }}
              className="pressable inline-flex items-center gap-1 text-[11.5px] font-bold px-2.5 py-1 rounded-full bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE] cursor-pointer"
            >
              <Play className="w-2.5 h-2.5 fill-current" /> Auto
            </button>
          )}
        </div>
      }
    >
      <div className="flex flex-col gap-2.5 h-full justify-center">
        {/* Paso 1: Bloques del criptograma + Recuadro final verificado (para palabras/frases largas) */}
        {isMultiBlock && (
          <div className="surface-card rounded-2xl px-4 py-2 flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-1.5 flex-wrap text-[12.5px]">
              <span className="font-bold text-[#5B21B6]">Paso 1 · Bloques C:</span>
              {example.blocks.map((b, bIdx) => (
                <button
                  key={b.blockIndex}
                  type="button"
                  data-interactive="true"
                  onClick={() => selectBlockManual(bIdx)}
                  className={`pressable tabular-math text-[12px] font-bold px-2 py-0.5 rounded-lg border cursor-pointer ${
                    activeBlockIdx === bIdx
                      ? 'bg-[#ECFDF5] border-[#047857] text-[#065F46]'
                      : 'bg-[#F8FAFC] border-[#DCE3EE] text-[#475569]'
                  }`}
                >
                  B{bIdx + 1}: {b.cipherChars} → {b.plainChars}
                </button>
              ))}
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-xl bg-[#ECFDF5] border-2 border-[#047857] px-3 py-1 tabular-math text-[12px] font-extrabold text-[#065F46]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#047857] shrink-0" />
              <span>
                Recuperado: {example.recoveredText}
                {example.padCount > 0 ? ` → «${example.originalInput}»` : ''}
              </span>
            </div>
          </div>
        )}

        {/* Paso 2: Producto matricial K⁻¹ · C ≡ P */}
        <div className="matrix-eq-row surface-card rounded-2xl py-2.5 px-5 flex items-center justify-center gap-5">
          <MatrixGrid
            values={DEFAULT_INV_K}
            label="K⁻¹ (mod 27)"
            tone="violet"
            size="xs"
            highlightRow={rowIdx}
          />
          <span className="tabular-math text-xl font-bold text-[#64748B]">·</span>
          <VectorColumn
            values={[...block.cipherVec]}
            letters={[...block.cipherChars]}
            label={`C${isMultiBlock ? ` · B${activeBlockIdx + 1}` : ''} «${block.cipherChars}»`}
            tone="amber"
            size="xs"
          />
          <span className="tabular-math text-base font-bold text-[#047857]">≡ (mod 27)</span>
          <VectorColumn
            values={[...block.plainVec]}
            letters={[...block.plainChars]}
            label={`P «${block.plainChars}»`}
            tone="emerald"
            size="xs"
            highlightIndex={rowIdx}
          />
        </div>

        {/* Paso 3: Movimiento fila × vector */}
        <FlyingDotProductBar
          animKey={`dec-${example.id}-${activeBlockIdx}-${rowIdx}`}
          rowLabel={`Fila ${rowIdx + 1}(K⁻¹) × ${block.cipherChars}`}
          rowValues={DEFAULT_INV_K[rowIdx]}
          colValues={[...block.cipherVec]}
          colLetters={[...block.cipherChars]}
          resultLetter={rows[rowIdx].ch}
          rowTone="violet"
          colTone="amber"
          resultTone="emerald"
        />

        {/* Tabla completa sin saltarse cálculos */}
        <div className="surface-card rounded-2xl overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#EDF2F8] text-[12.5px] font-bold text-[#334155]">
                <th className="py-1.5 px-3.5">Fila K⁻¹</th>
                <th className="py-1.5 px-3.5">Producto (Fila × C)</th>
                <th className="py-1.5 px-3.5">Suma</th>
                <th className="py-1.5 px-3.5">÷ 27</th>
                <th className="py-1.5 px-3.5">Letra</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EDF2F8] tabular-math text-[14px]">
              {rows.map((row, i) => (
                <tr
                  key={`${example.id}-${activeBlockIdx}-${i}`}
                  data-interactive="true"
                  onClick={() => selectRowManual(i)}
                  className={`cursor-pointer ${
                    rowIdx === i ? 'bg-[#ECFDF5]' : 'bg-white hover:bg-[#F8FAFC]'
                  }`}
                >
                  <td className="py-2 px-3.5 font-bold text-[#5B21B6]">{row.row}</td>
                  <td className="py-2 px-3.5 text-[#0F172A]">{row.expr}</td>
                  <td className="py-2 px-3.5 font-bold">{row.total}</td>
                  <td className="py-2 px-3.5 text-[#475569]">{row.div}</td>
                  <td className="py-2 px-3.5">
                    <span className="px-2.5 py-0.5 rounded-lg bg-[#D1FAE5] text-[#065F46] font-extrabold">
                      {row.rem} → {row.ch}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </SlideLayout>
  );
};
