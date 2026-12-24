import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Database,
  FlaskConical,
  KeyRound,
  Lock,
  Play,
  ShieldAlert,
  ShieldCheck,
  Target,
} from 'lucide-react';
import { SlideProps } from '../types/presentation';
import { SlideLayout, SectionDivider } from '../components/SlidePrimitives';
import { FormulaBanner, MatrixGrid, StepReveal, VectorColumn } from '../components/MathBlocks';
import { ALFABETO, DEFAULT_KEY_K } from '../lib/hillMath';

/* ── SLIDE 01: CARÁTULA FORMAL UNSAAC ── */
export const Slide01Cover: React.FC<SlideProps> = ({ step, goToSlide }) => {
  const activePhase = step % 3;

  return (
    <div className="w-full h-full grid grid-cols-12 gap-8 px-14 pt-12 pb-9 items-center select-none">
      {/* Left: Title leads immediately (no eyebrow above H1) + institutional provenance + metadata */}
      <div className="col-span-7 flex flex-col justify-center gap-6 h-full py-2">
        <div>
          <h1 className="font-display text-[60px] leading-[1.02] font-extrabold tracking-[-0.035em] text-[#0F172A]">
            Cifrado de Hill en{' '}
            <span className="text-[#1D4ED8] inline-flex items-baseline">
              <span>ℤ</span>
              <sub className="text-[0.46em] font-extrabold -bottom-[0.14em] ml-[2px] relative tabular-math">
                27
              </sub>
            </span>
          </h1>

          <p className="mt-4 text-[21px] leading-[1.35] font-medium text-[#334155] max-w-[44ch] [text-wrap:balance]">
            Implementación Matricial del Cifrado de Hill para la Protección de Credenciales en
            Sistemas de Información
          </p>

          <div className="mt-4 pt-3.5 border-t border-[#DCE3EE] text-[14px] text-[#475569] space-y-0.5">
            <p className="font-bold text-[#0F172A]">
              Universidad Nacional de San Antonio Abad del Cusco (UNSAAC)
            </p>
            <p>
              Facultad de Ingeniería Eléctrica, Electrónica, Informática y Mecánica · Escuela
              Profesional de Ingeniería Informática y de Sistemas
            </p>
          </div>
        </div>

        {/* Team + Course metadata grid */}
        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-7 surface-card rounded-2xl p-4">
            <p className="text-xs font-semibold text-[#64748B] mb-2.5">Integrantes del Equipo</p>
            <ul className="grid grid-cols-1 gap-1.5 text-[14px] font-semibold text-[#0F172A]">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1D4ED8]" />
                Luis Anthony Mamani Mescco
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#047857]" />
                Pier Apolo Ninantay Gonzales
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B45309]" />
                Sadhu Jeffrey Gonza Zapata
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#5B21B6]" />
                Fabrissio J. Chaman
              </li>
            </ul>
          </div>

          <div className="col-span-5 surface-card rounded-2xl p-4 flex flex-col justify-between">
            <div className="space-y-1.5 text-[13px]">
              <p className="text-[#64748B]">
                Asignatura:{' '}
                <strong className="text-[#0F172A]">Álgebra Lineal Computacional</strong>
              </p>
              <p className="text-[#64748B]">
                Docente: <strong className="text-[#0F172A]">Elizabeth Carpio Joyas</strong>
              </p>
              <p className="text-[#64748B]">
                Ciclo: <strong className="text-[#0F172A]">2026-II</strong> · Cusco, Perú
              </p>
            </div>
            <p className="text-[12px] font-medium text-[#64748B] pt-2 border-t border-[#EDF2F8]">
              30 de octubre de 2026
            </p>
          </div>
        </div>
      </div>

      {/* Right: Live mathematical showcase canvas */}
      <div className="col-span-5 h-full flex flex-col justify-center gap-4">
        <div className="surface-elevated rounded-[28px] p-6 relative overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold text-[#475569]">
              Transformación Matricial en Vivo
            </span>
            <span className="tabular-math text-xs font-bold px-2.5 py-1 rounded-full bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE]">
              Orden 3×3 · mod 27
            </span>
          </div>

          {/* Live equation diagram */}
          <div className="flex items-center justify-center gap-3 py-3">
            <MatrixGrid
              values={DEFAULT_KEY_K}
              label="K (Clave)"
              tone="cobalt"
              size="xs"
              highlightRow={activePhase === 1 ? 0 : activePhase === 2 ? 2 : null}
            />
            <span className="tabular-math text-lg font-bold text-[#64748B]">·</span>
            <VectorColumn
              values={[18, 4, 3]}
              letters={['R', 'E', 'D']}
              label="P (PIN)"
              tone="emerald"
              size="xs"
              highlightIndex={activePhase === 1 ? 0 : null}
            />
            <span className="tabular-math text-lg font-bold text-[#64748B]">≡</span>
            <VectorColumn
              values={[24, 1, 11]}
              letters={['X', 'B', 'L']}
              label="C (Cifrado)"
              tone="amber"
              size="xs"
              highlightIndex={activePhase === 2 ? 2 : null}
            />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <FormulaBanner tone="cobalt" className="text-sm py-2.5">
              C ≡ K · P (mod 27)
            </FormulaBanner>
            <FormulaBanner tone="violet" className="text-sm py-2.5">
              P ≡ K⁻¹ · C (mod 27)
            </FormulaBanner>
          </div>

          <div className="mt-4 pt-3.5 border-t border-[#EDF2F8] flex items-center justify-between text-xs text-[#64748B]">
            <span className="inline-flex items-center gap-1.5 tabular-math font-semibold text-[#047857]">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              det(K) = 8 · MCD(8, 27) = 1
            </span>
            <button
              type="button"
              data-interactive="true"
              onClick={() => goToSlide(27)}
              className="pressable inline-flex items-center gap-1.5 rounded-full bg-[#1D4ED8] text-white px-3.5 py-1.5 text-xs font-semibold hover:bg-[#1E40AF] shadow-xs cursor-pointer"
            >
              <FlaskConical className="w-3.5 h-3.5" />
              Ir al Laboratorio
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between px-2 text-xs text-[#64748B]">
          <span className="inline-flex items-center gap-1.5">
            <Play className="w-3.5 h-3.5 text-[#1D4ED8] fill-current" />
            Pulsa el botón superior para pantalla completa
          </span>
          <span className="font-semibold text-[#334155]">
            Clic o flecha derecha para avanzar
          </span>
        </div>
      </div>
    </div>
  );
};

