import React from 'react';
import { motion } from 'framer-motion';
import { BookOpenCheck, Cpu } from 'lucide-react';
import { SlideProps } from '../types/presentation';
import { SlideLayout } from '../components/SlidePrimitives';
import { StepReveal } from '../components/MathBlocks';

/* ── SLIDE 07: ANTECEDENTES DE LA INVESTIGACIÓN (EVOLUCIÓN DE ESTUDIOS PREVIOS) ── */
export const Slide07BackgroundDivider: React.FC<SlideProps> = () => {
  const timeline = [
    { kind: 'Origen del método', year: '1929', place: 'EE. UU.', title: 'Lester S. Hill', detail: 'Publica el primer cifrado matricial poligráfico en The American Mathematical Monthly' },
    { kind: 'Antecedente internacional', year: '2001', place: 'UMass, EE. UU.', title: 'M. Eisenberg', detail: 'Proyecto computacional de álgebra lineal y cifrado de Hill con Mathematica' },
    { kind: 'Antecedente nacional', year: '2014', place: 'UCSM, Arequipa', title: 'J. Herrera Damiani', detail: 'Protocolos criptográficos, técnicas genéticas y análisis del cifrado de Hill' },
    { kind: 'Presente investigación', year: '2026', place: 'UNSAAC, Cusco', title: 'Este Estudio', detail: 'Modelo 3×3 en ℤ₂₇, 4 módulos Python y presentación web' },
  ];

  return (
    <div className="w-full h-full flex flex-col justify-center px-16 py-12 select-none relative">
      <h1 className="font-display text-[54px] leading-[1.04] font-extrabold tracking-[-0.03em] text-[#0F172A]">
        Antecedentes de la Investigación
      </h1>
      <p className="mt-4 text-[21px] text-[#475569] max-w-[68ch]">
        Evolución de los estudios previos (internacionales y nacionales) que fundamentan el modelado
        matricial y computacional del Cifrado de Hill.
      </p>

      <div className="mt-9 grid grid-cols-4 gap-5">
        {timeline.map((item, idx) => (
          <motion.div
            key={item.year}
            initial={{ opacity: 0, transform: 'translateY(10px)' }}
            animate={{ opacity: 1, transform: 'translateY(0px)' }}
            transition={{ duration: 0.3, delay: 0.1 + idx * 0.12, ease: [0.23, 1, 0.32, 1] }}
          >
            <div
              className={`rounded-2xl p-5 border h-full ${
                idx === 3
                  ? 'bg-[#EFF6FF] border-[#1D4ED8] shadow-sm'
                  : 'bg-white border-[#DCE3EE] shadow-xs'
              }`}
            >
              <p className="text-[12px] font-bold text-[#64748B] mb-1.5">{item.kind}</p>
              <div className="flex items-center justify-between mb-3">
                <span
                  className={`tabular-math text-[26px] font-extrabold ${
                    idx === 3 ? 'text-[#1D4ED8]' : 'text-[#0F172A]'
                  }`}
                >
                  {item.year}
                </span>
                <span className="text-[13px] font-semibold text-[#64748B]">{item.place}</span>
              </div>
              <p className="font-display text-[19px] font-bold text-[#0F172A]">{item.title}</p>
              <p className="mt-2 text-[15.5px] text-[#475569] leading-snug">{item.detail}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

/* ── SLIDE 08: ANTECEDENTE NACIONAL ── */
export const Slide08NationalBg: React.FC<SlideProps> = ({ step }) => (
  <SlideLayout
    title="Antecedente Nacional: Herrera Damiani (2014)"
    subtitle="Universidad Católica de Santa María (Arequipa, Perú) · Tesis de Pregrado en Ingeniería de Sistemas."
    slideNumber={8}
    sectionLabel="Antecedentes"
  >
    <div className="grid grid-cols-12 gap-6 h-full items-center">
      <div className="col-span-12 surface-elevated rounded-2xl p-6">
        <p className="text-[13px] font-bold text-[#047857]">Título de la Investigación</p>
        <h2 className="mt-1 font-display text-[24px] font-bold text-[#0F172A]">
          «Optimización en la seguridad de almacenamiento de datos, utilizando protocolos
          criptográficos mediante técnicas genéticas»
        </h2>
        <p className="mt-2 text-[17px] text-[#475569] leading-relaxed">
          Estudió el fortalecimiento de la seguridad en el almacenamiento y la transmisión de
          información integrando protocolos criptográficos con técnicas genéticas complementarias.
        </p>
      </div>

      <StepReveal visible={step >= 1} dimmedWhenHidden className="col-span-6 h-full">
        <div className="surface-card rounded-2xl p-6 h-full">
          <div className="flex items-center gap-2.5 mb-3">
            <Cpu className="w-5 h-5 text-[#1D4ED8]" />
            <h3 className="font-display text-[20px] font-bold text-[#0F172A]">
              Metodología y Evaluación
            </h3>
          </div>
          <ul className="space-y-3 text-[17px] text-[#334155]">
            <li className="flex gap-2.5">
              <span className="tabular-math font-bold text-[#1D4ED8]">01</span>
              <span>Implementó un software propio de encriptación y desencriptación.</span>
            </li>
            <li className="flex gap-2.5">
              <span className="tabular-math font-bold text-[#1D4ED8]">02</span>
              <span>
                Evaluó métricas empíricas: <strong>tiempo de procesamiento</strong>,{' '}
                <strong>tamaño de datos</strong> y <strong>nivel de seguridad</strong>.
              </span>
            </li>
            <li className="flex gap-2.5">
              <span className="tabular-math font-bold text-[#1D4ED8]">03</span>
              <span>
                Analizó el Cifrado de Hill mediante operaciones matriciales y procedimientos de
                criptoanálisis.
              </span>
            </li>
          </ul>
        </div>
      </StepReveal>

      <StepReveal visible={step >= 2} dimmedWhenHidden className="col-span-6 h-full">
        <div className="rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0] p-6 h-full">
          <div className="flex items-center gap-2.5 mb-3">
            <BookOpenCheck className="w-5 h-5 text-[#047857]" />
            <h3 className="font-display text-[20px] font-bold text-[#065F46]">
              Aporte a Nuestra Investigación
            </h3>
          </div>
          <ul className="space-y-3 text-[17px] text-[#065F46]">
            <li>
              • Confirma la pertinencia del <strong>álgebra matricial</strong> como base para
              estudiar protocolos de almacenamiento seguro en sistemas de información.
            </li>
            <li>
              • Respalda nuestro enfoque crítico: además de implementar Hill, evaluamos sus{' '}
              <strong>límites frente al criptoanálisis</strong> y proponemos estándares actuales.
            </li>
          </ul>
        </div>
      </StepReveal>
    </div>
  </SlideLayout>
);

/* ── SLIDE 09: ANTECEDENTE INTERNACIONAL ── */
export const Slide09InternationalBg: React.FC<SlideProps> = ({ step }) => (
  <SlideLayout
    title="Antecedente Internacional: Eisenberg (2001)"
    subtitle="University of Massachusetts (Estados Unidos) · Proceedings of the 12th ICTCM (pp. 100–104)."
    slideNumber={9}
    sectionLabel="Antecedentes"
  >
    <div className="grid grid-cols-12 gap-6 h-full items-center">
      <div className="col-span-12 surface-elevated rounded-2xl p-6">
        <p className="text-[13px] font-bold text-[#1D4ED8]">Publicación de Referencia</p>
        <h2 className="mt-1 font-display text-[24px] font-bold text-[#0F172A]">
          «Hill Ciphers: A Linear Algebra Project with Mathematica»
        </h2>
        <p className="mt-2 text-[17px] text-[#475569] leading-relaxed">
          Propone el Cifrado de Hill como proyecto integrador para trasladar los teoremas del
          álgebra lineal a procedimientos computacionales verificables.
        </p>
      </div>

      <StepReveal visible={step >= 1} dimmedWhenHidden className="col-span-6 h-full">
        <div className="surface-card rounded-2xl p-6 h-full">
          <h3 className="font-display text-[20px] font-bold text-[#0F172A] mb-3">
            Desarrollo Técnico
          </h3>
          <ul className="space-y-3 text-[17px] text-[#334155]">
            <li>
              • <strong>Vectorización formal:</strong> representación de bloques de texto mediante
              vectores numéricos enteros.
            </li>
            <li>
              • <strong>Claves invertibles:</strong> uso de matrices cuadradas con restricción
              modular para cifrar y descifrar.
            </li>
            <li>
              • <strong>Recuperación de claves:</strong> estudio computacional de la vulnerabilidad
              algebraica por inversión de bloques conocidos.
            </li>
          </ul>
        </div>
      </StepReveal>

      <StepReveal visible={step >= 2} dimmedWhenHidden className="col-span-6 h-full">
        <div className="rounded-2xl bg-[#EFF6FF] border border-[#BFDBFE] p-6 h-full">
          <h3 className="font-display text-[20px] font-bold text-[#1E40AF] mb-3">
            Aporte a Nuestra Investigación
          </h3>
          <ul className="space-y-3 text-[17px] text-[#1E3A8A]">
            <li>
              • Sirve de puente directo para migrar la formulación teórica de Mathematica a un
              entorno abierto moderno (<strong>Python + NumPy</strong> y esta{' '}
              <strong>plataforma web</strong>).
            </li>
            <li>
              • Valida la metodología de <strong>contrastar el cálculo manual</strong> paso a paso
              con la automatización en código.
            </li>
          </ul>
        </div>
      </StepReveal>
    </div>
  </SlideLayout>
);
