export interface CodeAnnotation {
  step: number;
  title: string;
  lines: [number, number]; // 1-indexed inclusive range
  accent: 'cobalt' | 'emerald' | 'amber' | 'violet' | 'crimson';
  explanation: string;
  badge: string;
}

export const HILL_CORE_CODE = `ALFABETO = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ"  # A=0 ... Ñ=14 ... Z=26
MOD = 27                                   # Anillo Z_27
BLOQUE = 3                                 # Orden matricial 3x3

def determinante_sarrus(M):
    a, b, c = M[0]
    d, e, f = M[1]
    g, h, i = M[2]
    return int(a*e*i + b*f*g + c*d*h
             - c*e*g - a*f*h - b*d*i)

def matriz_cofactores(M):
    cof = np.zeros((3, 3), dtype=int)
    for i in range(3):
        for j in range(3):
            menor = np.delete(np.delete(M, i, 0), j, 1)
            det_m = menor[0,0]*menor[1,1] - menor[0,1]*menor[1,0]
            cof[i, j] = ((-1) ** (i + j)) * det_m
    return cof % MOD

def inversa_modular(M):
    det = determinante_sarrus(M) % MOD
    if gcd(det, MOD) != 1:
        raise ValueError(f"MCD({det}, 27) != 1")
    inv_det = pow(det, -1, MOD)  # Euclides extendido
    adjunta = matriz_cofactores(M).T
    return (inv_det * adjunta) % MOD, det, inv_det`;

export const HILL_CORE_ANNOTATIONS: CodeAnnotation[] = [
  {
    step: 0,
    title: 'Constantes del Anillo ℤ₂₇',
    lines: [1, 3],
    accent: 'amber',
    badge: 'Alfabeto Español',
    explanation:
      'Fija las 27 letras incluida la Ñ en posición 14, el módulo 27 y el tamaño de bloque 3 para operar vectores columna de orden 3×1.',
  },
  {
    step: 1,
    title: 'Determinante entero sin coma flotante',
    lines: [5, 10],
    accent: 'cobalt',
    badge: 'Sarrus Exacto',
    explanation:
      'Evita np.linalg.det() (que trabaja en ℝ y acumula errores decimales) calculando la regla de Sarrus con enteros exactos de Python.',
  },
  {
    step: 2,
    title: 'Submatrices 2×2 y patrón de signos',
    lines: [12, 19],
    accent: 'violet',
    badge: 'Cofactores',
    explanation:
      'np.delete elimina dinámicamente la fila i y columna j, multiplica por (-1)**(i+j) y lleva cada negativo al rango [0, 26] con % MOD.',
  },
  {
    step: 3,
    title: 'Validación MCD e inverso modular nativo',
    lines: [21, 27],
    accent: 'emerald',
    badge: 'K⁻¹ mod 27',
    explanation:
      'Rechaza múltiplos de 3 con ValueError, obtiene 8⁻¹ ≡ 17 mediante pow(det, -1, 27) (Euclides extendido) y transpone con .T.',
  },
];

export const HILL_BLOCKS_CODE = `def rellenar_bloque(vector):
    # Completa con "X" (24) hasta múltiplo de 3
    faltan = (-len(vector)) % BLOQUE
    if faltan:
        pad = np.full(faltan, ALFABETO.index("X"))
        vector = np.concatenate([vector, pad])
    return vector

def cifrar_bloque(M, P):
    return (M @ P) % MOD        # C ≡ K · P (mod 27)

def descifrar_bloque(M_inv, C):
    return (M_inv @ C) % MOD    # P ≡ K⁻¹ · C (mod 27)

def verificar_identidad(M, M_inv):
    prod = (M @ M_inv) % MOD
    return np.array_equal(prod, np.eye(3, dtype=int))`;

export const HILL_BLOCKS_ANNOTATIONS: CodeAnnotation[] = [
  {
    step: 0,
    title: 'Relleno automático con "X"',
    lines: [1, 7],
    accent: 'amber',
    badge: 'Padding mod 3',
    explanation:
      'Si el texto no es múltiplo de 3 (ej. ANTHONY de 7 letras), calcula (-7) % 3 = 2 y agrega "XX" para formar bloques exactos de 3.',
  },
  {
    step: 1,
    title: 'Producto matricial modular con @',
    lines: [9, 13],
    accent: 'cobalt',
    badge: 'NumPy @',
    explanation:
      'El operador @ ejecuta el producto matricial exacto (3×3)·(3×1) en NumPy y aplica % 27 en una sola operación vectorizada.',
  },
  {
    step: 2,
    title: 'Auditoría de reversibilidad K · K⁻¹ ≡ I₃',
    lines: [15, 17],
    accent: 'emerald',
    badge: 'Prueba I₃',
    explanation:
      'Compara (M @ M_inv) % 27 contra la matriz identidad entera np.eye(3, dtype=int) garantizando descifrado sin pérdida.',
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
      '   Verificación K·K⁻¹ = I (mod 27): True ✔',
      '   ¡Desencriptación exitosa!',
    ],
  },
  {
    id: 'anthony',
    label: 'Traza "ANTHONY"',
    command: 'python "Encriptacion y Desencriptacion Hill Paso a Paso.py"',
    status: 'ok',
    lines: [
      '══ PASO 0: PREPARACIÓN DEL TEXTO ══',
      'Texto ingresado    : ANTHONY (longitud 7)',
      'Texto rellenado (X): ANTHONYXX (longitud 9)',
      '══ PASO 3: CIFRADO C = K · P (mod 27) ══',
      'P = [ 0 13 20] -> C = [ 5 26 19] (FZS)',
      'P = [ 7 15 13] -> C = [18 21 10] (RUK)',
      'P = [25 24 24] -> C = [11 16 12] (LPM)',
      'Texto cifrado      : FZSRUKLPM',
      'Texto recuperado   : ANTHONYXX ✔',
    ],
  },
  {
    id: 'informatica',
    label: 'Traza "INFORMATICA"',
    command: 'python "Menu descifrado y cifrado Hill.py" --texto INFORMATICA',
    status: 'ok',
    lines: [
      'Texto ingresado    : INFORMATICA (longitud 11)',
      'Relleno automático : INFORMATICAX (4 bloques × 3)',
      'Bloque 1 (INF) [ 8 13  5] -> [ 6  4  1] (GEB)',
      'Bloque 2 (ORM) [15 18 12] -> [15  3 12] (ODM)',
      'Bloque 3 (ATI) [ 0 20  8] -> [14  9 21] (ÑJU)',
      'Bloque 4 (CAX) [ 2  0 24] -> [ 1 23  3] (BWD)',
      'Texto cifrado      : GEBODMÑJUBWD',
      'Recuperado exacto  : INFORMATICAX ✔',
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
      '  ✘ ValueError: M no es invertible mod 27: MCD(0, 27) != 1',
      '',
      'Caso B — Múltiplo de 3 [[3,0,0],[0,1,0],[0,0,1]]:',
      '  det(K) = 3 -> MCD(3, 27) = 3 != 1',
      '  ✘ ValueError: M no es invertible mod 27: MCD(3, 27) != 1',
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
      'Muestra los 5 pasos completos en consola para cualquier texto con relleno automático (ej. «ANTHONY» → «ANTHONYXX»).',
  },
  {
    name: 'Menu descifrado y cifrado Hill.py',
    role: 'Interfaz interactiva',
    accent: 'violet' as const,
    summary:
      'Menú de consola de 4 opciones para cifrar, descifrar, auditar K / K⁻¹ y comparar contra un resultado esperado.',
  },
];
