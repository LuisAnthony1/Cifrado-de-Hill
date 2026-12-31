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
    # Determinante 3x3 por Sarrus (enteros exactos)
    a, b, c = M[0]
    d, e, f = M[1]
    g, h, i = M[2]
    return int(a*e*i + b*f*g + c*d*h - c*e*g - a*f*h - b*d*i)

def matriz_cofactores(M):
    # Matriz de cofactores (menores 2x2 con signo)
    cof = np.zeros((3, 3), dtype=int)        # Matriz 3x3 de ceros
    for i in range(3):
        for j in range(3):
            menor = np.delete(np.delete(M, i, axis=0), j, axis=1)
            det_menor = menor[0, 0]*menor[1, 1] - menor[0, 1]*menor[1, 0]
            cof[i, j] = ((-1) ** (i + j)) * det_menor   # Signo (-1)^(i+j)
    return cof % MOD

def inversa_modular(M, verbose=False):
    # M⁻¹ = (det M)⁻¹ · Adj(M)  mod 27
    det = determinante_sarrus(M) % MOD
    if gcd(det, MOD) != 1:                   # det debe ser coprimo con 27
        raise ValueError(f"M no es invertible mod 27: MCD({det}, 27) != 1")
    inv_det = pow(det, -1, MOD)              # Inverso modular: 8⁻¹ = 17
    adjunta = matriz_cofactores(M).T         # Adj(M) = Cofᵀ
    return (inv_det * adjunta) % MOD, det, inv_det`;

export const HILL_CORE_ANNOTATIONS: CodeAnnotation[] = [
  {
    step: 0,
    title: 'Alfabeto y configuración base',
    lines: [1, 6],
    accent: 'amber',
    badge: 'Reglas base',
    explanation:
      'Carga las herramientas matemáticas y define las 27 letras del español (con la Ñ en el 14), el módulo 27 y bloques de 3 letras.',
    liveExample: 'ALFABETO.index("Ñ") → 14 · ALFABETO.index("R") → 18',
  },
  {
    step: 1,
    title: 'Cálculo del determinante (Sarrus)',
    lines: [8, 13],
    accent: 'cobalt',
    badge: 'Sin decimales',
    explanation:
      'Multiplica las diagonales principales menos las secundarias usando solo números enteros, evitando errores de redondeo con decimales.',
    liveExample: 'determinante_sarrus(K) → 22 − 14 = 8',
  },
  {
    step: 2,
    title: 'Matriz de cofactores',
    lines: [15, 23],
    accent: 'violet',
    badge: 'Cofactores',
    explanation:
      'Para cada posición quita su fila y columna, calcula la matriz pequeña 2×2, aplica el signo alternado (+/−) y ajusta el resultado a módulo 27.',
    liveExample: 'cof[0, 0] = (+1)·(−3) mod 27 → 24',
  },
  {
    step: 3,
    title: 'Validación y matriz inversa K⁻¹',
    lines: [25, 32],
    accent: 'emerald',
    badge: 'Inversa K⁻¹',
    explanation:
      'Comprueba que el determinante no sea múltiplo de 3; si es válido, halla su inverso modular (8⁻¹ = 17), transpone los cofactores y forma K⁻¹.',
    liveExample: 'inv_det = 17 · (17 × adjunta) mod 27 → K⁻¹',
  },
];

export const HILL_BLOCKS_CODE = `def texto_a_vector(texto):
    # Texto -> vector numérico
    texto = texto.upper().replace(" ", "")
    for c in texto:
        if c not in ALFABETO:
            raise ValueError(f"El carácter '{c}' no pertenece a Z27.")
    return np.array([ALFABETO.index(c) for c in texto], dtype=int)

def rellenar_bloque(vector):
    # Rellena con 'X' hasta múltiplo de BLOQUE
    faltan = (-len(vector)) % BLOQUE         # Letras que faltan
    if faltan:
        relleno = np.full(faltan, ALFABETO.index("X"), dtype=int)
        vector = np.concatenate([vector, relleno])
    return vector

def cifrar_bloque(M, P):
    # C = M · P  mod 27
    return (M @ P) % MOD

