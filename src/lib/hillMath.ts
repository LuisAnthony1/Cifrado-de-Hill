/**
 * Exact integer linear algebra & modular arithmetic over the ring Z_27
 * Mirrors the Python module Hill.py from the UNSAAC report with zero floating-point drift.
 */

export const ALFABETO = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ';
export const MOD = 27;
export const BLOQUE = 3;

export type Matrix3x3 = [
  [number, number, number],
  [number, number, number],
  [number, number, number],
];

export type Vector3 = [number, number, number];

export const DEFAULT_KEY_K: Matrix3x3 = [
  [2, 3, 1],
  [1, 1, 2],
  [3, 2, 1],
];

export const DEFAULT_INV_K: Matrix3x3 = [
  [3, 10, 4],
  [4, 10, 3],
  [10, 4, 10],
];

export const PRESET_KEYS: Array<{
  label: string;
  description: string;
  matrix: Matrix3x3;
}> = [
  {
    label: 'Clave oficial K (det = 8)',
    description: 'Matriz del reto UNSAAC · Invertible en ℤ₂₇',
    matrix: [
      [2, 3, 1],
      [1, 1, 2],
      [3, 2, 1],
    ],
  },
  {
    label: 'Clave alterna (det = 1)',
    description: 'Unimodular · Inverso del det = 1',
    matrix: [
      [1, 2, 1],
      [0, 1, 3],
      [0, 0, 1],
    ],
  },
  {
    label: 'Inválida: Singular (det = 0)',
    description: 'Anexo B · MCD(0, 27) = 27 ≠ 1',
    matrix: [
      [1, 2, 3],
      [4, 5, 6],
      [7, 8, 9],
    ],
  },
  {
    label: 'Inválida: Múltiplo de 3 (det = 3)',
    description: 'Anexo B · MCD(3, 27) = 3 ≠ 1',
    matrix: [
      [3, 0, 0],
      [0, 1, 0],
      [0, 0, 1],
    ],
  },
];

/** Canonical positive modulo in [0, m - 1] */
export function mod(n: number, m: number = MOD): number {
  return ((n % m) + m) % m;
}

/** Euclidean GCD */
export function gcd(a: number, b: number): number {
  let x = Math.abs(Math.trunc(a));
  let y = Math.abs(Math.trunc(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x;
}

export interface ExtendedGcdStep {
  dividend: number;
  divisor: number;
  quotient: number;
  remainder: number;
}

export interface ExtendedGcdResult {
  gcd: number;
  x: number;
  y: number;
  inverse: number | null;
  steps: ExtendedGcdStep[];
}

/** Extended Euclidean Algorithm for a * x ≡ 1 (mod m) */
export function extendedGcd(a: number, m: number = MOD): ExtendedGcdResult {
  const aNorm = mod(a, m);
  const steps: ExtendedGcdStep[] = [];
  let r0 = m;
  let r1 = aNorm;
  let t0 = 0;
  let t1 = 1;

  while (r1 !== 0) {
    const q = Math.floor(r0 / r1);
    const rem = r0 - q * r1;
    steps.push({ dividend: r0, divisor: r1, quotient: q, remainder: rem });
    r0 = r1;
    r1 = rem;
    const nextT = t0 - q * t1;
    t0 = t1;
    t1 = nextT;
  }

  if (r0 !== 1) {
    return { gcd: r0, x: t0, y: 0, inverse: null, steps };
  }

  return {
    gcd: 1,
    x: t0,
    y: Math.trunc((1 - aNorm * t0) / m),
    inverse: mod(t0, m),
    steps,
  };
}

/** Exact integer determinant via Sarrus rule (matches Hill.py) */
export function determinanteSarrus(M: Matrix3x3): {
  posTerms: [number, number, number];
  negTerms: [number, number, number];
  posSum: number;
  negSum: number;
  detRaw: number;
  detMod: number;
} {
  const [[a, b, c], [d, e, f], [g, h, i]] = M;
  const posTerms: [number, number, number] = [a * e * i, b * f * g, c * d * h];
  const negTerms: [number, number, number] = [c * e * g, a * f * h, b * d * i];
  const posSum = posTerms[0] + posTerms[1] + posTerms[2];
  const negSum = negTerms[0] + negTerms[1] + negTerms[2];
  const detRaw = posSum - negSum;
  return {
    posTerms,
    negTerms,
    posSum,
    negSum,
    detRaw,
    detMod: mod(detRaw, MOD),
  };
}

export interface CofactorDetail {
  row: number;
  col: number;
  sign: 1 | -1;
  minor: [[number, number], [number, number]];
  detMinor: number;
  rawValue: number;
  modValue: number;
}

/** Computes all 9 cofactors C_ij = (-1)^(i+j) * M_ij (mod 27) */
export function calcularCofactores(M: Matrix3x3): {
  details: CofactorDetail[];
  cofMatrix: Matrix3x3;
  adjMatrix: Matrix3x3;
} {
  const details: CofactorDetail[] = [];
  const cofMatrix: Matrix3x3 = [
    [0, 0, 0],
    [0, 0, 0],
    [0, 0, 0],
  ];

  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      const rows = [0, 1, 2].filter((r) => r !== i);
      const cols = [0, 1, 2].filter((c) => c !== j);
      const minor: [[number, number], [number, number]] = [
        [M[rows[0]][cols[0]], M[rows[0]][cols[1]]],
        [M[rows[1]][cols[0]], M[rows[1]][cols[1]]],
      ];
      const detMinor = minor[0][0] * minor[1][1] - minor[0][1] * minor[1][0];
      const sign: 1 | -1 = (i + j) % 2 === 0 ? 1 : -1;
      const rawValue = sign * detMinor;
      const modValue = mod(rawValue, MOD);
      cofMatrix[i][j] = modValue;
      details.push({ row: i, col: j, sign, minor, detMinor, rawValue, modValue });
    }
  }

  const adjMatrix: Matrix3x3 = [
    [cofMatrix[0][0], cofMatrix[1][0], cofMatrix[2][0]],
    [cofMatrix[0][1], cofMatrix[1][1], cofMatrix[2][1]],
    [cofMatrix[0][2], cofMatrix[1][2], cofMatrix[2][2]],
  ];

  return { details, cofMatrix, adjMatrix };
}