/* ── SLIDE 02: SEPARADOR 01 · ¿POR QUÉ ESTE TEMA? ── */
export const Slide02WhyTopic: React.FC<SlideProps> = ({ step }) => (
  <SectionDivider
    indexNumber="01"
    title="¿Por qué este tema?"
    description="La protección de credenciales en sistemas bancarios y cajeros automáticos une la seguridad de bases de datos con las transformaciones exactas del Álgebra Lineal Computacional."
    formula="Credenciales ERP / Cajero  →  Álgebra Matricial en ℤ₂₇"
    tone="cobalt"
    imageSrc="/assets/hero-banking-vault.jpg"
    imageAlt="Terminal de cajero bancario conectado a placas matriciales 3x3 de cifrado y bóveda segura"
    highlights={[
      'Exposición de credenciales por SQLi',
      'Evolución histórica hacia bloques poligráficos',
      'Modelado reversible en anillo ℤ₂₇',
    ]}
    step={step}
  />
);

/* ── SLIDE 03: CIBERNSEGURIDAD, SQLi, TABLAS ARCOÍRIS Y ENFOQUE SIMÉTRICO ── */
export const Slide03Cybersecurity: React.FC<SlideProps> = ({ step }) => {
  return (
    <SlideLayout
      title="Problemática en Sistemas de Información y Enfoque Criptográfico"
      subtitle="Riesgos reales sobre bases de datos relacionales y diferencia clave entre criptografía simétrica y asimétrica."
      slideNumber={3}
      sectionLabel="Introducción"
    >
      <div className="grid grid-cols-12 gap-6 h-full items-center">
        {/* Left: Threat pipeline */}
        <div className="col-span-7 flex flex-col gap-4">
          <StepReveal visible={step >= 0}>
            <div className="surface-card rounded-2xl p-5 border-[#FECDD3] bg-[#FFF8F9]">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-xl bg-[#FFE4E6] text-[#BE123C] flex items-center justify-center">
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <h2 className="font-display text-lg font-bold text-[#0F172A]">
                  1. Inyección SQL (SQLi) sobre Texto Plano
                </h2>
              </div>
              <p className="text-[15px] text-[#334155] leading-relaxed">
                Al concatenar entradas no confiables en consultas dinámicas, un atacante altera la
                sentencia SQL y extrae tablas completas de usuarios. Si el PIN o contraseña está en
                texto plano, su lectura es inmediata.
              </p>
              <div className="mt-3 rounded-xl bg-white border border-[#FECDD3] px-3.5 py-2 tabular-math text-xs text-[#9F1239]">
                SELECT pin FROM usuarios WHERE user = &apos;admin&apos; OR &apos;1&apos;=&apos;1&apos;;
                <span className="ml-2 font-bold">→ Expone PIN &quot;RED&quot; en texto claro</span>
              </div>
            </div>
          </StepReveal>

          <StepReveal visible={step >= 1} dimmedWhenHidden>
            <div className="surface-card rounded-2xl p-5">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center">
                  <Database className="w-5 h-5" />
                </div>
                <h2 className="font-display text-lg font-bold text-[#0F172A]">
                  2. Tablas Arcoíris (Rainbow Tables)
                </h2>
              </div>
              <p className="text-[15px] text-[#334155] leading-relaxed">
                Estructuras precalculadas que revierten <strong>hashes rápidos sin salt</strong>{' '}
                (como MD5 o SHA-1 sin sal). <em>Precisión técnica:</em> las tablas arcoíris atacan
                hashes filtrados, no claves en texto plano (que no requieren recuperación).
              </p>
            </div>
          </StepReveal>
        </div>

        {/* Right: Symmetric vs Asymmetric clarification */}
        <div className="col-span-5 flex flex-col gap-4">
          <StepReveal visible={step >= 2} dimmedWhenHidden>
            <div className="surface-elevated rounded-2xl p-6 border-[#BFDBFE]">
              <div className="flex items-center gap-2.5 mb-3">
                <KeyRound className="w-5 h-5 text-[#1D4ED8]" />
                <h3 className="font-display text-lg font-bold text-[#1D4ED8]">
                  Criptografía Simétrica · Cifrado de Hill
                </h3>
              </div>
              <p className="text-[15px] text-[#334155] leading-relaxed">
                Emplea una <strong>única clave secreta compartida</strong>: la matriz invertible{' '}
                <span className="tabular-math font-bold text-[#1D4ED8]">K</span> cifra bloques
                completos y su inversa modular{' '}
                <span className="tabular-math font-bold text-[#5B21B6]">K⁻¹</span> (derivada
                directamente de K) recupera el mensaje original.
              </p>

              <div className="mt-4 flex items-center justify-between gap-2 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] px-4 py-3 text-xs font-semibold text-[#1E40AF]">
                <span className="tabular-math">PIN «RED»</span>
                <ArrowRight className="w-4 h-4" />
                <span className="tabular-math bg-white px-2 py-1 rounded border border-[#BFDBFE]">
                  × K (mod 27)
                </span>
                <ArrowRight className="w-4 h-4" />
                <span className="tabular-math text-[#B45309]">«XBL»</span>
              </div>

              <div className="mt-4 pt-3.5 border-t border-[#EDF2F8] flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" />
                <p className="text-[13px] text-[#475569] leading-snug">
                  <strong>Nota de rigor:</strong> A diferencia de RSA (llave pública y privada),
                  Hill es <strong>simétrico</strong> y se modela aquí con fines académicos para
                  comprender transformaciones lineales de estado.
                </p>
              </div>
            </div>
          </StepReveal>
        </div>
      </div>
    </SlideLayout>
  );
};

/* ── SLIDE 04: EVOLUCIÓN · CIFRADO CÉSAR INTERACTIVO ── */
const CAESAR_WORD = 'HOLA';
const FREQ_DATA = [
  { letter: 'E', pct: 13.7 },
  { letter: 'A', pct: 12.5 },
  { letter: 'O', pct: 8.7 },
  { letter: 'S', pct: 8.0 },
  { letter: 'R', pct: 6.9 },
  { letter: 'N', pct: 6.7 },
  { letter: 'I', pct: 6.2 },
];

export const Slide04Caesar: React.FC<SlideProps> = ({ step }) => {
  const [shift, setShift] = useState(13);
  const alphabet26 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

  const shiftChar = (ch: string) => {
    const idx = alphabet26.indexOf(ch);
    return alphabet26[(idx + shift) % 26];
  };

  return (
    <SlideLayout
      title="Evolución Histórica: Del Cifrado César al Enfoque Poligráfico"
      subtitle="Por qué sustituir letra por letra preserva la huella estadística del idioma y falla frente al criptoanálisis."
      slideNumber={4}
      sectionLabel="Introducción"
    >
      <div className="grid grid-cols-12 gap-7 items-center h-full">
        {/* Interactive Caesar demonstration */}
        <div className="col-span-7 surface-elevated rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-lg font-bold text-[#0F172A]">
              Sustitución Monoalfabética Interactiva
            </h2>
            <div data-interactive="true" className="flex items-center gap-2">
              <span className="text-xs font-semibold text-[#64748B]">Desplazamiento:</span>
              {[3, 13, 19].map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setShift(k)}
                  className={`pressable tabular-math text-xs font-bold px-2.5 py-1 rounded-lg border cursor-pointer ${
                    shift === k
                      ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                      : 'bg-white text-[#334155] border-[#DCE3EE] hover:border-[#93C5FD]'
                  }`}
                >
                  +{k} {k === 13 ? '(ROT13)' : ''}
                </button>
              ))}
            </div>
          </div>

          <div data-interactive="true" className="mb-5">
            <input
              type="range"
              min={1}
              max={25}
              value={shift}
              onChange={(e) => setShift(Number(e.target.value))}
              aria-label="Desplazamiento César"
              className="w-full accent-[#1D4ED8] cursor-pointer"
            />
          </div>

          <div className="grid grid-cols-4 gap-3">
            {[...CAESAR_WORD].map((ch, idx) => {
              const enc = shiftChar(ch);
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-[#F6F8FB] border border-[#DCE3EE] p-3.5 flex flex-col items-center gap-2"
                >
                  <span className="tabular-math text-2xl font-bold text-[#047857] bg-[#ECFDF5] border border-[#A7F3D0] w-12 h-12 rounded-xl flex items-center justify-center">
                    {ch}
                  </span>
                  <span className="tabular-math text-xs font-bold text-[#1D4ED8]">+{shift}</span>
                  <motion.span
                    key={`${idx}-${enc}`}
                    initial={{ opacity: 0.4, transform: 'translateY(-4px)' }}
                    animate={{ opacity: 1, transform: 'translateY(0px)' }}
                    transition={{ duration: 0.18 }}
                    className="tabular-math text-2xl font-bold text-[#B45309] bg-[#FFFBEB] border border-[#FDE68A] w-12 h-12 rounded-xl flex items-center justify-center"
                  >
                    {enc}
                  </motion.span>
                </div>
              );
            })}
          </div>

          <div className="mt-4 rounded-xl bg-[#FFF1F2] border border-[#FECDD3] px-4 py-3 text-sm text-[#9F1239] flex items-center justify-between">
            <span>
              <strong>Espacio de claves diminuto:</strong> solo 25 desplazamientos posibles.
            </span>
            <span className="tabular-math font-bold">
              {CAESAR_WORD} → {[...CAESAR_WORD].map(shiftChar).join('')}
            </span>
          </div>
        </div>

        {/* Right: Frequency analysis & leap to polygraphic */}
        <div className="col-span-5 flex flex-col gap-4">
          <StepReveal visible={step >= 1} dimmedWhenHidden>
            <div className="surface-card rounded-2xl p-5">
              <h3 className="font-display text-base font-bold text-[#0F172A] mb-3">
                Análisis de Frecuencias (Español)
              </h3>
              <div className="space-y-2">
                {FREQ_DATA.map((item) => (
                  <div key={item.letter} className="flex items-center gap-2.5 text-xs">
                    <span className="tabular-math font-bold w-6 text-[#047857]">{item.letter}</span>
                    <span className="text-[#94A3B8]">→</span>
                    <span className="tabular-math font-bold w-6 text-[#B45309]">
                      {shiftChar(item.letter)}
                    </span>
                    <div className="flex-1 h-2.5 rounded-full bg-[#EDF2F8] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#1D4ED8]"
                        style={{ width: `${(item.pct / 15) * 100}%` }}
                      />
                    </div>
                    <span className="tabular-math text-[#64748B] w-10 text-right">
                      {item.pct}%
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-xs text-[#475569]">
                La distribución de barras se desplaza intacta: un atacante rompe el mensaje en
                segundos.
              </p>
            </div>
          </StepReveal>

          <StepReveal visible={step >= 2} dimmedWhenHidden>
            <div className="rounded-2xl bg-[#EFF6FF] border border-[#BFDBFE] p-4">
              <p className="text-sm font-bold text-[#1D4ED8]">Salto hacia el Cifrado Poligráfico</p>
              <p className="mt-1 text-sm text-[#334155] leading-snug">
                Para ocultar frecuencias individuales nacen los cifrados por bloques: transformar{' '}
                <strong>varias letras simultáneamente</strong> mediante multiplicación matricial.
              </p>
            </div>
          </StepReveal>
        </div>
      </div>
    </SlideLayout>
  );
};

/* ── SLIDE 05: EL CIFRADO DE HILL (LESTER S. HILL, 1929) ── */
export const Slide05HillIntro: React.FC<SlideProps> = ({ step }) => {
  return (
    <SlideLayout
      title="El Cifrado de Hill (Lester S. Hill, 1929)"
      subtitle="El primer sistema criptográfico poligráfico práctico fundamentado sistemáticamente en el álgebra lineal."
      slideNumber={5}
      sectionLabel="Introducción"
    >
      <div className="grid grid-cols-12 gap-7 items-center h-full">
        <div className="col-span-6 flex flex-col gap-4">
          <div className="surface-card rounded-2xl p-5 space-y-3">
            <p className="text-[16px] text-[#334155] leading-relaxed">
              Publicado por el matemático estadounidense{' '}
              <strong className="text-[#0F172A]">Lester S. Hill en 1929</strong> en{' '}
              <em>The American Mathematical Monthly</em>. A diferencia de Playfair, generalizó el
              cifrado a bloques de <span className="tabular-math font-semibold">n</span> símbolos
              mediante matrices invertibles.
            </p>
            <p className="text-[15px] text-[#475569] leading-relaxed">
              <strong>Principio de difusión:</strong> cada símbolo del bloque cifrado depende de
              una combinación lineal de <em>todas</em> las letras del bloque original.
            </p>
          </div>

          <StepReveal visible={step >= 1} dimmedWhenHidden>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-[#EFF6FF] border border-[#BFDBFE] p-4">
                <span className="text-xs font-semibold text-[#1E40AF]">Encriptación</span>
                <p className="mt-1.5 tabular-math text-lg font-bold text-[#1D4ED8]">
                  C ≡ K · P (mod 27)
                </p>
              </div>
              <div className="rounded-2xl bg-[#F5F3FF] border border-[#DDD6FE] p-4">
                <span className="text-xs font-semibold text-[#4C1D95]">Desencriptación</span>
                <p className="mt-1.5 tabular-math text-lg font-bold text-[#5B21B6]">
                  P ≡ K⁻¹ · C (mod 27)
                </p>
              </div>
            </div>
          </StepReveal>

          <StepReveal visible={step >= 2} dimmedWhenHidden>
            <div className="surface-card rounded-2xl p-4">
              <p className="text-xs font-semibold text-[#64748B] mb-2">
                Alfabeto Español en el Anillo ℤ₂₇ (A = 0 · Ñ = 14 · Z = 26)
              </p>
              <div className="grid grid-cols-9 gap-1">
                {[...ALFABETO].map((letter, idx) => (
                  <div
                    key={letter}
                    className={`rounded-md py-1 text-center tabular-math text-[11px] border ${
                      letter === 'Ñ'
                        ? 'bg-[#FEF3C7] border-[#F59E0B] text-[#92400E] font-bold'
                        : 'bg-[#F6F8FB] border-[#DCE3EE] text-[#334155]'
                    }`}
                  >
                    <span className="font-bold text-[#0F172A]">{letter}</span>
                    <span className="ml-1 text-[#64748B]">{idx}</span>
                  </div>
                ))}
              </div>
            </div>
          </StepReveal>
        </div>

        <div className="col-span-6 flex items-center justify-center">
          <div className="w-full rounded-[24px] bg-white border border-[#DCE3EE] p-3 surface-elevated">
            <img
              src="/assets/hill-1929-monograph.jpg"
              alt="Escultura prismática 3x3 representando la transformación poligráfica del Cifrado de Hill"
              className="w-full h-[400px] object-cover rounded-[16px]"
            />
            <p className="mt-2.5 px-2 text-xs text-[#64748B] flex items-center justify-between">
              <span>Transformación simultánea de vectores columna (3×1) mediante K (3×3)</span>
              <span className="font-semibold text-[#334155]">Hill, 1929</span>
            </p>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
};

/* ── SLIDE 06: OBJETIVOS DE LA INVESTIGACIÓN ── */
export const Slide06Objectives: React.FC<SlideProps> = ({ step }) => {
  const specifics = [
    {
      num: 'OE1',
      title: 'Vectorización en ℤ₂₇',
      tone: 'bg-[#ECFDF5] border-[#A7F3D0] text-[#047857]',
      icon: Lock,
      desc: 'Representar cadenas del alfabeto español de 27 símbolos (incluida la Ñ = 14) mediante vectores columna de tres componentes bajo aritmética modular.',
    },
    {
      num: 'OE2',
      title: 'Inversión Matricial Modular',
      tone: 'bg-[#F5F3FF] border-[#DDD6FE] text-[#5B21B6]',
      icon: KeyRound,
      desc: 'Calcular K⁻¹ mediante determinante (Sarrus/Laplace), matriz de cofactores, adjunta e inverso multiplicativo modular verificando MCD(det K, 27) = 1.',
    },
    {
      num: 'OE3',
      title: 'Automatización en Python',
      tone: 'bg-[#FFFBEB] border-[#FDE68A] text-[#B45309]',
      icon: ShieldCheck,
      desc: 'Desarrollar un algoritmo modular en Python + NumPy que automatice cifrado y descifrado por bloques, contrastando exactitud frente a los cálculos manuales.',
    },
  ];

  return (
    <SlideLayout
      title="Objetivos de la Investigación"
      subtitle="Alineación entre el modelo algebraico 3×3 en ℤ₂₇, la demostración manual y su validación computacional."
      slideNumber={6}
      sectionLabel="Objetivos"
    >
      <div className="flex flex-col gap-6 h-full justify-center">
        {/* General objective banner */}
        <div className="surface-elevated rounded-2xl p-6 border-[#BFDBFE] bg-[#F8FAFF]">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-2xl bg-[#1D4ED8] text-white flex items-center justify-center shrink-0">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-[#1D4ED8]">Objetivo General</h2>
              <p className="mt-1.5 text-[17px] leading-relaxed text-[#0F172A] font-medium">
                Modelar e implementar un sistema académico de criptografía simétrica reversible
                basado en el <strong>Cifrado de Hill</strong>, mediante transformaciones matriciales
                de orden <span className="tabular-math font-bold">3 × 3</span> y operaciones en el
                anillo de enteros módulo 27 (<span className="tabular-math font-bold">ℤ₂₇</span>),
                para demostrar la aplicación del álgebra lineal computacional en la transformación y
                recuperación de información.
              </p>
            </div>
          </div>
        </div>

        {/* 3 specific objectives revealed sequentially */}
        <div className="grid grid-cols-3 gap-5">
          {specifics.map((obj, idx) => {
            const Icon = obj.icon;
            return (
              <StepReveal key={obj.num} visible={step >= idx + 1} dimmedWhenHidden>
                <div className="surface-card rounded-2xl p-5 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className={`tabular-math text-xs font-bold px-2.5 py-1 rounded-lg border ${obj.tone}`}
                      >
                        {obj.num}
                      </span>
                      <Icon className="w-4 h-4 text-[#64748B]" />
                    </div>
                    <h3 className="font-display text-[19px] font-bold text-[#0F172A]">
                      {obj.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#475569]">
                      {obj.desc}
                    </p>
                  </div>
                </div>
              </StepReveal>
            );
          })}
        </div>
      </div>
    </SlideLayout>
  );
};
