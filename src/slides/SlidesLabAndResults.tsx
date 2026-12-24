import React, { useMemo, useState } from 'react';
import { AlertOctagon, CheckCircle2, RefreshCw, Sparkles } from 'lucide-react';
import { SlideProps } from '../types/presentation';
import { SlideLayout } from '../components/SlidePrimitives';
import { MatrixGrid, StepReveal } from '../components/MathBlocks';
import {
  DEFAULT_KEY_K,
  Matrix3x3,
  PRESET_KEYS,
  procesarTextoHill,
} from '../lib/hillMath';

/* ── SLIDE 28: LABORATORIO INTERACTIVO EN VIVO EN Z27 ── */
export const Slide28LiveLab: React.FC<SlideProps> = () => {
  const [text, setText] = useState('RED');
  const [matrix, setMatrix] = useState<Matrix3x3>(DEFAULT_KEY_K);

  const result = useMemo(() => procesarTextoHill(text, matrix), [matrix, text]);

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
      title="Laboratorio Interactivo en Vivo: Cifrador Hill en ℤ₂₇"
      subtitle="Escribe cualquier PIN o palabra y modifica la matriz K en tiempo real: el motor ejecuta exactamente la aritmética entera de Hill.py."
      slideNumber={28}
      sectionLabel="Laboratorio"
      rightBadge={
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D1FAE5] border border-[#6EE7B7] px-3 py-1 text-xs font-bold text-[#065F46]">
          <Sparkles className="w-3.5 h-3.5" /> Interactivo en Vivo
        </span>
      }
    >
      <div
        data-interactive="true"
        className="grid grid-cols-12 gap-5 h-full items-stretch"
      >
        {/* Left column: Input text + Editable 3x3 key */}
        <div className="col-span-5 flex flex-col gap-3.5 justify-between">
          {/* Text input */}
          <div className="surface-card rounded-2xl p-4">
            <label
              htmlFor="hill-live-input"
              className="block text-xs font-bold text-[#334155] mb-1.5"
            >
              Mensaje o PIN (alfabeto español A–Z incluida Ñ)
            </label>
            <input
              id="hill-live-input"
              type="text"
              value={text}
              maxLength={15}
              onChange={(e) => setText(e.target.value)}
              placeholder="Ej. RED, SOL, ANTHONY"
              className="w-full rounded-xl bg-[#F6F8FB] border border-[#CBD5E1] px-3.5 py-2 tabular-math text-lg font-bold tracking-wider uppercase text-[#0F172A] focus:border-[#1D4ED8] focus:bg-white outline-none"
            />
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {['RED', 'SOL', 'ANTHONY', 'INFORMATICA', 'ÑANDU'].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setText(preset)}
                  className={`pressable tabular-math text-[11px] font-bold px-2.5 py-1 rounded-lg border cursor-pointer ${
                    text.toUpperCase() === preset
                      ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                      : 'bg-white text-[#475569] border-[#DCE3EE] hover:border-[#93C5FD]'
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          {/* Editable K Matrix */}
          <div className="surface-card rounded-2xl p-4 flex-1 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-[#1D4ED8]">Matriz Clave K (Editable)</span>
              <button
                type="button"
                onClick={() => setMatrix(DEFAULT_KEY_K)}
                className="pressable inline-flex items-center gap-1 text-[11px] font-semibold text-[#64748B] hover:text-[#1D4ED8] cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" /> Restablecer K
              </button>
            </div>

            <div className="inline-flex items-stretch mx-auto my-1 px-1 py-1">
              <span
                aria-hidden="true"
                className="w-2.5 shrink-0 border-y-2 border-l-2 rounded-l-[4px] border-[#1D4ED8] opacity-75"
              />
              <div className="grid grid-cols-3 gap-2 px-2 py-0.5 w-[184px]">
                {matrix.map((row, rIdx) =>
                  row.map((val, cIdx) => (
                    <input
                      key={`${rIdx}-${cIdx}`}
                      type="number"
                      value={val}
                      aria-label={`Celda K fila ${rIdx + 1} columna ${cIdx + 1}`}
                      onChange={(e) => updateCell(rIdx, cIdx, e.target.value)}
                      className="w-full h-10 rounded-lg border border-[#BFDBFE] bg-[#F8FAFF] text-center tabular-math text-base font-bold text-[#0F172A] focus:border-[#1D4ED8] focus:bg-white outline-none"
                    />
                  )),
                )}
              </div>
              <span
                aria-hidden="true"
                className="w-2.5 shrink-0 border-y-2 border-r-2 rounded-r-[4px] border-[#1D4ED8] opacity-75"
              />
            </div>

            <div className="grid grid-cols-2 gap-1.5 mt-2">
              {PRESET_KEYS.map((pk) => (
                <button
                  key={pk.label}
                  type="button"
                  onClick={() => setMatrix(pk.matrix)}
                  className="pressable text-left rounded-lg px-2.5 py-1.5 border border-[#DCE3EE] bg-[#F8FAFC] hover:border-[#93C5FD] text-[11px] font-semibold text-[#334155] truncate cursor-pointer"
                >
                  {pk.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right column: Key audit + K⁻¹ + Block trace */}
        <div className="col-span-7 flex flex-col gap-3.5 justify-between">
          {/* Status bar & K⁻¹ */}
          {result.analysis.valid && result.analysis.invMatrix ? (
            <div className="surface-elevated rounded-2xl p-4 border-[#A7F3D0] bg-[#F4FDF9] flex items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 text-sm font-bold text-[#047857]">
                  <CheckCircle2 className="w-4 h-4" />
                  Clave Válida e Invertible en ℤ₂₇
                </div>
                <div className="flex flex-wrap gap-2 tabular-math text-xs font-bold">
                  <span className="px-2.5 py-1 rounded-md bg-white border border-[#A7F3D0] text-[#0F172A]">
                    det(K) = {result.analysis.detRaw} ≡ {result.analysis.detMod}
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-white border border-[#A7F3D0] text-[#047857]">
                    MCD({result.analysis.detMod}, 27) = 1
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-[#EDE9FE] text-[#5B21B6]">
                    det⁻¹ = {result.analysis.invDet}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#D1FAE5] text-[#065F46]">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    K·K⁻¹ = I₃
                  </span>
                </div>
              </div>
              <MatrixGrid
                values={result.analysis.invMatrix}
                label="K⁻¹ calculada"
                tone="violet"
                size="sm"
              />
            </div>
          ) : (
            <div className="rounded-2xl p-4 border border-[#FECDD3] bg-[#FFF1F2] flex items-start gap-3">
              <AlertOctagon className="w-6 h-6 text-[#BE123C] shrink-0 mt-0.5" />
              <div>
                <p className="font-display text-base font-bold text-[#9F1239]">
                  Clave Rechazada — No existe K⁻¹ en ℤ₂₇
                </p>
                <p className="mt-1 tabular-math text-xs font-bold text-[#BE123C]">
                  {result.analysis.errorMessage}
                </p>
                <p className="mt-1 text-xs text-[#9F1239]">
                  El determinante ({result.analysis.detMod}) es múltiplo de 3; múltiples textos
                  colisionarían y sería imposible descifrar unívocamente.
                </p>
              </div>
            </div>
          )}

          {/* Output summary */}
          <div className="grid grid-cols-3 gap-3">
            <div className="surface-card rounded-xl p-3">
              <span className="text-[11px] font-bold text-[#64748B]">
                Preparado {result.padCount > 0 ? `(+${result.padCount} X)` : '(exacto)'}
              </span>
              <p className="mt-0.5 tabular-math text-lg font-extrabold text-[#047857] tracking-wider truncate">
                {result.padded || '—'}
              </p>
            </div>
            <div className="surface-card rounded-xl p-3 border-[#FDE68A] bg-[#FFFDF5]">
              <span className="text-[11px] font-bold text-[#B45309]">Criptograma C</span>
              <p className="mt-0.5 tabular-math text-lg font-extrabold text-[#B45309] tracking-wider truncate">
                {result.cipherText || '—'}
              </p>
            </div>
            <div className="surface-card rounded-xl p-3 border-[#DDD6FE] bg-[#FAF8FF]">
              <span className="text-[11px] font-bold text-[#5B21B6]">Recuperado P</span>
              <p className="mt-0.5 tabular-math text-lg font-extrabold text-[#5B21B6] tracking-wider truncate">
                {result.recoveredText ?? 'Bloqueado'}
              </p>
            </div>
          </div>

          {/* Block-by-block table */}
          <div className="surface-card rounded-2xl overflow-hidden flex-1 flex flex-col">
            <div className="bg-[#EDF2F8] px-4 py-2 text-[11px] font-bold text-[#334155] grid grid-cols-12">
              <span className="col-span-2">Bloque</span>
              <span className="col-span-3">Vector P</span>
              <span className="col-span-3">C = K·P mod 27</span>
              <span className="col-span-2">Cifrado</span>
              <span className="col-span-2">Descifrado</span>
            </div>
            <div className="divide-y divide-[#EDF2F8] overflow-y-auto thin-scroll max-h-[168px]">
              {result.blocks.length === 0 ? (
                <p className="p-4 text-center text-xs text-[#64748B]">
                  Escribe al menos una letra (A–Z, Ñ) para ejecutar el cifrado matricial.
                </p>
              ) : (
                result.blocks.map((b) => (
                  <div
                    key={b.blockIndex}
                    className="px-4 py-2 tabular-math text-xs grid grid-cols-12 items-center bg-white"
                  >
                    <span className="col-span-2 font-bold text-[#047857]">{b.plainChars}</span>
                    <span className="col-span-3 text-[#475569]">[{b.plainVec.join(', ')}]</span>
                    <span className="col-span-3 text-[#1D4ED8] font-semibold">
                      [{b.cipherVec.join(', ')}]
                    </span>
                    <span className="col-span-2 font-extrabold text-[#B45309]">{b.cipherChars}</span>
                    <span className="col-span-2 inline-flex items-center gap-1 font-extrabold text-[#5B21B6]">
                      {b.decryptedChars ? (
                        <>
                          {b.decryptedChars}
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#047857]" />
                        </>
                      ) : (
                        '—'
                      )}
                    </span>
                  </div>
                ))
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
  { label: 'PIN Base', pin: 'RED', pVec: '(18, 4, 3)', cVec: '(24, 1, 11)', cipher: 'XBL', diff: 'Referencia' },
  { label: 'Cambio última letra', pin: 'REE', pVec: '(18, 4, 4)', cVec: '(25, 3, 12)', cipher: 'YDM', diff: '3/3 letras cambian' },
  { label: 'Cambio primera letra', pin: 'SED', pVec: '(19, 4, 3)', cVec: '(26, 2, 14)', cipher: 'ZCÑ', diff: '3/3 letras cambian' },
  { label: 'Patrón repetido', pin: 'RRR', pVec: '(18, 18, 18)', cVec: '(0, 18, 0)', cipher: 'ARA', diff: 'Rompe patrón 1 a 1' },
];

export const Slide29ResultsDiffusion: React.FC<SlideProps> = ({ step }) => (
  <SlideLayout
    title="Interpretación de Resultados: Biyectividad y Difusión Poligráfica"
    subtitle="Qué significan algebraicamente los resultados obtenidos sobre el espacio ℤ₂₇³ y qué limitaciones persisten."
    slideNumber={29}
    sectionLabel="Resultados"
  >
    <div className="grid grid-cols-12 gap-6 h-full items-center">
      {/* Left: Bijectivity metric + limitations */}
      <div className="col-span-5 flex flex-col gap-4">
        <div className="surface-elevated rounded-2xl p-6 border-[#BFDBFE] bg-[#F8FAFF]">
          <p className="text-xs font-bold text-[#1D4ED8]">Espacio de Vectores ℤ₂₇³</p>
          <p className="mt-1 tabular-math text-[46px] leading-none font-extrabold text-[#0F172A]">
            19 683
          </p>
          <p className="mt-2 text-sm text-[#334155]">
            Vectores únicos de 3 letras (<span className="tabular-math font-bold">27³</span>) con
            correspondencia <strong>biyectiva sin colisiones</strong>:
          </p>
          <ul className="mt-3 space-y-1.5 text-xs font-semibold text-[#065F46]">
            <li>✔ Inyectiva: dos PIN distintos nunca generan el mismo criptograma.</li>
            <li>✔ Reversible: K · K⁻¹ ≡ I₃ garantiza descifrado único.</li>
          </ul>
        </div>

        <StepReveal visible={step >= 2} dimmedWhenHidden>
          <div className="rounded-2xl bg-[#FFF1F2] border border-[#FECDD3] p-5">
            <p className="text-xs font-bold text-[#BE123C]">Limitaciones del Modelo Lineal</p>
            <ul className="mt-2 space-y-1.5 text-xs text-[#9F1239] leading-relaxed">
              <li>• <strong>Linealidad fija:</strong> <span className="tabular-math font-bold">«AAA» = (0,0,0)ᵀ</span> siempre cifra como <span className="tabular-math font-bold">«AAA»</span>.</li>
              <li>• <strong>Determinismo:</strong> bloques iguales producen salidas iguales.</li>
              <li>• <strong>Fuerza bruta:</strong> 19 683 PINs se agotan en milisegundos.</li>
            </ul>
          </div>
        </StepReveal>
      </div>

      {/* Right: Diffusion table (Tabla 10) */}
      <div className="col-span-7 flex flex-col gap-4">
        <div className="surface-card rounded-2xl overflow-hidden">
          <div className="px-5 py-3 bg-[#EDF2F8] flex items-center justify-between">
            <span className="text-xs font-bold text-[#0F172A]">
              Tabla 10 · Efecto de Difusión Poligráfica (Principio de Shannon)
            </span>
            <span className="text-xs font-semibold text-[#1D4ED8]">Clave K oficial</span>
          </div>
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#DCE3EE] text-[11px] font-bold text-[#64748B]">
                <th className="py-2.5 px-4">Caso de Prueba</th>
                <th className="py-2.5 px-3">PIN</th>
                <th className="py-2.5 px-3">Vector P</th>
                <th className="py-2.5 px-3">Cifrado</th>
                <th className="py-2.5 px-4">Impacto</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EDF2F8] text-sm">
              {DIFFUSION_CASES.map((row, idx) => (
                <tr
                  key={row.pin}
                  className={`transition-opacity duration-200 ${
                    step >= 1 || idx === 0 ? 'opacity-100 bg-white' : 'opacity-25 bg-[#F8FAFC]'
                  }`}
                >
                  <td className="py-3 px-4 font-medium text-[#334155]">{row.label}</td>
                  <td className="py-3 px-3 tabular-math font-extrabold text-[#047857]">{row.pin}</td>
                  <td className="py-3 px-3 tabular-math text-xs text-[#64748B]">{row.pVec}</td>
                  <td className="py-3 px-3">
                    <span className="tabular-math font-extrabold px-2.5 py-1 rounded-lg bg-[#FEF3C7] text-[#92400E]">
                      {row.cipher}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-xs font-semibold text-[#1D4ED8]">{row.diff}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <StepReveal visible={step >= 1} dimmedWhenHidden>
          <div className="rounded-2xl bg-[#EFF6FF] border border-[#BFDBFE] p-4 text-sm text-[#1E3A8A]">
            <strong>Hallazgo clave:</strong> Alterar una sola letra (<span className="tabular-math font-bold">RED → REE</span>)
            modifica simultáneamente las tres letras cifradas (<span className="tabular-math font-bold">XBL → YDM</span>),
            superando por completo el análisis de frecuencias monoalfabético.
          </div>
        </StepReveal>
      </div>
    </div>
  </SlideLayout>
);
