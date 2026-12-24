import React, { useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Download,
  ExternalLink,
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
                <span className={`tabular-math text-[13px] font-extrabold px-3.5 py-1 rounded-full border ${c.tone}`}>
                  Conclusión {c.num}
                </span>
                <CheckCircle2 className="w-5 h-5 text-[#047857]" />
              </div>
              <h2 className="font-display text-[22px] font-bold text-[#0F172A]">{c.title}</h2>
              <p className="mt-2.5 text-[17px] text-[#334155] leading-relaxed">{c.body}</p>
            </div>
          </div>
        </StepReveal>
      ))}
    </div>
  </SlideLayout>
);

/* ── SLIDE 34: RECOMENDACIONES · ATAQUE VS ESTÁNDARES (CONTROLES ABAJO) ── */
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
      title="Recomendaciones: Vulnerabilidad Lineal vs. Estándares Reales"
      subtitle="Demostración del ataque de texto claro conocido sobre Hill y arquitectura moderna para sistemas en producción."
      slideNumber={34}
      sectionLabel="Recomendaciones"
      bottomControls={
        <div className="flex items-center gap-2 bg-white border border-[#DCE3EE] rounded-full px-4 py-1.5 shadow-xs">
          {(
            [
              ['both', 'Vista Comparativa'],
              ['attack', 'Enfocar Ataque Lineal'],
              ['production', 'Enfocar Estándares Reales'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setView(id)}
              className={`pressable text-[13px] font-bold px-4 py-1.5 rounded-full border cursor-pointer ${
                view === id
                  ? 'bg-[#0F172A] text-white border-[#0F172A]'
                  : 'bg-[#F8FAFC] text-[#475569] border-[#DCE3EE]'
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
            <div className="flex items-center gap-2 text-[#BE123C] mb-1.5">
              <AlertTriangle className="w-5 h-5" />
              <h2 className="font-display text-[20px] font-bold">
                Ataque de Texto Claro Conocido (Known-Plaintext)
              </h2>
            </div>
            <p className="text-[14.5px] text-[#334155] leading-snug">
              Por ser lineal, bastan <strong>3 pares conocidos</strong> linealmente independientes (
              <span className="tabular-math font-bold">RED→XBL</span>,{' '}
              <span className="tabular-math font-bold">SOL→NCQ</span>,{' '}
              <span className="tabular-math font-bold">MES→BAJ</span>) para recuperar la clave K:
            </p>
            <div className="mt-2.5 rounded-xl bg-[#FFE4E6]/80 px-4 py-2 text-center tabular-math text-[15px] font-bold text-[#9F1239]">
              K ≡ C′ · (P′)⁻¹ (mod 27) &nbsp;·&nbsp; det(P′) = 3 110 ≡ 5 (coprimo)
            </div>
          </div>

          <div className="flex items-center justify-around my-1">
            <MatrixGrid values={P_PRIME} label="P′" tone="slate" size="xs" />
            <MatrixGrid values={C_PRIME} label="C′" tone="amber" size="xs" />
            <MatrixGrid values={DEFAULT_KEY_K} label="K Expuesta" tone="crimson" size="xs" />
          </div>

          <p className="text-[14px] font-semibold text-[#9F1239] pt-2.5 border-t border-[#FECDD3]">
            Conclusión práctica: nunca usar Hill en producción para contraseñas ni credenciales reales.
          </p>
        </div>

        {/* Right: Modern Production Stack + AI illustration */}
        <StepReveal
          visible={step >= 1 || view === 'production'}
          dimmedWhenHidden={view === 'both'}
          className={`${
            view === 'attack' ? 'hidden' : view === 'production' ? 'col-span-12' : 'col-span-6'
          } surface-elevated rounded-2xl p-5 flex flex-col justify-center gap-3.5 border-[#DDD6FE]`}
        >
          <div className="flex items-center justify-between gap-4 pb-2.5 border-b border-[#EDF2F8]">
            <div className="flex-1">
              <div className="flex items-center gap-2 text-[#5B21B6] mb-1">
                <ShieldCheck className="w-5 h-5" />
                <h2 className="font-display text-[20px] font-bold text-[#0F172A]">
                  Arquitectura Recomendada en Producción
                </h2>
              </div>
              <p className="text-[14px] text-[#475569] leading-snug">
                Estándares vigentes <strong>NIST</strong> & <strong>OWASP</strong> resistentes a
                ataques algebraicos y GPU:
              </p>
            </div>
            <img
              src="/assets/modern-security-shield.jpg"
              alt="Bloques 4x4 en anillo cerámico representando AES-256 y Argon2id"
              className="w-40 h-28 object-cover rounded-2xl shrink-0"
            />
          </div>

          <div className="space-y-2 text-[14.5px] leading-snug">
            <div className="rounded-xl bg-[#F5F3FF] px-3.5 py-2.5">
              <strong className="text-[#5B21B6]">1. Argon2id (NIST SP 800-63B-4):</strong>{' '}
              <span className="text-[#334155]">
                Hash lento resistente a GPU con <em>salt</em> único por usuario; neutraliza tablas
                arcoíris y no es reversible.
              </span>
            </div>
            <div className="rounded-xl bg-[#EFF6FF] px-3.5 py-2.5">
              <strong className="text-[#1D4ED8]">2. AES-256-GCM (NIST FIPS 197):</strong>{' '}
              <span className="text-[#334155]">
                Conserva multiplicación matricial (MixColumns 4×4 en GF(2⁸)), pero intercala{' '}
                <strong>SubBytes no lineal</strong> en 14 rondas.
              </span>
            </div>
            <div className="rounded-xl bg-[#ECFDF5] px-3.5 py-2.5">
              <strong className="text-[#047857]">3. Consultas Parametrizadas (OWASP):</strong>{' '}
              <span className="text-[#334155]">
                Defensa primaria frente a SQLi + línea futura académica: matrices n×n con vector de
                inicialización (IV).
              </span>
            </div>
          </div>
        </StepReveal>
      </div>
    </SlideLayout>
  );
};

/* ── SLIDE 35: REFERENCIAS BIBLIOGRÁFICAS (APA 7) CON ENLACES REALES Y CIERRE ── */
interface ReferenceEntry {
  text: string;
  url?: string;
  linkLabel?: string;
}

const REFERENCES_LEFT: ReferenceEntry[] = [
  {
    text: 'Cancellieri, L. N., Savoie, L., Klimovsky, E., & Gaitán, M. (2020). Encriptación de datos mediante el cifrado de Hill: recurso didáctico para matrices invertibles. UTN.',
    url: 'https://ria.utn.edu.ar/bitstreams/c3152db0-2f7c-4b7b-81f6-3e4277d19aac/download',
    linkLabel: 'PDF UTN',
  },
  {
    text: 'Daemen, J., & Rijmen, V. (2002). The design of Rijndael: AES — The Advanced Encryption Standard. Springer.',
    url: 'https://doi.org/10.1007/978-3-662-04722-4',
    linkLabel: 'DOI',
  },
  {
    text: 'Eisenberg, M. (2001). Hill ciphers: A linear algebra project with Mathematica. Proceedings of the 12th ICTCM (pp. 100–104). Addison-Wesley.',
  },
  {
    text: 'Grossman, S. I. (2012). Álgebra lineal (7.ª ed.). McGraw-Hill Interamericana.',
  },
  {
    text: 'Herrera Damiani, J. (2014). Optimización en la seguridad de almacenamiento de datos, utilizando protocolos criptográficos mediante técnicas genéticas [Tesis, UCSM].',
    url: 'https://repositorio.ucsm.edu.pe/bitstream/handle/20.500.12920/4651/71.0525.IS.pdf?isAllowed=y&sequence=1',
    linkLabel: 'Tesis UCSM',
  },
  {
    text: 'Hill, L. S. (1929). Cryptography in an algebraic alphabet. The American Mathematical Monthly, 36(6), 306–312.',
    url: 'https://doi.org/10.2307/2298294',
    linkLabel: 'DOI',
  },
  {
    text: 'Jáuregui, F. P., Panduro, J. J. R., Ortega, S., & Becerra, E. (2015). Circuito custom DSP en FPGAs para determinante 3×3 y matriz inversa. Redalyc.',
    url: 'https://www.redalyc.org/pdf/5122/512251502002.pdf',
    linkLabel: 'PDF Redalyc',
  },
];

const REFERENCES_RIGHT: ReferenceEntry[] = [
  {
    text: 'Kolman, B., & Hill, D. R. (2006). Álgebra lineal (8.ª ed.). Pearson Educación.',
  },
  {
    text: 'Lay, D. C. (2012). Álgebra lineal y sus aplicaciones (4.ª ed.). Pearson Educación.',
  },
  {
    text: 'National Institute of Standards and Technology. (2001). Advanced Encryption Standard (AES) (FIPS PUB 197).',
    url: 'https://doi.org/10.6028/NIST.FIPS.197',
    linkLabel: 'NIST FIPS 197',
  },
  {
    text: 'National Institute of Standards and Technology. (2025). Digital identity guidelines: Authentication and authenticator management (NIST SP 800-63B-4).',
    url: 'https://pages.nist.gov/800-63-4/sp800-63b.html',
    linkLabel: 'NIST SP 800-63B',
  },
  {
    text: 'Roldán López, J. (2022). Desarrollo de destrezas en resolución de problemas: Aritmética modular - Parte 1. Dialnet.',
    url: 'https://dialnet.unirioja.es/descarga/articulo/8710412.pdf',
    linkLabel: 'PDF Dialnet',
  },
  {
    text: 'Stinson, D. R., & Paterson, M. B. (2018). Cryptography: Theory and practice (4.ª ed.). CRC Press.',
    url: 'https://doi.org/10.1201/9781315282497',
    linkLabel: 'DOI',
  },
];

const ReferenceRow: React.FC<{ item: ReferenceEntry }> = ({ item }) => (
  <li className="flex items-start gap-2">
    <BookOpen className="w-3.5 h-3.5 text-[#1D4ED8] shrink-0 mt-0.5" />
    <span>
      {item.text}
      {item.url && (
        <>
          {' '}
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            data-interactive="true"
            className="inline-flex items-center gap-0.5 text-[11.5px] font-bold text-[#1D4ED8] bg-[#EFF6FF] hover:bg-[#DBEAFE] border border-[#BFDBFE] rounded-md px-1.5 py-[0.5px] align-baseline transition-colors"
          >
            {item.linkLabel ?? 'Enlace'}
            <ExternalLink className="w-2.5 h-2.5" />
          </a>
        </>
      )}
    </span>
  </li>
);

export const Slide35ReferencesClosing: React.FC<SlideProps> = ({ goToSlide }) => (
  <SlideLayout
    title="Referencias Bibliográficas (APA 7.ª Edición) y Cierre"
    subtitle="Fuentes académicas verificadas con enlaces directos a documentos oficiales, tesis y estándares NIST."
    slideNumber={35}
    sectionLabel="Referencias"
  >
    <div className="flex flex-col justify-between h-full gap-3.5">
      <div className="surface-card rounded-2xl p-4.5 flex-1 grid grid-cols-2 gap-x-6 text-[12.8px] leading-[1.36] text-[#334155]">
        <ul className="space-y-2">
          {REFERENCES_LEFT.map((ref, idx) => (
            <ReferenceRow key={idx} item={ref} />
          ))}
        </ul>
        <ul className="space-y-2">
          {REFERENCES_RIGHT.map((ref, idx) => (
            <ReferenceRow key={idx} item={ref} />
          ))}
        </ul>
      </div>

      {/* Memorable closing bar with Official UNSAAC & Carrera Logos + Direct PDF Presentation Download */}
      <div className="surface-elevated rounded-2xl px-5 py-3.5 border-[#BFDBFE] bg-[#F8FAFF] flex items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="flex items-center gap-2 shrink-0">
            <img
              src="/assets/logo-unsaac.png"
              alt="Escudo UNSAAC"
              className="h-12 w-auto object-contain"
            />
            <div className="w-11 h-12 rounded-lg bg-[#000B7A] p-1 flex items-center justify-center">
              <img
                src="/assets/logo-informatica.jpg"
                alt="Logo Ingeniería Informática y de Sistemas UNSAAC"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
          <div className="min-w-0">
            <h2 className="font-display text-[25px] font-extrabold tracking-tight text-[#0F172A] leading-tight">
              ¿Preguntas? <span className="text-[#1D4ED8]">Muchas gracias por su atención.</span>
            </h2>
            <p className="mt-0.5 text-[14px] text-[#475569] truncate">
              UNSAAC · Ingeniería Informática y de Sistemas · Álgebra Lineal Computacional 2026-II
            </p>
          </div>
        </div>

        <div data-interactive="true" className="print-hide flex items-center gap-2 shrink-0">
          <a
            href="/docs/Presentacion_Cifrado_de_Hill_UNSAAC.pdf"
            download="Presentacion_Cifrado_de_Hill_UNSAAC.pdf"
            title="Descargar las 35 diapositivas completas en PDF (16:9)"
            className="pressable inline-flex items-center gap-1.5 rounded-full bg-[#047857] text-white px-4 py-2.5 text-[13px] font-bold hover:bg-[#065F46] shadow-sm cursor-pointer whitespace-nowrap"
          >
            <Download className="w-4 h-4 shrink-0" />
            Descargar Presentación (PDF)
          </a>
          <button
            type="button"
            onClick={() => goToSlide(27)}
            className="pressable inline-flex items-center gap-1.5 rounded-full bg-[#1D4ED8] text-white px-3.5 py-2.5 text-[13px] font-bold hover:bg-[#1E40AF] shadow-sm cursor-pointer whitespace-nowrap"
          >
            <FlaskConical className="w-3.5 h-3.5 shrink-0" />
            Laboratorio
          </button>
          <button
            type="button"
            onClick={() => goToSlide(0)}
            className="pressable inline-flex items-center gap-1.5 rounded-full bg-white border border-[#CBD5E1] text-[#334155] px-3.5 py-2.5 text-[13px] font-bold hover:border-[#94A3B8] cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5 shrink-0" />
            Inicio
          </button>
        </div>
      </div>
    </div>
  </SlideLayout>
);
