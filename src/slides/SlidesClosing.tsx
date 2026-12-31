import React from 'react';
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

/* ── SLIDE 33: CONCLUSIONES CON TRAZABILIDAD A OBJETIVOS Y EVIDENCIAS ── */
const CONCLUSIONS = [
  {
    num: '01',
    mapsTo: 'Pregunta Central',
    title: 'Invertibilidad y Reversibilidad Comprobada',
    tone: 'bg-[#ECFDF5] border-[#A7F3D0] text-[#047857]',
    body: 'La matriz clave K sí es invertible en ℤ₂₇ (det K = 8, MCD(8, 27) = 1, 8⁻¹ ≡ 17), cifrando «RED» en «XBL» y recuperándolo exactamente sin pérdida.',
    proof: 'det(K) = 8 · 8⁻¹ ≡ 17 · RED ↔ XBL · BANCO SEGURO ↔ OAPÑBBTYRXAA',
  },
  {
    num: '02',
    mapsTo: 'OE2 · OE3 (Python)',
    title: 'Exactitud Teórico-Computacional (100%)',
    tone: 'bg-[#EFF6FF] border-[#BFDBFE] text-[#1D4ED8]',
    body: 'Los 4 módulos Python (Sarrus entero, cofactores, adjunta y Euclides extendido) reproducen sin error decimal el desarrollo manual y confirman K · K⁻¹ ≡ I₃.',
    proof: 'Tabla B1: 100% coincidencia · K · K⁻¹ ≡ I₃ (mod 27) = True',
  },
  {
    num: '03',
    mapsTo: 'OE1 · Resultados',
    title: 'Biyectividad y Difusión Poligráfica',
    tone: 'bg-[#FFFBEB] border-[#FDE68A] text-[#B45309]',
    body: 'La transformación es biyectiva sobre los 19 683 vectores de ℤ₂₇³ y oculta frecuencias individuales de letras (RED→XBL vs REE→YDM; RRR→ARA).',
    proof: '27³ = 19 683 bloques sin colisión · 1 letra alterada cambia 3/3',
  },
  {
    num: '04',
    mapsTo: 'Alcance Crítico',
    title: 'Valor Didáctico vs. Sistemas en Producción',
    tone: 'bg-[#F5F3FF] border-[#DDD6FE] text-[#5B21B6]',
    body: 'Por ser lineal, determinista y vulnerable a texto claro conocido, Hill cumple un rol formativo; en producción se requieren Argon2id, AES-256-GCM y SQL parametrizado.',
    proof: '3 pares conocidos rompen K · Producción: Argon2id + AES-256-GCM',
  },
];

