export interface CodeAnnotation {
  step: number;
  title: string;
  lines: [number, number]; // 1-indexed inclusive range
  accent: 'cobalt' | 'emerald' | 'amber' | 'violet' | 'crimson';
  explanation: string;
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
      'Importa gcd y NumPy, define el alfabeto español de 27 letras (Ñ en posición 14), el módulo MOD = 27 y el tamaño de bloque BLOQUE = 3.',
  },
  {
    step: 1,
    title: 'Determinante exacto por Sarrus',
    lines: [8, 12],
    accent: 'cobalt',
    badge: 'Enteros Puros',
    explanation:
      'Evita np.linalg.det() (que trabaja en coma flotante ℝ) calculando Sarrus con enteros exactos int() para eliminar errores de redondeo.',
  },
  {
    step: 2,
    title: 'Submatrices 2×2 y Cofactores',
    lines: [14, 21],
    accent: 'violet',
    badge: 'np.delete',
    explanation:
      'np.delete elimina dinámicamente fila i (axis=0) y columna j (axis=1), aplica el signo alternado (-1)**(i+j) y reduce módulo 27.',
  },
  {
    step: 3,
    title: 'Validación MCD e Inversa K⁻¹',
    lines: [23, 29],
    accent: 'emerald',
    badge: 'pow(det,-1,27)',
    explanation:
      'Valida gcd(det, 27) == 1 (lanza ValueError ante múltiplos de 3), aplica Euclides extendido con pow(det, -1, MOD) y transpone con .T.',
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
      'Convierte a mayúsculas, elimina espacios, valida que cada carácter pertenezca a ℤ₂₇ y devuelve el arreglo entero NumPy.',
  },
  {
    step: 1,
    title: 'Relleno Automático con "X"',
    lines: [8, 13],
    accent: 'amber',
    badge: 'Padding mod 3',
    explanation:
      'Si el mensaje no es múltiplo de 3 (ej. SISTEMA de 7 letras), calcula (-7) % 3 = 2 y añade "XX" para completar bloques exactos de 3.',
  },
  {
    step: 2,
    title: 'Producto Matricial Vectorizado (@)',
    lines: [15, 19],
    accent: 'cobalt',
    badge: 'NumPy @',
    explanation:
      'El operador @ ejecuta la multiplicación matricial exacta (3×3)·(3×1) y aplica % MOD en una sola línea tanto para cifrar como para descifrar.',
  },
];

export interface ScriptSnippet {
  id: string;
  filename: string;
  shortLabel: string;
  role: string;
  accent: 'cobalt' | 'emerald' | 'amber' | 'violet';
  code: string;
}

