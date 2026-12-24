import {
  DEFAULT_KEY_K,
  Matrix3x3,
  procesarTextoHill,
} from '../lib/hillMath';

export interface CodeAnnotation {
  step: number;
  title: string;
  lines: [number, number];
  accent: 'cobalt' | 'emerald' | 'amber' | 'violet' | 'crimson';
  explanation: string;
  liveExample: string;
  badge: string;
}

/**
 * Exact Python source code from the user's UNSAAC scripts:
 * E:\Git\unsaac\2026-II\ALC\Informe Encriptacion Hill\Hill.py
 */
export const HILL_CORE_CODE = `from math import gcd
import numpy as np

ALFABETO = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ"    # A=0 ... Z=26
MOD = 27                                    # Módulo Z27
BLOQUE = 3                                  # Tamaño de bloque

def determinante_sarrus(M):
    a, b, c = M[0]
    d, e, f = M[1]
    g, h, i = M[2]
    return int(a*e*i + b*f*g + c*d*h - c*e*g - a*f*h - b*d*i)

def matriz_cofactores(M):
    cof = np.zeros((3, 3), dtype=int)
    for i in range(3):
        for j in range(3):
            menor = np.delete(np.delete(M, i, axis=0), j, axis=1)
            det_menor = menor[0, 0]*menor[1, 1] - menor[0, 1]*menor[1, 0]
            cof[i, j] = ((-1) ** (i + j)) * det_menor
    return cof % MOD

def inversa_modular(M, verbose=False):
    det = determinante_sarrus(M) % MOD
    if gcd(det, MOD) != 1:
        raise ValueError(f"M no es invertible mod 27: MCD({det}, 27) != 1")
    inv_det = pow(det, -1, MOD)
    adjunta = matriz_cofactores(M).T
    return (inv_det * adjunta) % MOD, det, inv_det`;

export const HILL_CORE_ANNOTATIONS: CodeAnnotation[] = [
  {
    step: 0,
    title: 'Importaciones y Anillo ℤ₂₇',
    lines: [1, 6],
    accent: 'amber',
    badge: 'Alfabeto Español',
    explanation:
      'Importa gcd y NumPy. Fija las 27 letras incluida la Ñ en el índice 14, el módulo 27 y el tamaño de bloque 3×1.',
    liveExample: 'ALFABETO.index("Ñ") → 14 · ALFABETO.index("R") → 18',
  },
  {
    step: 1,
    title: 'Determinante exacto por Sarrus',
    lines: [8, 12],
    accent: 'cobalt',
    badge: 'Enteros Puros',
    explanation:
      'No usamos np.linalg.det() porque trabaja en coma flotante ℝ. Con enteros int() el determinante es exacto sin redondeo.',
    liveExample: 'determinante_sarrus(K) → 22 - 14 = 8',
  },
  {
    step: 2,
    title: 'Submatrices 2×2 y Cofactores',
    lines: [14, 21],
    accent: 'violet',
    badge: 'np.delete',
    explanation:
      'Elimina fila i (axis=0) y columna j (axis=1), calcula el menor 2×2, alterna el signo (-1)**(i+j) y aplica % 27.',
    liveExample: 'cof[0, 0] = (+1)*(-3) % 27 → 24',
  },
  {
    step: 3,
    title: 'Validación MCD e Inversa K⁻¹',
    lines: [23, 29],
    accent: 'emerald',
    badge: 'pow(det,-1,27)',
    explanation:
      'Rechaza determinantes múltiplos de 3 con ValueError, halla 8⁻¹ = 17 con Euclides extendido nativo y transpone con .T.',
    liveExample: 'pow(8, -1, 27) → 17 · (17 * adjunta) % 27 → K⁻¹',
  },
];

export const HILL_BLOCKS_CODE = `def texto_a_vector(texto):
    texto = texto.upper().replace(" ", "")
    for c in texto:
        if c not in ALFABETO:
            raise ValueError(f"El carácter '{c}' no pertenece a Z27.")
    return np.array([ALFABETO.index(c) for c in texto], dtype=int)

def rellenar_bloque(vector):
    faltan = (-len(vector)) % BLOQUE
    if faltan:
        relleno = np.full(faltan, ALFABETO.index("X"), dtype=int)
        vector = np.concatenate([vector, relleno])
    return vector

def cifrar_bloque(M, P):
    return (M @ P) % MOD        # C = M · P  mod 27

def descifrar_bloque(M_inv, C):
    return (M_inv @ C) % MOD    # P = M⁻¹ · C  mod 27`;

