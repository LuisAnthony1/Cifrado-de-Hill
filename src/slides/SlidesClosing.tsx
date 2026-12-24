import React, { useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  FlaskConical,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import { SlideProps } from '../types/presentation';
import { SlideLayout } from '../components/SlidePrimitives';
import { MatrixGrid, StepReveal } from '../components/MathBlocks';
import { DEFAULT_KEY_K } from '../lib/hillMath';

/* ── SLIDE 33: CONCLUSIONES ── */
const CONCLUSIONS = [
  {
    num: '01',
    title: 'Respuesta a la Pregunta Central',
    tone: 'bg-[#ECFDF5] border-[#A7F3D0] text-[#047857]',
    body: 'La matriz clave K sí es invertible en ℤ₂₇ (det K = 8, MCD(8, 27) = 1, 8⁻¹ ≡ 17), logrando cifrar el PIN «RED» en «XBL» y recuperarlo exactamente sin pérdida de información.',
  },
  {
    num: '02',
    title: 'Validación Teórico-Computacional',
    tone: 'bg-[#EFF6FF] border-[#BFDBFE] text-[#1D4ED8]',
    body: 'Los 4 módulos Python (Sarrus, cofactores, adjunta y Euclides extendido) reproducen al 100% el desarrollo manual y confirman la identidad K · K⁻¹ ≡ I₃ (mod 27).',
  },
  {
    num: '03',
    title: 'Biyectividad y Difusión Poligráfica',
    tone: 'bg-[#FFFBEB] border-[#FDE68A] text-[#B45309]',
    body: 'La transformación es biyectiva sobre los 19 683 vectores de ℤ₂₇³ y oculta frecuencias individuales de letras (RED→XBL vs REE→YDM; RRR→ARA).',
  },
  {
    num: '04',
    title: 'Alcance Didáctico vs. Producción',
    tone: 'bg-[#F5F3FF] border-[#DDD6FE] text-[#5B21B6]',
    body: 'Por ser lineal, determinista y tener un espacio reducido de PINs, Hill cumple un rol académico clave; en producción exige Argon2id, AES-256-GCM y consultas parametrizadas.',
  },
];

export const Slide33Conclusions: React.FC<SlideProps> = ({ step }) => (
  <SlideLayout
    title="Conclusiones de la Investigación"
    subtitle="Síntesis fundamentada que responde directamente a la pregunta central y a los tres objetivos específicos."
    slideNumber={33}
    sectionLabel="Conclusiones"
  >
    <div className="grid grid-cols-2 gap-5 h-full items-center">
      {CONCLUSIONS.map((c, idx) => (
        <StepReveal key={c.num} visible={step >= idx} dimmedWhenHidden className="h-full">
          <div className="surface-card rounded-2xl p-6 h-full flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className={`tabular-math text-xs font-extrabold px-3 py-1 rounded-full border ${c.tone}`}>
                  Conclusión {c.num}
                </span>
                <CheckCircle2 className="w-5 h-5 text-[#047857]" />
              </div>
              <h2 className="font-display text-xl font-bold text-[#0F172A]">{c.title}</h2>
              <p className="mt-2.5 text-[15px] text-[#334155] leading-relaxed">{c.body}</p>
            </div>
          </div>
        </StepReveal>
      ))}
    </div>
  </SlideLayout>
);

/* ── SLIDE 34: RECOMENDACIONES · ATAQUE TEXTO CLARO CONOCIDO VS ESTÁNDARES REALES ── */
const P_PRIME: number[][] = [
  [18, 19, 12],
  [4, 15, 4],
  [3, 11, 19],
];
const C_PRIME: number[][] = [
  [24, 13, 1],
  [1, 2, 0],
  [11, 17, 9],
];

export const Slide34AttackAndStandards: React.FC<SlideProps> = ({ step }) => {
  const [view, setView] = useState<'both' | 'attack' | 'production'>('both');

  return (
    <SlideLayout
      title="Recomendaciones: Vulnerabilidad Lineal vs. Estándares en Producción"
      subtitle="Demostración del ataque de texto claro conocido sobre Hill y arquitectura moderna recomendada para sistemas reales."
      slideNumber={34}
      sectionLabel="Recomendaciones"
      rightBadge={
        <div data-interactive="true" className="flex gap-1.5">
          {(
            [
              ['both', 'Comparativa'],
              ['attack', 'Ver Ataque'],
              ['production', 'Estándares'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setView(id)}
              className={`pressable text-xs font-bold px-2.5 py-1 rounded-full border cursor-pointer ${
                view === id
                  ? 'bg-[#0F172A] text-white border-[#0F172A]'
                  : 'bg-white text-[#475569] border-[#DCE3EE]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      }
    >
      <div className="grid grid-cols-12 gap-5 h-full items-stretch">
        {/* Left: Known-plaintext attack proof */}
        <div
          className={`${
            view === 'production' ? 'hidden' : view === 'attack' ? 'col-span-12' : 'col-span-6'
          } rounded-2xl bg-[#FFF8F9] border border-[#FECDD3] p-5 flex flex-col justify-between`}
        >
          <div>
            <div className="flex items-center gap-2 text-[#BE123C] mb-2">
              <AlertTriangle className="w-5 h-5" />
              <h2 className="font-display text-lg font-bold">
                Ataque de Texto Claro Conocido (Known-Plaintext)
              </h2>
            </div>
            <p className="text-xs text-[#334155] leading-relaxed">
              Por ser lineal, bastan <strong>3 pares conocidos</strong> linealmente independientes (
              <span className="tabular-math font-bold">RED→XBL</span>,{' '}
              <span className="tabular-math font-bold">SOL→NCQ</span>,{' '}
              <span className="tabular-math font-bold">MES→BAJ</span>) para recuperar la clave
              secreta K:
            </p>
            <div className="mt-3 rounded-xl bg-[#FFE4E6]/80 px-4 py-2.5 text-center tabular-math text-sm font-bold text-[#9F1239]">
              K ≡ C′ · (P′)⁻¹ (mod 27) &nbsp;·&nbsp; det(P′) = 3 110 ≡ 5 (coprimo)
            </div>
          </div>

          <div className="flex items-center justify-around my-2">
            <MatrixGrid values={P_PRIME} label="P′" tone="slate" size="sm" />
            <MatrixGrid values={C_PRIME} label="C′" tone="amber" size="sm" />
            <MatrixGrid values={DEFAULT_KEY_K} label="K Expuesta" tone="crimson" size="sm" />
          </div>

          <p className="text-xs font-semibold text-[#9F1239] pt-3 border-t border-[#FECDD3]">
            Conclusión práctica: nunca usar Hill en producción para contraseñas ni credenciales reales.
          </p>
        </div>

        {/* Right: Modern Production Stack + AI illustration (borderless tinted bands, zero nested bordered cards) */}
        <StepReveal
          visible={step >= 1 || view === 'production'}
          dimmedWhenHidden={view === 'both'}
          className={`${
            view === 'attack' ? 'hidden' : view === 'production' ? 'col-span-12' : 'col-span-6'
          } surface-elevated rounded-2xl p-5 flex flex-col justify-center gap-4 border-[#DDD6FE]`}
        >
          <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#EDF2F8]">
            <div className="flex-1">
              <div className="flex items-center gap-2 text-[#5B21B6] mb-1.5">
                <ShieldCheck className="w-5 h-5" />
                <h2 className="font-display text-lg font-bold text-[#0F172A]">
                  Arquitectura Recomendada en Producción
                </h2>
              </div>
              <p className="text-xs text-[#475569] leading-relaxed">
                Estándares vigentes <strong>NIST</strong> & <strong>OWASP</strong> que reemplazan
                la linealidad de Hill con funciones resistentes a ataques algebraicos y GPU:
              </p>
            </div>
            <img
              src="/assets/modern-security-shield.jpg"
              alt="Bloques 4x4 en anillo cerámico representando AES-256 y Argon2id"
              className="w-48 h-32 object-cover rounded-2xl shrink-0"
            />
          </div>

          <div className="space-y-2.5 text-[13px] leading-snug">
            <div className="rounded-xl bg-[#F5F3FF] px-3.5 py-3">
              <strong className="text-[#5B21B6]">1. Argon2id (Contraseñas · NIST SP 800-63B-4):</strong>{' '}
              <span className="text-[#334155]">
                Hash lento resistente a GPU con <em>salt</em> único por usuario; neutraliza tablas
                arcoíris y no es reversible.
              </span>
            </div>
            <div className="rounded-xl bg-[#EFF6FF] px-3.5 py-3">
              <strong className="text-[#1D4ED8]">2. AES-256-GCM (Cifrado reversible · NIST FIPS 197):</strong>{' '}
              <span className="text-[#334155]">
                Conserva multiplicación matricial (MixColumns 4×4 en GF(2⁸)), pero intercala{' '}
                <strong>SubBytes no lineal</strong> en 14 rondas impidiendo el ataque algebraico.
              </span>
            </div>
            <div className="rounded-xl bg-[#ECFDF5] px-3.5 py-3">
              <strong className="text-[#047857]">3. Consultas Parametrizadas (OWASP):</strong>{' '}
              <span className="text-[#334155]">
                Defensa primaria contra SQLi + línea futura académica: matrices n×n con vector de
                inicialización (IV).
              </span>
            </div>
          </div>
        </StepReveal>
      </div>
    </SlideLayout>
  );
};

/* ── SLIDE 35: REFERENCIAS BIBLIOGRÁFICAS (APA 7) Y CIERRE ── */
const REFERENCES_LEFT = [
  'Cancellieri, L. N., Savoie, L., Klimovsky, E., & Gaitán, M. (2020). Encriptación de datos mediante el cifrado de Hill: recurso didáctico para matrices invertibles. Universidad Tecnológica Nacional.',
  'Daemen, J., & Rijmen, V. (2002). The design of Rijndael: AES — The Advanced Encryption Standard. Springer.',
  'Eisenberg, M. (2001). Hill ciphers: A linear algebra project with Mathematica. Proceedings of the 12th ICTCM (pp. 100–104). Addison-Wesley.',
  'Grossman, S. I. (2012). Álgebra lineal (7.ª ed.). McGraw-Hill Interamericana.',
  'Herrera Damiani, J. (2014). Optimización en la seguridad de almacenamiento de datos, utilizando protocolos criptográficos mediante técnicas genéticas [Tesis de pregrado, UCSM].',
  'Hill, L. S. (1929). Cryptography in an algebraic alphabet. The American Mathematical Monthly, 36(6), 306–312.',
  'Jáuregui, F. P., Panduro, J. J. R., Ortega, S., & Becerra, E. (2015). Implementación de un circuito custom DSP en FPGAs para determinante 3×3 y matriz inversa. Redalyc.',
];

const REFERENCES_RIGHT = [
  'Kolman, B., & Hill, D. R. (2006). Álgebra lineal (8.ª ed.). Pearson Educación.',
  'Lay, D. C. (2012). Álgebra lineal y sus aplicaciones (4.ª ed.). Pearson Educación.',
  'National Institute of Standards and Technology. (2001). Advanced Encryption Standard (AES) (FIPS PUB 197).',
  'National Institute of Standards and Technology. (2025). Digital identity guidelines: Authentication and authenticator management (NIST SP 800-63B-4).',
  'Roldán López, J. (2022). Desarrollo de destrezas en resolución de problemas: Aritmética modular - Parte 1. Dialnet.',
  'Stinson, D. R., & Paterson, M. B. (2018). Cryptography: Theory and practice (4.ª ed.). CRC Press.',
];

export const Slide35ReferencesClosing: React.FC<SlideProps> = ({ goToSlide }) => (
  <SlideLayout
    title="Referencias Bibliográficas (APA 7.ª Edición) y Cierre"
    subtitle="Fuentes académicas, tratados de álgebra lineal y estándares criptográficos internacionales."
    slideNumber={35}
    sectionLabel="Referencias"
  >
    <div className="flex flex-col justify-between h-full gap-4">
      <div className="surface-card rounded-2xl p-5 flex-1 grid grid-cols-2 gap-x-7 text-[12.2px] leading-[1.42] text-[#334155]">
        <ul className="space-y-2">
          {REFERENCES_LEFT.map((ref, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <BookOpen className="w-3.5 h-3.5 text-[#1D4ED8] shrink-0 mt-0.5" />
              <span>{ref}</span>
            </li>
          ))}
        </ul>
        <ul className="space-y-2">
          {REFERENCES_RIGHT.map((ref, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <BookOpen className="w-3.5 h-3.5 text-[#1D4ED8] shrink-0 mt-0.5" />
              <span>{ref}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Memorable closing bar */}
      <div className="surface-elevated rounded-2xl px-7 py-5 border-[#BFDBFE] bg-[#F8FAFF] flex items-center justify-between gap-6">
        <div>
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#0F172A]">
            ¿Preguntas? <span className="text-[#1D4ED8]">Muchas gracias por su atención.</span>
          </h2>
          <p className="mt-1 text-sm text-[#475569]">
            UNSAAC · Escuela Profesional de Ingeniería Informática y de Sistemas · Álgebra Lineal
            Computacional 2026-II
          </p>
        </div>

        <div data-interactive="true" className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => goToSlide(27)}
            className="pressable inline-flex items-center gap-2 rounded-full bg-[#1D4ED8] text-white px-4 py-2.5 text-xs font-bold hover:bg-[#1E40AF] shadow-sm cursor-pointer"
          >
            <FlaskConical className="w-4 h-4" />
            Abrir Laboratorio en Vivo
          </button>
          <button
            type="button"
            onClick={() => goToSlide(0)}
            className="pressable inline-flex items-center gap-1.5 rounded-full bg-white border border-[#CBD5E1] text-[#334155] px-4 py-2.5 text-xs font-bold hover:border-[#94A3B8] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Inicio
          </button>
        </div>
      </div>
    </div>
  </SlideLayout>
);
