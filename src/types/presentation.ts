export type SectionId =
  | 'portada'
  | 'introduccion'
  | 'antecedentes'
  | 'marco'
  | 'reto'
  | 'encriptacion'
  | 'desencriptacion'
  | 'laboratorio'
  | 'codigo'
  | 'cierre';

export interface SlideProps {
  /** Current reveal step inside the slide (0-indexed up to maxStep) */
  step: number;
  /** Maximum reveal step for this slide */
  maxStep: number;
  /** Allow interactive controls inside a slide to jump to another slide */
  goToSlide: (slideIndex: number) => void;
  /** Jump to a specific internal step */
  setStep: (step: number) => void;
}

export interface SlideDefinition {
  id: string;
  number: number;
  section: SectionId;
  sectionLabel: string;
  title: string;
  shortTitle: string;
  maxStep: number;
  isDivider?: boolean;
  isInteractive?: boolean;
  component: React.ComponentType<SlideProps>;
}