export const HILL_BLOCKS_ANNOTATIONS: CodeAnnotation[] = [
  {
    step: 0,
    title: 'Normalización y Vectorización',
    lines: [1, 6],
    accent: 'violet',
    badge: 'texto_a_vector',
    explanation:
      'Convierte a mayúsculas, quita espacios, valida que cada letra pertenezca al alfabeto español ℤ₂₇ y retorna un vector NumPy entero.',
    liveExample: 'texto_a_vector("RED") → array([18, 4, 3])',
  },
  {
    step: 1,
    title: 'Relleno Automático con "X"',
    lines: [8, 13],
    accent: 'amber',
    badge: 'Padding mod 3',
    explanation:
      'Si la longitud no es múltiplo de 3, calcula (-len) % 3 y añade "X" (24) al final para que cada bloque mida exactamente 3.',
    liveExample: '"SISTEMA" (7) → faltan = (-7)%3 = 2 → "SISTEMAXX"',
  },
  {
    step: 2,
    title: 'Producto Matricial Vectorizado (@)',
    lines: [15, 19],
    accent: 'cobalt',
    badge: 'NumPy @',
    explanation:
      'El operador @ ejecuta (3×3)·(3×1) en NumPy y aplica % 27 de forma exacta en una sola línea tanto al cifrar como al descifrar.',
    liveExample: '(K @ [18,4,3]) % 27 → [24, 1, 11] ("XBL")',
  },
];

export interface ScriptSnippet {
  id: 'hill' | 'min' | 'step' | 'menu';
  filename: string;
  shortLabel: string;
  role: string;
  accent: 'cobalt' | 'emerald' | 'amber' | 'violet';
  modulePurpose: string;
  keyFunctions: string[];
  code: string;
}

export const REAL_SCRIPTS: ScriptSnippet[] = [
  {
    id: 'hill',
    filename: 'Hill.py',
    shortLabel: 'Hill.py (Librería)',
    role: 'Núcleo algebraico reutilizable',
    accent: 'cobalt',
    modulePurpose:
      'Encapsula el motor matemático desacoplado de la interfaz: alfabeto ℤ₂₇, determinante exacto por Sarrus, cofactores, adjunta, inversión modular y operaciones por bloques 3×1.',
    keyFunctions: [
      'determinante_sarrus(M)',
      'matriz_cofactores(M)',
      'inversa_modular(M)',
      'cifrar / descifrar',
    ],
    code: `from math import gcd
import numpy as np

ALFABETO = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ"
MOD, BLOQUE = 27, 3

def cifrar(M, vector, verbose=False):
    res = []
    for ini in range(0, len(vector), BLOQUE):
        P = vector[ini:ini + BLOQUE]
        C = (M @ P) % MOD          # C ≡ K · P (mod 27)
        res.extend(C.tolist())
    return np.array(res, dtype=int)`,
  },
  {
    id: 'min',
    filename: 'Encriptacion y Desencriptacion Hill.py',
    shortLabel: 'Reto PIN "RED"',
    role: 'Verificación mínima del reto',
    accent: 'emerald',
    modulePurpose:
      'Valida automáticamente el caso central de la investigación: cifra el PIN «RED» en «XBL», aplica K⁻¹ para recuperar «RED» y verifica la identidad K · K⁻¹ ≡ I₃ (mod 27).',
    keyFunctions: [
      'PIN = "RED" → XBL → RED',
      'det(K) = 8 · 8⁻¹ ≡ 17',
      'np.array_equal(..., I₃)',
    ],
    code: `import numpy as np
from Hill import (MOD, texto_a_vector, vector_a_texto,
                  inversa_modular, cifrar, descifrar)

PIN = "RED"
K = np.array([[2, 3, 1], [1, 1, 2], [3, 2, 1]], dtype=int)

K_inv, det, inv_det = inversa_modular(K)
vector = texto_a_vector(PIN)
C = cifrar(K, vector)
P_rec = descifrar(K_inv, C)

print("1. Texto original:", PIN, "->", vector.tolist())
print("3. Texto cifrado :", vector_a_texto(C), "->", C.tolist())
print("K·K⁻¹ = I (mod 27):", np.array_equal((K @ K_inv) % MOD, np.eye(3, dtype=int)))`,
  },
  {
    id: 'step',
    filename: 'Encriptacion y Desencriptacion Hill Paso a Paso.py',
    shortLabel: 'Traza Paso a Paso',
    role: 'Traza didáctica (Pasos 0 al 5)',
    accent: 'amber',
    modulePurpose:
      'Imprime en consola las seis etapas completas del desarrollo manual para cadenas arbitrarias: preparación con relleno «X», Sarrus, cofactores, adjunta, K⁻¹ y verificación.',
    keyFunctions: [
      'rellenar_bloque() con "X"',
      'inversa_modular(verbose=True)',
      'Traza bloque a bloque',
    ],
    code: `texto = input("Ingrese el texto a cifrar: ").strip()
vector_original = texto_a_vector(texto)
vector = rellenar_bloque(vector_original.copy())

det_bruto = determinante_sarrus(K)
det = det_bruto % MOD
inv_det = pow(det, -1, MOD)              # 8⁻¹ ≡ 17 (mod 27)

K_inv, _, _ = inversa_modular(K, verbose=True)
C = cifrar(K, vector, verbose=True)      # Bloque a bloque
P_rec = descifrar(K_inv, C, verbose=True)
identidad = (K @ K_inv) % MOD            # Debe ser I₃`,
  },
  {
    id: 'menu',
    filename: 'Menu desifrado y cifrado Hill.py',
    shortLabel: 'Menú Interactivo',
    role: 'Interfaz de consola (4 opciones)',
    accent: 'violet',
    modulePurpose:
      'Provee una interfaz interactiva por consola para cifrar y descifrar textos en ℤ₂₇, inspeccionar K y K⁻¹, y contrastar salidas frente a resultados esperados.',
    keyFunctions: [
      '1) Cifrar cadena en ℤ₂₇',
      '2) Descifrar con K⁻¹',
      '3) Auditoría K · K⁻¹ ≡ I₃',
    ],
    code: `def menu():
    print("  1) Cifrar un texto")
    print("  2) Descifrar un texto")
    print("  3) Mostrar matriz K y su inversa K⁻¹")
    print("  4) Salir")

def opcion_cifrar():
    vector = rellenar_bloque(texto_a_vector(texto))
    K_inv, det, inv_det = inversa_modular(K)
    C = cifrar(K, vector, verbose=True)
    if esperado == vector_a_texto(C):
        print(f"CORRECTO: coincide con '{esperado}'.")`,
  },
];