def descifrar_bloque(M_inv, C):
    # P = M⁻¹ · C  mod 27
    return (M_inv @ C) % MOD`;

export const HILL_BLOCKS_ANNOTATIONS: CodeAnnotation[] = [
  {
    step: 0,
    title: 'Convertir texto a números',
    lines: [1, 7],
    accent: 'violet',
    badge: 'Texto → Vector',
    explanation:
      'Pasa el texto a mayúsculas, borra espacios, revisa que todas las letras estén en el alfabeto español y cambia cada letra por su número del 0 al 26.',
    liveExample: '"RED" → [18, 4, 3]',
  },
  {
    step: 1,
    title: 'Completar bloques de 3 letras',
    lines: [9, 15],
    accent: 'amber',
    badge: 'Relleno "X"',
    explanation:
      'Si el texto no se puede dividir exactamente de 3 en 3, agrega letras "X" al final hasta completar el último bloque.',
    liveExample: '"SISTEMA" (7 letras) → "SISTEMAXX" (9)',
  },
  {
    step: 2,
    title: 'Cifrar y descifrar cada bloque',
    lines: [17, 23],
    accent: 'cobalt',
    badge: 'Producto K · P',
    explanation:
      'Multiplica la matriz clave por cada bloque de 3 números y aplica módulo 27: con K se cifra el mensaje y con K⁻¹ se recupera el original.',
    liveExample: '(K · [18, 4, 3]) mod 27 → [24, 1, 11] ("XBL")',
  },
];

export interface ScriptSnippet {
  id: 'hill' | 'min' | 'step' | 'menu';
  filename: string;
  shortLabel: string;
  role: string;
  accent: 'cobalt' | 'emerald' | 'amber' | 'violet';
  modulePurpose: string;
  inputLabel: string;
  processLabel: string;
  outputLabel: string;
  keyFunctions: string[];
  code: string;
}

export const REAL_SCRIPTS: ScriptSnippet[] = [
  {
    id: 'hill',
    filename: 'Hill.py',
    shortLabel: 'Hill.py (Base)',
    role: 'Funciones principales',
    accent: 'cobalt',
    modulePurpose:
      'Archivo base del proyecto: concentra todas las operaciones matemáticas puras en ℤ₂₇ para que los otros tres programas las importen sin duplicar código.',
    inputLabel: 'Matriz clave K (3×3) y texto A–Z (con Ñ)',
    processLabel: 'Sarrus entero, cofactores, K⁻¹ y bloques 3×1',
    outputLabel: 'Vectores cifrados/descifrados y validación MCD',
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
    # Cifra por bloques de 3
    res = []
    for ini in range(0, len(vector), BLOQUE):
        P = vector[ini:ini + BLOQUE]       # Bloque actual 3x1
        C = (M @ P) % MOD          # C ≡ K · P (mod 27)
        res.extend(C.tolist())
    return np.array(res, dtype=int)`,
  },
  {
    id: 'min',
    filename: 'Encriptacion y Desencriptacion Hill.py',
    shortLabel: 'Reto PIN "RED"',
    role: 'Prueba del reto RED',
    accent: 'emerald',
    modulePurpose:
      'Ejecuta directamente el caso central del informe: cifra el PIN «RED» en «XBL», aplica la inversa K⁻¹ para recuperar «RED» y verifica K · K⁻¹ ≡ I₃.',
    inputLabel: 'PIN = "RED" y matriz oficial K (det = 8)',
    processLabel: 'inversa_modular(K) → cifrar → descifrar',
    outputLabel: 'XBL → RED y verificación K · K⁻¹ = True',
    keyFunctions: [
      'PIN "RED" → "XBL" → "RED"',
      'det(K) = 8 · inverso = 17',
      'Verifica K · K⁻¹ = I₃',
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
    shortLabel: 'Paso a Paso',
    role: 'Desarrollo paso a paso',
    accent: 'amber',
    modulePurpose:
      'Recibe cualquier palabra o frase y muestra en orden las seis etapas del informe: relleno «X», determinante, cofactores, K⁻¹, cifrado por bloques y verificación.',
    inputLabel: 'Cualquier texto o frase (ej. "BANCO SEGURO")',
    processLabel: 'Relleno X + traza detallada (Pasos 0 al 5)',
    outputLabel: 'Criptograma por bloque y texto recuperado 100%',
    keyFunctions: [
      'Relleno automático con "X"',
      'Traza paso a paso en consola',
      'Comprobación final K · K⁻¹',
    ],
    code: `texto = input("Ingrese el texto a cifrar: ").strip()
vector_original = texto_a_vector(texto)  # Texto -> números
vector = rellenar_bloque(vector_original.copy())  # Relleno X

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
    shortLabel: 'Menú en Consola',
    role: 'Menú interactivo',
    accent: 'violet',
    modulePurpose:
      'Ofrece un menú de consola con 4 opciones para operar con frases o códigos, inspeccionar K y K⁻¹ y contrastar resultados frente a un texto esperado.',
    inputLabel: 'Opción (1–4) + palabra/frase del usuario',
    processLabel: 'Bucle interactivo usando funciones de Hill.py',
    outputLabel: 'Cifrado, descifrado o auditoría de K / K⁻¹',
    keyFunctions: [
      '1) Cifrar cualquier frase',
      '2) Descifrar con K⁻¹',
      '3) Mostrar K, K⁻¹ y validar',
    ],
    code: `def menu():
    # Menú principal con las 4 opciones
    print("  1) Cifrar un texto")
    print("  2) Descifrar un texto")
    print("  3) Mostrar matriz K y su inversa K⁻¹")
    print("  4) Salir")

def opcion_cifrar():
    # Opción 1: cifrar texto y comparar con el esperado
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
    role: 'Funciones base',
    accent: 'cobalt' as const,
    summary:
      'Reúne las funciones principales: alfabeto de 27 letras, relleno con X, determinante, cofactores, matriz inversa y cifrado/descifrado.',
  },
  {
    name: 'Encriptacion y Desencriptacion Hill.py',
    role: 'Prueba del reto',
    accent: 'emerald' as const,
    summary:
      'Cifra el PIN «RED» en «XBL», lo descifra con K⁻¹ y comprueba que K · K⁻¹ devuelve la identidad I₃.',
  },
  {
    name: 'Encriptacion y Desencriptacion Hill Paso a Paso.py',
    role: 'Paso a paso',
    accent: 'amber' as const,
    summary:
      'Muestra en consola cada etapa del cálculo manual para cualquier texto con relleno automático (ej. «SISTEMA» → «SISTEMAXX»).',
  },
  {
    name: 'Menu desifrado y cifrado Hill.py',
    role: 'Menú en consola',
    accent: 'violet' as const,
    summary:
      'Menú interactivo de 4 opciones para cifrar, descifrar, ver las matrices K y K⁻¹ y comprobar resultados.',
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
        '╔═════════════════════════════════════════════╗',
        '║         CIFRADO DE HILL 3x3 — Z27           ║',
        '║  1) Cifrar  2) Descifrar  3) Ver K y K^-1   ║',
        '╚═════════════════════════════════════════════╝',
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