export interface KeyAnalysis {
  valid: boolean;
  detRaw: number;
  detMod: number;
  posSum: number;
  negSum: number;
  mcd: number;
  invDet: number | null;
  cofMatrix: Matrix3x3;
  adjMatrix: Matrix3x3;
  invMatrix: Matrix3x3 | null;
  productCheck: Matrix3x3 | null;
  isIdentity: boolean;
  errorMessage?: string;
  failureKind?: 'singular' | 'multiple-of-3';
  failureTitle?: string;
  failureReason?: string;
  failureProof?: string;
  failureFix?: string;
}

/** Full modular inversion analysis K⁻¹ ≡ (det K)⁻¹ · Adj(K) (mod 27) */
export function analizarClave(M: Matrix3x3): KeyAnalysis {
  const sarrus = determinanteSarrus(M);
  const mcd = gcd(sarrus.detMod, MOD);
  const { cofMatrix, adjMatrix } = calcularCofactores(M);

  if (mcd !== 1) {
    const isSingular = sarrus.detMod === 0;
    return {
      valid: false,
      detRaw: sarrus.detRaw,
      detMod: sarrus.detMod,
      posSum: sarrus.posSum,
      negSum: sarrus.negSum,
      mcd,
      invDet: null,
      cofMatrix,
      adjMatrix,
      invMatrix: null,
      productCheck: null,
      isIdentity: false,
      errorMessage: `ValueError: M no es invertible mod 27 — MCD(${sarrus.detMod}, 27) = ${mcd} ≠ 1`,
      failureKind: isSingular ? 'singular' : 'multiple-of-3',
      failureTitle: isSingular
        ? `Matriz singular: det(K) = ${sarrus.detRaw} ≡ 0 (mod 27)`
        : `Determinante múltiplo de 3: det(K) = ${sarrus.detRaw} ≡ ${sarrus.detMod} (mod 27)`,
      failureReason: isSingular
        ? `Por Sarrus (${sarrus.posSum} − ${sarrus.negSum} = ${sarrus.detRaw} ≡ 0), sus filas son linealmente dependientes en ℤ₂₇: distintos mensajes colisionan en el mismo criptograma y se pierde información.`
        : `Aunque det(K) = ${sarrus.detRaw} ≠ 0 en ℝ, en el anillo ℤ₂₇ (27 = 3³) el valor ${sarrus.detMod} comparte el factor primo 3 con 27, por lo que MCD(${sarrus.detMod}, 27) = ${mcd} ≠ 1.`,
      failureProof: isSingular
        ? `Para hallar K⁻¹ hace falta 0⁻¹ mod 27, pero 0 · x ≡ 0 (mod 27) para todo x; nunca produce 1.`
        : `Ningún entero x cumple ${sarrus.detMod} · x ≡ 1 (mod 27), porque todo producto da un múltiplo de 3 ({0, 3, 6, …, 24}). Sin (${sarrus.detMod})⁻¹, no existe K⁻¹ ≡ (det K)⁻¹ · Adj(K).`,
      failureFix:
        'Edita cualquier celda de K hasta obtener un determinante mod 27 que NO sea múltiplo de 3 (18 valores válidos: 1, 2, 4, 5, 7, 8, 10…).',
    };
  }

  const egcd = extendedGcd(sarrus.detMod, MOD);
  const invDet = egcd.inverse!;
  const invMatrix: Matrix3x3 = [
    [mod(invDet * adjMatrix[0][0]), mod(invDet * adjMatrix[0][1]), mod(invDet * adjMatrix[0][2])],
    [mod(invDet * adjMatrix[1][0]), mod(invDet * adjMatrix[1][1]), mod(invDet * adjMatrix[1][2])],
    [mod(invDet * adjMatrix[2][0]), mod(invDet * adjMatrix[2][1]), mod(invDet * adjMatrix[2][2])],
  ];

  const productCheck = multiplicarMatricesMod(M, invMatrix);
  const isIdentity =
    productCheck[0][0] === 1 &&
    productCheck[0][1] === 0 &&
    productCheck[0][2] === 0 &&
    productCheck[1][0] === 0 &&
    productCheck[1][1] === 1 &&
    productCheck[1][2] === 0 &&
    productCheck[2][0] === 0 &&
    productCheck[2][1] === 0 &&
    productCheck[2][2] === 1;

  return {
    valid: true,
    detRaw: sarrus.detRaw,
    detMod: sarrus.detMod,
    posSum: sarrus.posSum,
    negSum: sarrus.negSum,
    mcd: 1,
    invDet,
    cofMatrix,
    adjMatrix,
    invMatrix,
    productCheck,
    isIdentity,
  };
}