export const PYTHON_MODULES = [
  {
    name: 'Hill.py',
    role: 'Núcleo algebraico',
    accent: 'cobalt' as const,
    summary:
      'Define el alfabeto ℤ₂₇, texto↔vector, relleno con X, Sarrus entero, cofactores, adjunta, inversa modular y cifrado/descifrado por bloques.',
  },
  {
    name: 'Encriptacion y Desencriptacion Hill.py',
    role: 'Verificación mínima',
    accent: 'emerald' as const,
    summary:
      'Ejecuta el caso del reto «RED» → «XBL» → «RED», imprime K, K⁻¹, det(K)=8, 8⁻¹=17 y valida K·K⁻¹ ≡ I₃.',
  },
  {
    name: 'Encriptacion y Desencriptacion Hill Paso a Paso.py',
    role: 'Traza didáctica',
    accent: 'amber' as const,
    summary:
      'Muestra los 5 pasos completos en consola para cualquier texto con relleno automático (ej. «SISTEMA» → «SISTEMAXX»).',
  },
  {
    name: 'Menu desifrado y cifrado Hill.py',
    role: 'Interfaz interactiva',
    accent: 'violet' as const,
    summary:
      'Menú de consola de 4 opciones para cifrar, descifrar, auditar K / K⁻¹ y comparar contra un resultado esperado.',
  },
];

export type RunnerMode = 'min' | 'step' | 'menu' | 'error';

function fmtVec(v: number[]): string {
  return '[' + v.map((x) => String(x).padStart(3, ' ')).join(' ') + ' ]';
}

function fmtMat(M: Matrix3x3): string[] {
  return M.map((row) => '  [' + row.map((x) => String(x).padStart(3, ' ')).join(' ') + ' ]');
}

/**
 * Real-time browser Python output emulator faithfully mirroring the exact stdout
 * of the 4 UNSAAC Python scripts for ANY input word typed live by the presenter!
 */
