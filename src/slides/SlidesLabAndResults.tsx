import React, { useMemo, useState } from 'react';
import { AlertOctagon, CheckCircle2, RefreshCw, Terminal } from 'lucide-react';
import { SlideProps } from '../types/presentation';
import { SlideLayout } from '../components/SlidePrimitives';
import { MatrixGrid, StepReveal } from '../components/MathBlocks';
import {
  DEFAULT_KEY_K,
  Matrix3x3,
  PRESET_KEYS,
  procesarTextoHill,
} from '../lib/hillMath';

/* ── SLIDE 28: LABORATORIO DE CIFRADO HILL EN Z27 ── */
export const Slide28LiveLab: React.FC<SlideProps> = ({ goToSlide }) => {
  const [text, setText] = useState('RED');
  const [matrix, setMatrix] = useState<Matrix3x3>(DEFAULT_KEY_K);
  const [selectedBlockIdx, setSelectedBlockIdx] = useState(0);

  const result = useMemo(() => procesarTextoHill(text, matrix), [matrix, text]);
  const safeBlockIdx = Math.min(selectedBlockIdx, Math.max(0, result.blocks.length - 1));
  const activeBlock = result.blocks[safeBlockIdx];

  const updateCell = (r: number, c: number, raw: string) => {
    const num = Number.parseInt(raw, 10);
    const val = Number.isNaN(num) ? 0 : Math.max(-99, Math.min(99, num));
    setMatrix((prev) => {
      const next: Matrix3x3 = [
        [...prev[0]] as [number, number, number],
        [...prev[1]] as [number, number, number],
        [...prev[2]] as [number, number, number],
      ];
      next[r][c] = val;
      return next;
    });
  };

  return (
    <SlideLayout
      title="Laboratorio de Cifrado Hill en ℤ₂₇"
      subtitle="Prueba palabras o frases completas y edita la matriz clave K para comprobar la validación modular, el cifrado por bloques y su recuperación exacta."
      slideNumber={28}
      sectionLabel="Laboratorio"
      bottomControls={
        <div className="flex items-center gap-2 bg-white border border-[#DCE3EE] rounded-full px-4 py-1.5 shadow-xs flex-wrap justify-center">
          <span className="text-[12.5px] font-bold text-[#475569]">Ejemplos:</span>
          {['RED', 'CUSCO', 'SISTEMA', 'BANCO SEGURO', 'ALGEBRA LINEAL', 'SEGURIDAD WEB'].map(
            (preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => {
                  setText(preset);
                  setSelectedBlockIdx(0);
                }}
                className={`pressable tabular-math text-[12px] font-bold px-2.5 py-1 rounded-full border cursor-pointer ${
                  text.toUpperCase() === preset
                    ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                    : 'bg-[#F8FAFC] text-[#475569] border-[#DCE3EE] hover:border-[#93C5FD]'
                }`}
              >
                {preset}
              </button>
            ),
          )}
          <span className="w-[1px] h-4 bg-[#DCE3EE] mx-1" />
          <button
            type="button"
            onClick={() => goToSlide(31)}
            className="pressable inline-flex items-center gap-1.5 text-[12.5px] font-bold px-3.5 py-1 rounded-full bg-[#0F172A] text-white hover:bg-[#1E293B] cursor-pointer"
          >
            <Terminal className="w-3.5 h-3.5" /> Abrir Terminal
          </button>
        </div>
      }
    >
      <div
        data-interactive="true"
        className="grid grid-cols-12 gap-4 h-full min-h-0 items-stretch"
      >
        {/* Left column: Input text + Editable 3x3 key */}
        <div className="col-span-5 flex flex-col gap-3 justify-between min-h-0">
          <div className="surface-card rounded-2xl p-3.5">
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <label
                htmlFor="hill-live-input"
                className="block text-[13px] font-bold text-[#334155]"
              >
                Texto o frase (A–Z, Ñ; espacios omitidos)
              </label>
              <span className="tabular-math text-[11px] font-bold px-2 py-0.5 rounded-md bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE]">
                P→K·P→K⁻¹·C
              </span>
            </div>
            <input
              id="hill-live-input"
              type="text"
              value={text}
              maxLength={36}
              onChange={(e) => {
                setText(e.target.value);
                setSelectedBlockIdx(0);
              }}
              placeholder="Ej. RED, SISTEMA, BANCO SEGURO, ALGEBRA LINEAL"
              className="w-full rounded-xl bg-[#F6F8FB] border border-[#CBD5E1] px-3.5 py-2 tabular-math text-[18px] font-bold tracking-wider uppercase text-[#0F172A] focus:border-[#1D4ED8] focus:bg-white outline-none"
            />
            <p className="mt-1.5 text-[11px] text-[#64748B]">
              <strong className="text-[#047857]">P</strong>: vector claro ·{' '}
              <strong className="text-[#1D4ED8]">K</strong>: clave 3×3 ·{' '}
              <strong className="text-[#B45309]">C</strong>: cifrado ·{' '}
              <strong className="text-[#5B21B6]">K⁻¹</strong>: inversa mod 27
            </p>
          </div>

          <div className="surface-card rounded-2xl p-3.5 flex-1 flex flex-col justify-between min-h-0">
            <div className="flex items-center justify-between">
              <span className="text-[13.5px] font-bold text-[#1D4ED8]">Matriz Clave K (Editable)</span>
              <button
                type="button"
                onClick={() => setMatrix(DEFAULT_KEY_K)}
                className="pressable inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#64748B] hover:text-[#1D4ED8] cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Restablecer K
              </button>
            </div>

            <div className="inline-flex items-stretch mx-auto my-0.5 px-1 py-0.5">
              <span
                aria-hidden="true"
                className="w-2.5 shrink-0 border-y-2 border-l-2 rounded-l-[4px] border-[#1D4ED8] opacity-75"
              />
              <div className="grid grid-cols-3 gap-1.5 px-2 py-0.5 w-[184px]">
                {matrix.map((row, rIdx) =>
                  row.map((val, cIdx) => (
                    <input
                      key={`${rIdx}-${cIdx}`}
                      type="number"
                      value={val}
                      aria-label={`Celda K fila ${rIdx + 1} columna ${cIdx + 1}`}
                      onChange={(e) => updateCell(rIdx, cIdx, e.target.value)}
                      className="w-full h-10 rounded-lg border border-[#BFDBFE] bg-[#F8FAFF] text-center tabular-math text-[17px] font-bold text-[#0F172A] focus:border-[#1D4ED8] focus:bg-white outline-none"
                    />
                  )),
                )}
              </div>
              <span
                aria-hidden="true"
                className="w-2.5 shrink-0 border-y-2 border-r-2 rounded-r-[4px] border-[#1D4ED8] opacity-75"
              />
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              {PRESET_KEYS.map((pk) => (
                <button
                  key={pk.label}
                  type="button"
                  onClick={() => setMatrix(pk.matrix)}
                  className="pressable text-left rounded-lg px-2.5 py-1.5 border border-[#DCE3EE] bg-[#F8FAFC] hover:border-[#93C5FD] text-[12px] font-semibold text-[#334155] truncate cursor-pointer"
                >
                  {pk.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right column: Key audit + K⁻¹ + Block Table + Live Step-by-Step Guide for Explaining */}
        <div className="col-span-7 flex flex-col gap-3 justify-between min-h-0">
          {result.analysis.valid && result.analysis.invMatrix ? (
            <div className="surface-elevated rounded-2xl px-4 py-3 border-[#A7F3D0] bg-[#F4FDF9] flex items-center justify-between gap-3">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 text-[15.5px] font-bold text-[#047857]">
                  <CheckCircle2 className="w-4.5 h-4.5" />
                  Clave Válida e Invertible en ℤ₂₇
                </div>
                <div className="flex flex-wrap gap-1.5 tabular-math text-[12.5px] font-bold">
                  <span className="px-2.5 py-0.5 rounded-md bg-white border border-[#A7F3D0] text-[#0F172A]">
                    det(K) = {result.analysis.detRaw} ≡ {result.analysis.detMod}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-md bg-white border border-[#A7F3D0] text-[#047857]">
                    MCD({result.analysis.detMod}, 27) = 1
                  </span>
                  <span className="px-2.5 py-0.5 rounded-md bg-[#EDE9FE] text-[#5B21B6]">
                    det⁻¹ = {result.analysis.invDet}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-[#D1FAE5] text-[#065F46]">
                    <CheckCircle2 className="w-3.5 h-3.5" /> K·K⁻¹ = I₃
                  </span>
                </div>
              </div>
              <MatrixGrid
                values={result.analysis.invMatrix}
                label="K⁻¹ calculada"
                tone="violet"
                size="xs"
              />
            </div>
          ) : (
            <div className="rounded-2xl px-4 py-3 border border-[#FECDD3] bg-[#FFF4F6] flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2">
                  <AlertOctagon className="w-5 h-5 text-[#BE123C] shrink-0" />
                  <p className="font-display text-[15.5px] font-bold text-[#9F1239]">
                    {result.analysis.failureTitle}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 tabular-math text-[11.5px] font-bold">
                  <span className="px-2 py-0.5 rounded-md bg-white border border-[#FECDD3] text-[#BE123C]">
                    MCD({result.analysis.detMod}, 27) = {result.analysis.mcd} ≠ 1
                  </span>
                  <button
                    type="button"
                    onClick={() => setMatrix(DEFAULT_KEY_K)}
                    className="pressable px-2.5 py-0.5 rounded-md bg-[#BE123C] text-white hover:bg-[#9F1239] cursor-pointer"
                  >
                    Usar K válida
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[12px] leading-snug text-[#881337]">
                <div className="rounded-xl bg-white/85 border border-[#FECDD3] px-2.5 py-1.5">
                  <strong className="text-[#9F1239]">¿Por qué falla?</strong>{' '}
                  {result.analysis.failureReason}
                </div>
                <div className="rounded-xl bg-white/85 border border-[#FECDD3] px-2.5 py-1.5">
                  <strong className="text-[#9F1239]">Prueba en ℤ₂₇:</strong>{' '}
                  {result.analysis.failureProof}
                </div>
              </div>

              <p className="text-[11.8px] font-semibold text-[#9F1239]">
                <strong>Cómo resolverlo:</strong> {result.analysis.failureFix}
              </p>
            </div>
          )}

          {/* Output summary */}
          <div className="grid grid-cols-3 gap-2.5">
            <div className="surface-card rounded-xl px-3.5 py-2">
              <span className="text-[12px] font-bold text-[#64748B]">
                Preparado {result.padCount > 0 ? `(+${result.padCount} X)` : '(exacto)'}
              </span>
              <p className="tabular-math text-[18px] font-extrabold text-[#047857] tracking-wider truncate">
                {result.padded || '—'}
              </p>
            </div>
            <div className="surface-card rounded-xl px-3.5 py-2 border-[#FDE68A] bg-[#FFFDF5]">
              <span className="text-[12px] font-bold text-[#B45309]">Criptograma C</span>
              <p className="tabular-math text-[18px] font-extrabold text-[#B45309] tracking-wider truncate">
                {result.cipherText || '—'}
              </p>
            </div>
            <div
              className={`surface-card rounded-xl px-3.5 py-2 ${
                result.analysis.valid
                  ? 'border-[#DDD6FE] bg-[#FAF8FF]'
                  : 'border-[#FECDD3] bg-[#FFF4F6]'
              }`}
            >
              <span
                className={`text-[12px] font-bold ${
                  result.analysis.valid ? 'text-[#5B21B6]' : 'text-[#BE123C]'
                }`}
              >
                {result.analysis.valid ? 'Recuperado P' : 'Descifrado'}
              </span>
              <p
                className={`tabular-math text-[16.5px] font-extrabold tracking-tight truncate ${
                  result.analysis.valid ? 'text-[#5B21B6]' : 'text-[#BE123C]'
                }`}
              >
                {result.recoveredText ?? 'Sin inversa K⁻¹'}
              </p>
            </div>
          </div>

          {/* Clickable block list + live explanatory formula breakdown */}
          <div className="grid grid-cols-12 gap-3 flex-1 min-h-0">
            <div className="col-span-6 surface-card rounded-2xl overflow-hidden flex flex-col">
              <div className="bg-[#EDF2F8] px-3 py-1.5 text-[12px] font-bold text-[#334155] flex justify-between">
                <span>Bloques (3×1)</span>
                <span>P → C → P</span>
              </div>
              <div className="divide-y divide-[#EDF2F8] overflow-y-auto thin-scroll flex-1">
                {result.blocks.length === 0 ? (
                  <p className="p-3 text-center text-[13px] text-[#64748B]">
                    Escribe al menos una letra (A–Z, Ñ).
                  </p>
                ) : (
                  result.blocks.map((b, idx) => (
                    <button
                      key={b.blockIndex}
                      type="button"
                      onClick={() => setSelectedBlockIdx(idx)}
                      className={`w-full text-left px-3 py-2 tabular-math text-[13px] flex items-center justify-between cursor-pointer transition-colors ${
                        idx === safeBlockIdx ? 'bg-[#EFF6FF]' : 'bg-white hover:bg-[#F8FAFC]'
                      }`}
                    >
                      <span className="font-extrabold text-[#047857]">
                        #{idx + 1} {b.plainChars}
                      </span>
                      <span className="text-[#64748B] text-[12px]">[{b.plainVec.join(',')}]</span>
                      <span className="font-extrabold text-[#B45309]">{b.cipherChars}</span>
                      <span className="font-bold text-[#5B21B6]">{b.decryptedChars ?? '—'}</span>
                    </button>
                  ))
                )}
              </div>
            </div>

            {/* Live step-by-step arithmetic breakdown (Paso 1, Paso 2, Paso 3 + Recuadro final) */}
            <div className="col-span-6 rounded-2xl bg-[#F8FAFF] border border-[#BFDBFE] p-3 flex flex-col justify-between">
              {activeBlock ? (
                <>
                  <div>
                    <p className="text-[11.8px] font-bold text-[#1D4ED8] mb-1">
                      Paso 1 · Bloque #{safeBlockIdx + 1}: «{activeBlock.plainChars}» → P = [
                      {activeBlock.plainVec.join(', ')}]
                    </p>
                    <p className="text-[11px] font-bold text-[#B45309] mb-0.5">
                      Paso 2 · Cifrado C ≡ K · P (mod 27):
                    </p>
                    <div className="space-y-0.5 tabular-math text-[11.3px] text-[#0F172A]">
                      {[0, 1, 2].map((r) => (
                        <div key={r} className="flex items-center justify-between gap-1">
                          <span className="truncate">
                            c{r + 1}={matrix[r][0]}({activeBlock.plainVec[0]})+{matrix[r][1]}(
                            {activeBlock.plainVec[1]})+{matrix[r][2]}({activeBlock.plainVec[2]})=
                            <strong>{activeBlock.rawCipherVec[r]}</strong>
                          </span>
                          <span className="shrink-0 font-extrabold text-[#B45309]">
                            ≡{activeBlock.cipherVec[r]}({activeBlock.cipherChars[r]})
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                  {activeBlock.decryptedChars && activeBlock.rawDecryptedVec && result.analysis.invMatrix ? (
                    <div className="mt-1.5 pt-1.5 border-t border-[#DBEAFE]">
                      <p className="text-[11px] font-bold text-[#5B21B6] mb-0.5">
                        Paso 3 · Descifrado P ≡ K⁻¹ · C (mod 27):
                      </p>
                      <div className="tabular-math text-[11px] text-[#334155]">
                        K⁻¹·[{activeBlock.cipherVec.join(',')}] = [
                        {activeBlock.rawDecryptedVec.join(', ')}] ≡ [
                        {activeBlock.decryptedVec?.join(', ')}]
                      </div>
                      <div className="mt-1 inline-flex items-center gap-1 rounded-lg bg-[#ECFDF5] border border-[#047857] px-2 py-0.5 tabular-math text-[11.5px] font-extrabold text-[#065F46]">
                        ✓ Verificado: «{activeBlock.plainChars}» → «{activeBlock.cipherChars}» → «
                        {activeBlock.decryptedChars}»
                      </div>
                    </div>
                  ) : (
                    <p className="mt-1.5 pt-1.5 border-t border-[#FECDD3] text-[11.5px] font-semibold text-[#BE123C] leading-snug">
                      K·P sí cifra («{activeBlock.plainChars}» → «{activeBlock.cipherChars}»), pero al no existir ({result.analysis.detMod})⁻¹ mod 27 hay colisiones y no se puede recuperar «{activeBlock.plainChars}».
                    </p>
                  )}
                </>
              ) : (
                <p className="text-[13px] text-[#64748B]">
                  Escribe texto o una frase para ver las operaciones paso a paso.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
};

/* ── SLIDE 29: INTERPRETACIÓN DE RESULTADOS · BIYECTIVIDAD Y DIFUSIÓN ── */
const DIFFUSION_CASES = [
  { label: 'PIN Base', prefix: 'RE', changed: 'D', suffix: '', pVec: '(18, 4, 3)', cipher: 'XBL', diff: 'Referencia' },
  { label: 'Cambio 3.ª letra', prefix: 'RE', changed: 'E', suffix: '', pVec: '(18, 4, 4)', cipher: 'YDM', diff: '3/3 letras cambian (100%)' },
  { label: 'Cambio 1.ª letra', prefix: '', changed: 'S', suffix: 'ED', pVec: '(19, 4, 3)', cipher: 'ZCÑ', diff: '3/3 letras cambian (100%)' },
  { label: 'Letras repetidas', prefix: '', changed: 'RRR', suffix: '', pVec: '(18, 18, 18)', cipher: 'ARA', diff: 'Rompe patrón 1 a 1' },
  { label: 'Frase / palabra (3 blq)', prefix: 'SISTEM', changed: 'A→O', suffix: '', pVec: '3 bloques', cipher: '…ORR → …RGJ', diff: 'Cambia todo el bloque 3' },
];

export const Slide29ResultsDiffusion: React.FC<SlideProps> = ({ step }) => (
  <SlideLayout
    title="Interpretación de Resultados: Biyectividad y Difusión Poligráfica"
    subtitle="Qué garantizan los resultados obtenidos sobre el espacio ℤ₂₇³ y cuáles son los límites estructurales del modelo lineal."
    slideNumber={29}
    sectionLabel="Resultados"
  >
    <div className="grid grid-cols-12 gap-5 h-full items-center">
      <div className="col-span-5 flex flex-col gap-3.5">
        <div className="surface-elevated rounded-2xl p-5 border-[#BFDBFE] bg-[#F8FAFF]">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[12.5px] font-bold text-[#1D4ED8]">
              Concepto 1 · Biyectividad en ℤ₂₇³
            </span>
            <span className="tabular-math text-[11.5px] font-bold px-2 py-0.5 rounded-full bg-[#DBEAFE] text-[#1E40AF]">
              1 entrada ↔ 1 salida
            </span>
          </div>
          <p className="mt-1 tabular-math text-[42px] leading-none font-extrabold text-[#0F172A]">
            19 683
          </p>
          <p className="mt-2 text-[14.5px] text-[#334155] leading-snug">
            Bloques posibles de 3 letras (<span className="tabular-math font-bold">27³</span>). Al
            ser <span className="tabular-math font-bold">det(K) = 8</span> coprimo con 27:
          </p>
          <ul className="mt-2 space-y-1 text-[13.5px] font-semibold text-[#065F46]">
            <li>• <strong>Inyectiva:</strong> dos PIN distintos nunca colisionan en el mismo cifrado.</li>
            <li>• <strong>Reversible:</strong> K · K⁻¹ ≡ I₃ garantiza recuperación única sin pérdida.</li>
          </ul>
        </div>

        <StepReveal visible={step >= 2} dimmedWhenHidden>
          <div className="rounded-2xl bg-[#FFF1F2] border border-[#FECDD3] p-4.5">
            <p className="text-[13.5px] font-bold text-[#BE123C]">
              Limitaciones del Modelo Lineal (Análisis Crítico)
            </p>
            <ul className="mt-1.5 space-y-1.5 text-[13.8px] text-[#9F1239] leading-snug">
              <li>
                • <strong>Vector nulo fijo:</strong> <span className="tabular-math font-bold">«AAA» = (0,0,0)ᵀ</span> siempre cifra como <span className="tabular-math font-bold">«AAA»</span> porque <span className="tabular-math">K·0 = 0</span>.
              </li>
              <li>
                • <strong>Determinismo por bloque:</strong> bloques iguales producen siempre la misma salida (sin vector inicial IV).
              </li>
              <li>
                • <strong>Fuerza bruta:</strong> 19 683 PINs de 3 letras se prueban en milisegundos.
              </li>
            </ul>
          </div>
        </StepReveal>
      </div>

      <div className="col-span-7 flex flex-col gap-3.5">
        {/* Concept banner for Shannon Diffusion */}
        <div className="rounded-2xl bg-[#FFFBEB] border border-[#FDE68A] px-4.5 py-2.5 flex items-center justify-between gap-3">
          <p className="text-[14px] text-[#78350F] leading-snug">
            <strong className="text-[#B45309]">Concepto 2 · Difusión Poligráfica (Shannon):</strong>{' '}
            alterar <strong>una sola letra</strong> del bloque original redistribuye y modifica las{' '}
            <strong>tres letras</strong> del bloque cifrado.
          </p>
        </div>

        <div className="surface-card rounded-2xl overflow-hidden">
          <div className="px-4 py-2.5 bg-[#EDF2F8] flex items-center justify-between">
            <span className="text-[13.5px] font-bold text-[#0F172A]">
              Tabla 10 · Pruebas de Difusión con Clave Oficial K
            </span>
            <span className="tabular-math text-[12.5px] font-bold text-[#1D4ED8]">det(K) = 8</span>
          </div>
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#DCE3EE] text-[12.5px] font-bold text-[#64748B]">
                <th className="py-2 px-3.5">Caso de Prueba</th>
                <th className="py-2 px-3">Entrada</th>
                <th className="py-2 px-3">Vector P</th>
                <th className="py-2 px-3">Cifrado</th>
                <th className="py-2 px-3.5">Efecto</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EDF2F8] text-[14.5px]">
              {DIFFUSION_CASES.map((row, idx) => (
                <tr
                  key={row.label}
                  className={`transition-opacity duration-200 ${
                    step >= 1 || idx === 0 ? 'opacity-100 bg-white' : 'opacity-25 bg-[#F8FAFC]'
                  }`}
                >
                  <td className="py-2.5 px-3.5 font-medium text-[#334155]">{row.label}</td>
                  <td className="py-2.5 px-3 tabular-math font-extrabold text-[#047857]">
                    {row.prefix}
                    <span className={idx === 0 ? '' : 'px-1 rounded bg-[#FFE4E6] text-[#BE123C]'}>
                      {row.changed}
                    </span>
                    {row.suffix}
                  </td>
                  <td className="py-2.5 px-3 tabular-math text-[13px] text-[#64748B]">{row.pVec}</td>
                  <td className="py-2.5 px-3">
                    <span className="tabular-math font-extrabold px-2 py-0.5 rounded-lg bg-[#FEF3C7] text-[#92400E]">
                      {row.cipher}
                    </span>
                  </td>
                  <td className="py-2.5 px-3.5 text-[13px] font-bold text-[#1D4ED8]">{row.diff}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <StepReveal visible={step >= 1} dimmedWhenHidden>
          <div className="rounded-2xl bg-[#EFF6FF] border border-[#BFDBFE] px-4.5 py-3 text-[14.5px] text-[#1E3A8A]">
            <strong>Conclusión de difusión:</strong> cambiar 1 letra (<span className="tabular-math font-bold">RED → REE</span>)
            altera el 100% del bloque (<span className="tabular-math font-bold">XBL → YDM</span>), superando
            el análisis de frecuencias monoalfabético del Cifrado César.
          </div>
        </StepReveal>
      </div>
    </div>
  </SlideLayout>
);