export const REAL_SCRIPTS: ScriptSnippet[] = [
  {
    id: 'min',
    filename: 'Encriptacion y Desencriptacion Hill.py',
    shortLabel: 'Reto PIN "RED"',
    role: 'Verificación mínima',
    accent: 'emerald',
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
print("4. Desencriptación:", vector_a_texto(P_rec), "->", P_rec.tolist())
print("K·K⁻¹ = I (mod 27):", np.array_equal((K @ K_inv) % MOD, np.eye(3, dtype=int)))`,
  },
  {
    id: 'step',
    filename: 'Encriptacion y Desencriptacion Hill Paso a Paso.py',
    shortLabel: 'Traza Paso a Paso',
    role: 'Traza didáctica (5 pasos)',
    accent: 'amber',
    code: `det_bruto = determinante_sarrus(K)
det = det_bruto % MOD
print(f"Determinante (Sarrus): det(K) = {det_bruto}")
print(f"MCD({det}, 27): {gcd(det, MOD)} -> invertible")
inv_det = pow(det, -1, MOD)

K_inv, _, _ = inversa_modular(K, verbose=True)
C = cifrar(K, vector, verbose=True)
P_rec = descifrar(K_inv, C, verbose=True)

identidad = (K @ K_inv) % MOD
coincide = (vector_a_texto(P_rec)[:len(vector_original)] == texto_norm)`,
  },
  {
    id: 'menu',
    filename: 'Menu desifrado y cifrado Hill.py',
    shortLabel: 'Menú Interactivo',
    role: 'Interfaz de consola (4 opciones)',
    accent: 'violet',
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

export interface ConsoleScenario {
  id: string;
  label: string;
  command: string;
  status: 'ok' | 'error';
  lines: string[];
}

export const CONSOLE_SCENARIOS: ConsoleScenario[] = [
  {
    id: 'red',
    label: 'Reto PIN "RED"',
    command: 'python "Encriptacion y Desencriptacion Hill.py"',
    status: 'ok',
    lines: [
      '1. Texto original : RED -> [18, 4, 3]',
      '2. Matriz clave K : [[2, 3, 1], [1, 1, 2], [3, 2, 1]]',
      '   det(K) mod 27  = 8 | inverso = 17',
      '   Matriz K⁻¹     : [[3, 10, 4], [4, 10, 3], [10, 4, 10]]',
      '3. Texto cifrado  : XBL -> [24, 1, 11]',
      '4. Desencriptación: RED -> [18, 4, 3]',
      '   Verificación K·K⁻¹ = I (mod 27): True',
      '   ¡Desencriptación exitosa!',
    ],
  },
  {
    id: 'sistema',
    label: 'Traza "SISTEMA"',
    command: 'python "Encriptacion y Desencriptacion Hill Paso a Paso.py"',
    status: 'ok',
    lines: [
      '══ PASO 0: PREPARACIÓN DEL TEXTO ══',
      'Texto ingresado    : SISTEMA (longitud 7)',
      'Texto rellenado (X): SISTEMAXX (longitud 9)',
      '══ PASO 3: CIFRADO C = K · P (mod 27) ══',
      'P = [19  8 19] -> C = [ 0 11 11] (ALL)',
      'P = [20  4 12] -> C = [10 21 26] (KUZ)',
      'P = [ 0 24 24] -> C = [15 18 18] (ORR)',
      'Texto cifrado      : ALLKUZORR',
      'Texto recuperado   : SISTEMAXX (coincide: ¡SÍ!)',
    ],
  },
  {
    id: 'informatica',
    label: 'Traza "INFORMATICA"',
    command: 'python "Menu desifrado y cifrado Hill.py" --texto INFORMATICA',
    status: 'ok',
    lines: [
      'Texto ingresado    : INFORMATICA (longitud 11)',
      'Relleno automático : INFORMATICAX (4 bloques × 3)',
      'Bloque 1 (INF) [ 8 13  5] -> [ 6  4  1] (GEB)',
      'Bloque 2 (ORM) [15 18 12] -> [15  3 12] (ODM)',
      'Bloque 3 (ATI) [ 0 20  8] -> [14  9 21] (ÑJU)',
      'Bloque 4 (CAX) [ 2  0 24] -> [ 1 23  3] (BWD)',
      'Texto cifrado      : GEBODMÑJUBWD',
      'Recuperado exacto  : INFORMATICAX (verificado)',
    ],
  },
  {
    id: 'error',
    label: 'Clave inválida (det=3)',
    command: 'python -c "from Hill import inversa_modular; inversa_modular(K_bad)"',
    status: 'error',
    lines: [
      'Caso A — Matriz singular [[1,2,3],[4,5,6],[7,8,9]]:',
      '  det(K) = 0 -> MCD(0, 27) = 27 != 1',
      '  ValueError: M no es invertible mod 27: MCD(0, 27) != 1',
      '',
      'Caso B — Múltiplo de 3 [[3,0,0],[0,1,0],[0,0,1]]:',
      '  det(K) = 3 -> MCD(3, 27) = 3 != 1',
      '  ValueError: M no es invertible mod 27: MCD(3, 27) != 1',
    ],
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