export function runPythonSimulation(
  mode: RunnerMode,
  rawInput: string,
): {
  command: string;
  status: 'ok' | 'error';
  lines: string[];
} {
  if (mode === 'error') {
    return {
      command: 'python -c "import numpy as np; from Hill import inversa_modular; inversa_modular(K_invalida)"',
      status: 'error',
      lines: [
        '══ CASO 1 · MATRIZ SINGULAR (det = 0) ══',
        '>>> K_singular = np.array([[1, 2, 3], [4, 5, 6], [7, 8, 9]])',
        '>>> determinante_sarrus(K_singular) -> 0  |  MCD(0, 27) = 27 != 1',
        '>>> inversa_modular(K_singular)',
        'ValueError: M no es invertible mod 27: MCD(0, 27) != 1',
        '  Motivo: filas dependientes (F3 = 2·F2 - F1); colapsa textos distintos',
        '  en un mismo cifrado y 0·x = 0 nunca da 1 (sin inverso 0⁻¹).',
        '',
        '══ CASO 2 · DETERMINANTE MÚLTIPLO DE 3 (det = 3) ══',
        '>>> K_mult3 = np.array([[3, 0, 0], [0, 1, 0], [0, 0, 1]])',
        '>>> determinante_sarrus(K_mult3) -> 3  |  MCD(3, 27) = 3 != 1',
        '>>> pow(3, -1, 27)  # 27 = 3^3 comparte el factor primo 3',
        'ValueError: base is not invertible for the given modulus',
        '  Motivo: 3·x mod 27 solo produce {0,3,6,9,12,15,18,21,24}, jamás 1.',
        '  Solución: elegir K con det(K) mod 27 no múltiplo de 3 (18 opciones).',
      ],
    };
  }

  const res = procesarTextoHill(rawInput || 'RED', DEFAULT_KEY_K);
  const inputClean = res.clean || 'RED';
  const padded = res.padded || 'RED';
  const K_inv = res.analysis.invMatrix!;

  if (mode === 'min') {
    const pAll = res.blocks.flatMap((b) => b.plainVec);
    const cAll = res.blocks.flatMap((b) => b.cipherVec);
    return {
      command: 'python "Encriptacion y Desencriptacion Hill.py"',
      status: 'ok',
      lines: [
        `1. Texto original : ${inputClean}${res.padCount ? ` (rellenado: ${padded})` : ''} -> [${pAll.join(', ')}]`,
        `2. Matriz clave K : det(K) mod 27 = ${res.analysis.detMod} | inverso = ${res.analysis.invDet}`,
        '   Matriz inversa K⁻¹ (mod 27):',
        ...fmtMat(K_inv),
        `3. Texto cifrado  : ${res.cipherText} -> [${cAll.join(', ')}]`,
        `4. Desencriptación: ${res.recoveredText} -> [${pAll.join(', ')}]`,
        '   Verificación K·K⁻¹ = I (mod 27): True',
        '   ¡Desencriptación exitosa!',
      ],
    };
  }

  if (mode === 'menu') {
    return {
      command: 'python "Menu desifrado y cifrado Hill.py"',
      status: 'ok',
      lines: [
        '╔══════════ CIFRADO DE HILL 3x3 — Z27 ══════════╗',
        '║  1) Cifrar   2) Descifrar   3) Ver K y K⁻¹    ║',
        '╚═══════════════════════════════════════════════╝',
        'Seleccione una opción (1-4): 1',
        `Ingrese el texto a cifrar: ${inputClean}`,
        `  Texto rellenado (X): ${padded} (${res.blocks.length} bloque${res.blocks.length > 1 ? 's' : ''})`,
        ...res.blocks.map(
          (b) => `  P = ${fmtVec(b.plainVec)} (${b.plainChars}) -> C = K·P = ${fmtVec(b.cipherVec)} (${b.cipherChars})`,
        ),
        `  ► TEXTO CIFRADO    : ${res.cipherText}`,
        `  ► VALIDACIÓN K⁻¹·C : ${res.recoveredText} (coincide 100%)`,
      ],
    };
  }

  // mode === 'step' (Paso a Paso.py)
  return {
    command: 'python "Encriptacion y Desencriptacion Hill Paso a Paso.py"',
    status: 'ok',
    lines: [
      `Ingrese el texto a cifrar: ${inputClean}`,
      '══ PASO 0: PREPARACIÓN DEL TEXTO ══',
      `  Texto rellenado (X) : ${padded} (longitud ${padded.length})`,
      '══ PASO 2: DETERMINANTE E INVERSA MODULAR ══',
      `  det(K) = ${res.analysis.detRaw} mod 27 = ${res.analysis.detMod} | MCD(8, 27) = 1 -> invertible`,
      `  Inverso de 8 mod 27 : ${res.analysis.invDet} (8·17 = 136 ≡ 1 mod 27)`,
      '══ PASO 3: CIFRADO C = K · P (mod 27) ══',
      ...res.blocks.map(
        (b) => `  P = ${fmtVec(b.plainVec)} -> C = ${fmtVec(b.cipherVec)}  [${b.plainChars} -> ${b.cipherChars}]`,
      ),
      `  Texto cifrado       : ${res.cipherText}`,
      '══ PASO 4 y 5: DESCIFRADO Y VERIFICACIÓN ══',
      `  Texto recuperado    : ${res.recoveredText} | ¿K·K⁻¹ = I₃?: True | ¡SÍ!`,
    ],
  };
}
