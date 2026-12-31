import { DEFAULT_INV_K, DEFAULT_KEY_K, procesarTextoHill, BlockTrace } from '../lib/hillMath';

export interface HillPhraseExample {
  id: string;
  shortLabel: string;
  questionEncrypt: string;
  questionDecrypt: string;
  originalInput: string;
  clean: string;
  padded: string;
  padCount: number;
  cipherText: string;
  recoveredText: string;
  blocks: BlockTrace[];
}

function buildExample(
  id: string,
  shortLabel: string,
  originalInput: string,
): HillPhraseExample {
  const res = procesarTextoHill(originalInput, DEFAULT_KEY_K);
  const blockCount = res.blocks.length;
  const padNote =
    res.padCount > 0
      ? ` (+${res.padCount} relleno «X» → ${res.padded}, ${blockCount} bloques)`
      : blockCount === 1
        ? ' (1 bloque de 3 letras)'
        : ` (${blockCount} bloques exactos)`;
  return {
    id,
    shortLabel,
    questionEncrypt: `Cifrar «${originalInput}» en ℤ₂₇ con K (3×3)${padNote}.`,
    questionDecrypt: `Descifrar «${res.cipherText}» con K⁻¹ (mod 27) y verificar el texto original.`,
    originalInput,
    clean: res.clean,
    padded: res.padded,
    padCount: res.padCount,
    cipherText: res.cipherText,
    recoveredText: res.recoveredText ?? res.padded,
    blocks: res.blocks,
  };
}

/**
 * Verified Z_27 examples (single block, long word, and full multi-block phrases)
 * using the exact UNSAAC 3x3 key K = [[2,3,1],[1,1,2],[3,2,1]] (det = 8, inv = 17).
 */
export const ENCRYPT_EXAMPLES: HillPhraseExample[] = [
  buildExample('red', 'RED (1 bloque)', 'RED'),
  buildExample('sistema', 'SISTEMA (3 bloques)', 'SISTEMA'),
  buildExample('banco', 'BANCO SEGURO (4 bloques)', 'BANCO SEGURO'),
  buildExample('algebra', 'ALGEBRA LINEAL (5 bloques)', 'ALGEBRA LINEAL'),
];

export const DECRYPT_EXAMPLES: HillPhraseExample[] = [
  buildExample('red', 'XBL → RED', 'RED'),
  buildExample('sol', 'NCQ → SOL', 'SOL'),
  buildExample('sistema', 'SISTEMA (3 bloques)', 'SISTEMA'),
  buildExample('banco', 'BANCO SEGURO (4 bloques)', 'BANCO SEGURO'),
  buildExample('algebra', 'ALGEBRA LINEAL (5 bloques)', 'ALGEBRA LINEAL'),
];

export function formatRowArithmetic(
  matrixRow: readonly [number, number, number],
  vec: readonly [number, number, number],
): {
  expr: string;
  products: [number, number, number];
  total: number;
  quotient: number;
  remainder: number;
  divText: string;
} {
  const p0 = matrixRow[0] * vec[0];
  const p1 = matrixRow[1] * vec[1];
  const p2 = matrixRow[2] * vec[2];
  const total = p0 + p1 + p2;
  const quotient = Math.floor(total / 27);
  const remainder = ((total % 27) + 27) % 27;
  return {
    expr: `${matrixRow[0]}(${vec[0]}) + ${matrixRow[1]}(${vec[1]}) + ${matrixRow[2]}(${vec[2]}) = ${p0} + ${p1} + ${p2}`,
    products: [p0, p1, p2],
    total,
    quotient,
    remainder,
    divText: `${quotient}×27 + ${remainder}`,
  };
}

export { DEFAULT_KEY_K, DEFAULT_INV_K };