export const Slide33Conclusions: React.FC<SlideProps> = ({ step }) => (
  <SlideLayout
    title="Conclusiones de la Investigación"
    subtitle="Síntesis fundamentada que responde directamente a la pregunta central y a cada objetivo específico."
    slideNumber={33}
    sectionLabel="Conclusiones"
  >
    <div className="grid grid-cols-2 gap-4.5 h-full items-center">
      {CONCLUSIONS.map((c, idx) => (
        <StepReveal key={c.num} visible={step >= idx} dimmedWhenHidden className="h-full">
          <div className="surface-card rounded-2xl p-5 h-full flex flex-col justify-between gap-3">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <div className="flex items-center gap-2">
                  <span className={`tabular-math text-[12.5px] font-extrabold px-3 py-0.5 rounded-full border ${c.tone}`}>
                    Conclusión {c.num}
                  </span>
                  <span className="text-[12px] font-bold text-[#64748B]">{c.mapsTo}</span>
                </div>
                <CheckCircle2 className="w-5 h-5 text-[#047857] shrink-0" />
              </div>
              <h2 className="font-display text-[20px] font-bold text-[#0F172A]">{c.title}</h2>
              <p className="mt-2 text-[15.5px] text-[#334155] leading-relaxed">{c.body}</p>
            </div>
            <div className="rounded-xl bg-[#F8FAFC] border border-[#DCE3EE] px-3 py-1.5 tabular-math text-[12px] font-bold text-[#475569]">
              {c.proof}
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
  return (
    <SlideLayout
      title="Recomendaciones: Vulnerabilidad Lineal vs. Estándares Reales"
      subtitle="Demostración del ataque de texto claro conocido sobre Hill y arquitectura moderna para sistemas en producción."
      slideNumber={34}
      sectionLabel="Recomendaciones"
    >
      <div className="grid grid-cols-12 gap-5 h-full items-stretch">
        {/* Left: Known-plaintext attack proof in 3 clear conceptual steps */}
        <div className="col-span-6 rounded-2xl bg-[#FFF8F9] border border-[#FECDD3] p-5 flex flex-col justify-between gap-2.5">
          <div>
            <div className="flex items-center gap-2 text-[#BE123C] mb-1.5">
              <AlertTriangle className="w-5 h-5 shrink-0" />
              <h2 className="font-display text-[20px] font-bold">
                ¿Por qué se rompe Hill? · Ataque de Texto Claro Conocido
              </h2>
            </div>
            <div className="space-y-1 text-[13.8px] text-[#334155]">
              <p>
                <strong className="text-[#9F1239]">Paso 1:</strong> Reunir 3 pares conocidos independientes:{' '}
                <span className="tabular-math font-bold">RED→XBL</span>,{' '}
                <span className="tabular-math font-bold">SOL→NCQ</span>,{' '}
                <span className="tabular-math font-bold">MES→BAJ</span>.
              </p>
              <p>
                <strong className="text-[#9F1239]">Paso 2:</strong> Invertir <span className="tabular-math font-bold">P′</span> en ℤ₂₇ (<span className="tabular-math">det P′ = 3 110 ≡ 5</span>, coprimo con 27).
              </p>
              <p>
                <strong className="text-[#9F1239]">Paso 3:</strong> Despejar la matriz secreta completa en un producto:
              </p>
            </div>
            <div className="mt-2 rounded-xl bg-[#FFE4E6]/85 border border-[#FECDD3] px-4 py-2 text-center tabular-math text-[15px] font-extrabold text-[#9F1239]">
              C′ ≡ K · P′ &nbsp;⇒&nbsp; K ≡ C′ · (P′)⁻¹ (mod 27)
            </div>
          </div>

          <div className="matrix-eq-row flex items-center justify-around my-1">
            <MatrixGrid values={P_PRIME} label="P′ (Conocido)" tone="slate" size="xs" />
            <MatrixGrid values={C_PRIME} label="C′ (Interceptado)" tone="amber" size="xs" />
            <MatrixGrid values={DEFAULT_KEY_K} label="K Expuesta" tone="crimson" size="xs" />
          </div>

          <p className="text-[13.5px] font-bold text-[#9F1239] pt-2 border-t border-[#FECDD3]">
            Regla de seguridad: nunca usar cifrados puramente lineales para contraseñas reales.
          </p>
        </div>

        {/* Right: Modern Production Stack + conceptual role tags */}
        <StepReveal
          visible={step >= 1}
          dimmedWhenHidden
          className="col-span-6 surface-elevated rounded-2xl p-5 flex flex-col justify-center gap-3 border-[#DDD6FE]"
        >
          <div className="flex items-center justify-between gap-4 pb-2.5 border-b border-[#EDF2F8]">
            <div className="flex-1">
              <div className="flex items-center gap-2 text-[#5B21B6] mb-1">
                <ShieldCheck className="w-5 h-5 shrink-0" />
                <h2 className="font-display text-[20px] font-bold text-[#0F172A]">
                  Arquitectura Recomendada en Producción
                </h2>
              </div>
              <p className="text-[14px] text-[#475569] leading-snug">
                Estándares vigentes <strong>NIST</strong> & <strong>OWASP</strong> según la función de
                cada capa de seguridad:
              </p>
            </div>
            <img
              src="/assets/modern-security-shield.jpg"
              alt="Bloques 4x4 en anillo cerámico representando AES-256 y Argon2id"
              className="w-36 h-24 object-cover rounded-2xl shrink-0"
            />
          </div>

          <div className="space-y-2.5 text-[14px] leading-snug">
            <div className="rounded-xl bg-[#F5F3FF] border border-[#EDE9FE] px-3.5 py-2.5">
              <div className="flex items-center justify-between gap-2 mb-0.5">
                <strong className="text-[#5B21B6]">1. Argon2id (NIST SP 800-63B-4)</strong>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-white text-[#5B21B6] border border-[#DDD6FE]">
                  Hash irreversible · Contraseñas
                </span>
              </div>
              <p className="text-[#334155]">
                Hash lento en memoria con <em>salt</em> único por usuario; las claves se verifican sin
                descifrarse, neutralizando tablas arcoíris y GPU.
              </p>
            </div>
            <div className="rounded-xl bg-[#EFF6FF] border border-[#DBEAFE] px-3.5 py-2.5">
              <div className="flex items-center justify-between gap-2 mb-0.5">
                <strong className="text-[#1D4ED8]">2. AES-256-GCM (NIST FIPS 197)</strong>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-white text-[#1D4ED8] border border-[#BFDBFE]">
                  Cifrado no lineal · Datos
                </span>
              </div>
              <p className="text-[#334155]">
                Hereda la multiplicación matricial de Hill (<code>MixColumns</code> 4×4 en GF(2⁸)), pero
                rompe la linealidad con <code>SubBytes</code> en 14 rondas.
              </p>
            </div>
            <div className="rounded-xl bg-[#ECFDF5] border border-[#D1FAE5] px-3.5 py-2.5">
              <div className="flex items-center justify-between gap-2 mb-0.5">
                <strong className="text-[#047857]">3. Consultas Parametrizadas (OWASP)</strong>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-white text-[#047857] border border-[#A7F3D0]">
                  Defensa SQLi · Base de Datos
                </span>
              </div>
              <p className="text-[#334155]">
                Separa la consulta SQL de los datos del usuario para frenar SQLi de raíz. Trabajo futuro:
                Hill n×n con vector de inicialización (IV).
              </p>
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
    title="Referencias"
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

        <div data-interactive="true" className="print-hide closing-actions flex items-center gap-2 shrink-0">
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