export function multiplicarMatricesMod(A: Matrix3x3, B: Matrix3x3): Matrix3x3 {
  const res: Matrix3x3 = [
    [0, 0, 0],
    [0, 0, 0],
    [0, 0, 0],
  ];
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      let sum = 0;
      for (let k = 0; k < 3; k++) {
        sum += A[i][k] * B[k][j];
      }
      res[i][j] = mod(sum);
    }
  }
  return res;
}

export function multiplicarVector(M: Matrix3x3, v: Vector3): {
  raw: Vector3;
  modVec: Vector3;
  quotients: Vector3;
} {
  const raw: Vector3 = [
    M[0][0] * v[0] + M[0][1] * v[1] + M[0][2] * v[2],
    M[1][0] * v[0] + M[1][1] * v[1] + M[1][2] * v[2],
    M[2][0] * v[0] + M[2][1] * v[1] + M[2][2] * v[2],
  ];
  const modVec: Vector3 = [mod(raw[0]), mod(raw[1]), mod(raw[2])];
  const quotients: Vector3 = [
    Math.floor(raw[0] / MOD),
    Math.floor(raw[1] / MOD),
    Math.floor(raw[2] / MOD),
  ];
  return { raw, modVec, quotients };
}

/** Cleans Spanish text (preserving Ñ, removing accents on vowels & non-letters) */
export function normalizarTexto(input: string): string {
  const upper = input.toUpperCase();
  let cleaned = '';
  for (const ch of upper) {
    if (ch === 'Ñ') {
      cleaned += 'Ñ';
      continue;
    }
    const base = ch
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
    if (ALFABETO.includes(base)) {
      cleaned += base;
    }
  }
  return cleaned;
}

export function rellenarTexto(clean: string): { padded: string; padCount: number } {
  if (!clean.length) return { padded: '', padCount: 0 };
  const padCount = (BLOQUE - (clean.length % BLOQUE)) % BLOQUE;
  return { padded: clean + 'X'.repeat(padCount), padCount };
}

export function textoAVector(text: string): number[] {
  return [...text].map((ch) => ALFABETO.indexOf(ch));
}

export function vectorATexto(vec: number[]): string {
  return vec.map((n) => ALFABETO[mod(n)]).join('');
}

export interface BlockTrace {
  blockIndex: number;
  plainChars: string;
  plainVec: Vector3;
  rawCipherVec: Vector3;
  cipherVec: Vector3;
  cipherChars: string;
  rawDecryptedVec?: Vector3;
  decryptedVec?: Vector3;
  decryptedChars?: string;
}

export function procesarTextoHill(
  input: string,
  K: Matrix3x3,
): {
  clean: string;
  padded: string;
  padCount: number;
  analysis: KeyAnalysis;
  blocks: BlockTrace[];
  cipherText: string;
  recoveredText: string | null;
} {
  const clean = normalizarTexto(input);
  const { padded, padCount } = rellenarTexto(clean);
  const analysis = analizarClave(K);
  const vec = textoAVector(padded);
  const blocks: BlockTrace[] = [];

  for (let idx = 0; idx < vec.length; idx += 3) {
    const pVec: Vector3 = [vec[idx], vec[idx + 1], vec[idx + 2]];
    const enc = multiplicarVector(K, pVec);
    const trace: BlockTrace = {
      blockIndex: idx / 3,
      plainChars: padded.slice(idx, idx + 3),
      plainVec: pVec,
      rawCipherVec: enc.raw,
      cipherVec: enc.modVec,
      cipherChars: vectorATexto(enc.modVec),
    };

    if (analysis.valid && analysis.invMatrix) {
      const dec = multiplicarVector(analysis.invMatrix, enc.modVec);
      trace.rawDecryptedVec = dec.raw;
      trace.decryptedVec = dec.modVec;
      trace.decryptedChars = vectorATexto(dec.modVec);
    }

    blocks.push(trace);
  }

  return {
    clean,
    padded,
    padCount,
    analysis,
    blocks,
    cipherText: blocks.map((b) => b.cipherChars).join(''),
    recoveredText: analysis.valid ? blocks.map((b) => b.decryptedChars ?? '').join('') : null,
  };
}
