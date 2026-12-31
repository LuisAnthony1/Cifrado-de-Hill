export interface AnnotatedLineNote {
  line: number;
  text: string;
}

export interface AnnotatedFunctionBlock {
  num: number;
  title: string;
  summary: string;
  startLine: number;
  endLine: number;
  accent: 'cobalt' | 'emerald' | 'amber' | 'violet';
  lineNotes: AnnotatedLineNote[];
}

export interface FullAnnotatedScript {
  id: 'hill' | 'min' | 'step' | 'menu';
  anexo: string;
  filename: string;
  shortTitle: string;
  subtitle: string;
  code: string;
  blocks: AnnotatedFunctionBlock[];
}

export const FULL_ANNOTATED_SCRIPTS: FullAnnotatedScript[] = [
  {
    id: 'hill',
    anexo: 'Anexo A.1 · Figura A1',
    filename: 'Hill.py',
    shortTitle: 'Hill.py (138 líneas)',
    subtitle: 'Módulo principal: alfabeto ℤ₂₇, Sarrus, cofactores, inversa modular y cifrado/descifrado por bloques.',
    code: `from math import gcd
import numpy as np

ALFABETO = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ"    # A=0 ... Z=26
MOD = 27                                    # Módulo Z27
BLOQUE = 3                                  # Tamaño de bloque


def texto_a_vector(texto):
    # Texto -> vector numérico
    texto = texto.upper().replace(" ", "")
    for c in texto:
        if c not in ALFABETO:
            raise ValueError(f"El carácter '{c}' no pertenece al alfabeto Z27.")
    return np.array([ALFABETO.index(c) for c in texto], dtype=int)


def vector_a_texto(vector):
    # Vector numérico -> texto
    return "".join(ALFABETO[int(v) % MOD] for v in vector)


def rellenar_bloque(vector):
    # Rellena con 'X' hasta múltiplo de BLOQUE
    faltan = (-len(vector)) % BLOQUE
    if faltan:
        relleno = np.full(faltan, ALFABETO.index("X"), dtype=int)
        vector = np.concatenate([vector, relleno])
    return vector


def determinante_sarrus(M):
    # Determinante 3x3 por Sarrus
    a, b, c = M[0]
    d, e, f = M[1]
    g, h, i = M[2]
    return int(a*e*i + b*f*g + c*d*h - c*e*g - a*f*h - b*d*i)


def matriz_cofactores(M):
    # Matriz de cofactores (menores 2x2 con signo)
    cof = np.zeros((3, 3), dtype=int)
    for i in range(3):
        for j in range(3):
            menor = np.delete(np.delete(M, i, axis=0), j, axis=1)
            det_menor = menor[0, 0]*menor[1, 1] - menor[0, 1]*menor[1, 0]
            cof[i, j] = ((-1) ** (i + j)) * det_menor
    return cof % MOD


def inversa_modular(M, verbose=False):
    # M⁻¹ = (det M)⁻¹ · Adj(M)  mod 27
    det = determinante_sarrus(M) % MOD
    if gcd(det, MOD) != 1:
        raise ValueError(f"M no es invertible mod 27: MCD({det}, 27) != 1")
    inv_det = pow(det, -1, MOD)
    cof = matriz_cofactores(M)
    adjunta = cof.T
    M_inv = (inv_det * adjunta) % MOD
    if verbose:
        print("   Matriz de cofactores C:\\n", formatear_matriz(cof))
        print("   Matriz adjunta Adj(M) = C^T:\\n", formatear_matriz(adjunta))
        print(f"   det(M) mod 27 = {det}, inverso = {inv_det}")
    return M_inv, det, inv_det


def cifrar_bloque(M, P):
    # C = M · P  mod 27
    return (M @ P) % MOD


def descifrar_bloque(M_inv, C):
    # P = M⁻¹ · C  mod 27
    return (M_inv @ C) % MOD


def cifrar(M, vector, verbose=False):
    # Cifra por bloques
    res = []
    for ini in range(0, len(vector), BLOQUE):
        P = vector[ini:ini + BLOQUE]
        C = cifrar_bloque(M, P)
        if verbose:
            print(f"   P = {formatear_vector(P)}  ->  C = K·P = {formatear_vector(C)}")
        res.extend(C.tolist())
    return np.array(res, dtype=int)


def descifrar(M_inv, vector, verbose=False):
    # Descifra por bloques
    res = []
    for ini in range(0, len(vector), BLOQUE):
        C = vector[ini:ini + BLOQUE]
        P = descifrar_bloque(M_inv, C)
        if verbose:
            print(f"   C = {formatear_vector(C)}  ->  P = K⁻¹·C = {formatear_vector(P)}")
        res.extend(P.tolist())
    return np.array(res, dtype=int)


def formatear_matriz(M, ancho=4):
    # Matriz con columnas alineadas
    return "\\n".join(
        "[" + "".join(f"{int(v):>{ancho}}" for v in fila) + " ]"
        for fila in M
    )


def formatear_vector(v, ancho=4):
    # Vector alineado [ v1 v2 v3 ]
    return "[" + "".join(f"{int(x):>{ancho}}" for x in v) + " ]"


def separador(titulo=""):
    # Línea separadora con título
    print("\\n" + "═" * 70)
    if titulo:
        print(f"  {titulo}")
        print("═" * 70)


if __name__ == "__main__":
    K = np.array([[2, 3, 1],
                  [1, 1, 2],
                  [3, 2, 1]], dtype=int)
    texto = "SISTEMA"
    vector = rellenar_bloque(texto_a_vector(texto))
    K_inv, det, inv_det = inversa_modular(K)
    C = cifrar(K, vector)
    P = descifrar(K_inv, C)
    print("Texto original :", texto)
    print("Vector rellenado:", formatear_vector(vector))
    print("Matriz K:\\n", formatear_matriz(K))
    print(f"det(K) mod 27 = {det}, inverso = {inv_det}")
    print("Matriz K⁻¹:\\n", formatear_matriz(K_inv))
    print("Texto cifrado  :", vector_a_texto(C))
    print("Texto descifrado:", vector_a_texto(P))
    print("¿K·K⁻¹ = I?    :", np.array_equal((K @ K_inv) % MOD, np.eye(3, dtype=int)))`,
    blocks: [
      {
        num: 1,
        title: 'Constantes y módulos',
        summary: 'Importa librerías y define parámetros globales del cifrado.',
        startLine: 1,
        endLine: 6,
        accent: 'amber',
        lineNotes: [
          { line: 1, text: 'Importa la función máximo común divisor (gcd).' },
          { line: 2, text: 'Importa la librería NumPy para matrices y vectores.' },
          { line: 4, text: 'Define el alfabeto español de 27 letras (A=0, Ñ=14, Z=26).' },
          { line: 5, text: 'Define el módulo numérico 27.' },
          { line: 6, text: 'Define el tamaño de bloque igual a 3.' },
        ],
      },
      {
        num: 2,
        title: 'Conversión de texto a vector',
        summary: 'Convierte texto plano en un vector numérico en ℤ₂₇.',
        startLine: 9,
        endLine: 15,
        accent: 'violet',
        lineNotes: [
          { line: 11, text: 'Pasa el texto a mayúsculas y elimina espacios.' },
          { line: 12, text: 'Recorre cada carácter del texto.' },
          { line: 13, text: 'Verifica pertenencia al alfabeto ℤ₂₇.' },
          { line: 14, text: 'Lanza ValueError si hay caracteres inválidos.' },
          { line: 15, text: 'Devuelve el vector numérico de enteros.' },
        ],
      },
      {
        num: 3,
        title: 'Conversión de vector a texto',
        summary: 'Convierte un vector numérico en texto usando el alfabeto ℤ₂₇.',
        startLine: 18,
        endLine: 20,
        accent: 'emerald',
        lineNotes: [
          { line: 20, text: 'Une los caracteres correspondientes aplicando módulo 27.' },
        ],
      },
      {
        num: 4,
        title: 'Relleno de bloques',
        summary: 'Rellena el vector con la letra X hasta completar bloques de 3.',
        startLine: 23,
        endLine: 29,
        accent: 'amber',
        lineNotes: [
          { line: 25, text: 'Calcula cuántas letras faltan para múltiplo de 3.' },
          { line: 26, text: 'Verifica si hace falta agregar relleno.' },
          { line: 27, text: 'Crea el vector de relleno con el índice de "X" (24).' },
          { line: 28, text: 'Concatena el vector original y el relleno.' },
          { line: 29, text: 'Devuelve el vector ajustado.' },
        ],
      },
      {
        num: 5,
        title: 'Determinante Sarrus',
        summary: 'Calcula el determinante de una matriz 3×3 por la regla de Sarrus y devuelve un entero.',
        startLine: 32,
        endLine: 37,
        accent: 'cobalt',
        lineNotes: [
          { line: 34, text: 'Desempaqueta la primera fila (a, b, c).' },
          { line: 35, text: 'Desempaqueta la segunda fila (d, e, f).' },
          { line: 36, text: 'Desempaqueta la tercera fila (g, h, i).' },
          { line: 37, text: 'Calcula el determinante exacto en enteros aplicando Sarrus.' },
        ],
      },
      {
        num: 6,
        title: 'Matriz de cofactores',
        summary: 'Calcula la matriz de cofactores mediante menores 2×2 y devuelve el resultado módulo 27.',
        startLine: 40,
        endLine: 48,
        accent: 'violet',
        lineNotes: [
          { line: 42, text: 'Crea una matriz de ceros 3×3 de enteros.' },
          { line: 43, text: 'Recorre cada fila i.' },
          { line: 44, text: 'Recorre cada columna j.' },
          { line: 45, text: 'Elimina fila y columna actuales para obtener el menor 2×2.' },
          { line: 46, text: 'Calcula el determinante del menor 2×2.' },
          { line: 47, text: 'Aplica el signo alternado (−1)^(i+j) y guarda el cofactor.' },
          { line: 48, text: 'Devuelve la matriz de cofactores módulo 27.' },
        ],
      },
      {
        num: 7,
        title: 'Inversa modular',
        summary: 'Calcula K⁻¹ empleando la adjunta y el inverso modular del determinante.',
        startLine: 51,
        endLine: 64,
        accent: 'emerald',
        lineNotes: [
          { line: 53, text: 'Calcula el determinante módulo 27.' },
          { line: 54, text: 'Verifica si el determinante es coprimo con 27 (MCD = 1).' },
          { line: 55, text: 'Lanza ValueError si la matriz no es invertible.' },
          { line: 56, text: 'Calcula el inverso multiplicativo modular con pow(det, -1, 27).' },
          { line: 57, text: 'Obtiene la matriz de cofactores.' },
          { line: 58, text: 'Calcula la adjunta transponiendo cofactores (.T).' },
          { line: 59, text: 'Calcula la matriz inversa modular (inv_det * adjunta) % 27.' },
          { line: 60, text: 'Si verbose está activo, imprime cofactores, adjunta, det e inverso.' },
          { line: 64, text: 'Devuelve la tupla (M_inv, det, inv_det).' },
        ],
      },
      {
        num: 8,
        title: 'Cifrar bloque',
        summary: 'Multiplica la matriz clave por un vector columna 3×1 y aplica módulo 27.',
        startLine: 67,
        endLine: 69,
        accent: 'cobalt',
        lineNotes: [
          { line: 69, text: 'Multiplica matriz K y vector P aplicando módulo 27.' },
        ],
      },
      {
        num: 9,
        title: 'Descifrar bloque',
        summary: 'Multiplica la matriz inversa por un bloque cifrado y aplica módulo 27.',
        startLine: 72,
        endLine: 74,
        accent: 'violet',
        lineNotes: [
          { line: 74, text: 'Multiplica la inversa K⁻¹ y el bloque C aplicando módulo 27.' },
        ],
      },
      {
        num: 10,
        title: 'Cifrar vector completo',
        summary: 'Procesa un vector de cualquier longitud bloque por bloque (de 3 en 3).',
        startLine: 77,
        endLine: 86,
        accent: 'cobalt',
        lineNotes: [
          { line: 79, text: 'Inicializa la lista acumuladora de resultados.' },
          { line: 80, text: 'Recorre el vector en saltos de 3 elementos.' },
          { line: 81, text: 'Extrae el bloque actual P.' },
          { line: 82, text: 'Cifra el bloque actual con cifrar_bloque(M, P).' },
          { line: 83, text: 'Si verbose es True, imprime el proceso del bloque actual.' },
          { line: 85, text: 'Agrega el bloque cifrado a la lista resultado.' },
          { line: 86, text: 'Devuelve el resultado completo como arreglo de enteros.' },
        ],
      },
      {
        num: 11,
        title: 'Descifrar vector completo',
        summary: 'Procesa el vector cifrado por bloques para recuperar el vector original.',
        startLine: 89,
        endLine: 98,
        accent: 'emerald',
        lineNotes: [
          { line: 91, text: 'Inicializa la lista acumuladora de resultados.' },
          { line: 92, text: 'Recorre el vector cifrado en saltos de 3 elementos.' },
          { line: 93, text: 'Extrae el bloque cifrado actual C.' },
          { line: 94, text: 'Descifra el bloque con descifrar_bloque(M_inv, C).' },
          { line: 95, text: 'Si verbose es True, imprime el proceso de descifrado.' },
          { line: 97, text: 'Agrega el bloque recuperado a la lista resultado.' },
          { line: 98, text: 'Devuelve el vector descifrado como arreglo de enteros.' },
        ],
      },
      {
        num: 12,
        title: 'formatear_matriz',
        summary: 'Convierte una matriz en texto con filas y columnas alineadas.',
        startLine: 101,
        endLine: 106,
        accent: 'amber',
        lineNotes: [
          { line: 103, text: 'Une cada fila con saltos de línea.' },
          { line: 104, text: 'Alinea cada entero al ancho indicado dentro de corchetes.' },
          { line: 105, text: 'Recorre cada fila de la matriz M.' },
        ],
      },
      {
        num: 13,
        title: 'formatear_vector',
        summary: 'Convierte un vector numérico en texto alineado [ v1 v2 v3 ].',
        startLine: 109,
        endLine: 111,
        accent: 'amber',
        lineNotes: [
          { line: 111, text: 'Formatea cada elemento con ancho fijo y corchetes.' },
        ],
      },
      {
        num: 14,
        title: 'separador',
        summary: 'Imprime una línea divisoria en consola con un título opcional.',
        startLine: 114,
        endLine: 119,
        accent: 'amber',
        lineNotes: [
          { line: 116, text: 'Imprime salto y línea de 70 símbolos ═.' },
          { line: 117, text: 'Verifica si se proporcionó un título.' },
          { line: 118, text: 'Imprime el título y cierra con otra línea divisoria.' },
        ],
      },
      {
        num: 15,
        title: 'Ejecución principal (__main__)',
        summary: 'Ejecuta el flujo completo de Hill: define la clave, cifra, descifra y valida la identidad.',
        startLine: 122,
        endLine: 138,
        accent: 'emerald',
        lineNotes: [
          { line: 123, text: 'Define la matriz clave oficial K (3×3).' },
          { line: 126, text: 'Define el texto de prueba a procesar.' },
          { line: 127, text: 'Convierte el texto a vector numérico y aplica relleno X.' },
          { line: 128, text: 'Calcula K⁻¹, el determinante y su inverso modular.' },
          { line: 129, text: 'Cifra el vector numérico.' },
          { line: 130, text: 'Descifra el criptograma con K⁻¹.' },
          { line: 131, text: 'Imprime texto original, vector, matrices K y K⁻¹, cifrado y descifrado.' },
          { line: 138, text: 'Verifica que (K @ K_inv) % 27 sea la matriz identidad I₃.' },
        ],
      },
    ],
  },
  {
    id: 'min',
    anexo: 'Anexo A.2 · Figura A2',
    filename: 'Encriptacion y Desencriptacion Hill.py',
    shortTitle: 'Prueba RED (29 líneas)',
    subtitle: 'Verificación mínima del reto: cifra «RED» en «XBL», descifra con K⁻¹ y valida K · K⁻¹ ≡ I₃.',
    code: `import numpy as np
from Hill import (
    MOD,
    texto_a_vector, vector_a_texto,
    inversa_modular,
    cifrar, descifrar,
    formatear_matriz,
)

if __name__ == "__main__":
    PIN = "RED"
    K = np.array([[2, 3, 1],
                  [1, 1, 2],
                  [3, 2, 1]], dtype=int)

    K_inv, det, inv_det = inversa_modular(K)
    vector = texto_a_vector(PIN)
    C = cifrar(K, vector)
    P_rec = descifrar(K_inv, C)

    print("1. Texto original:", PIN, "->", vector.tolist())
    print("2. Matriz clave K:\\n", formatear_matriz(K))
    print(f"   det(K) mod 27 = {det} | inverso = {inv_det}")
    print("   Matriz inversa K⁻¹ (mod 27):\\n", formatear_matriz(K_inv))
    print("3. Texto cifrado:", vector_a_texto(C), "->", C.tolist())
    print("4. Desencriptación:", vector_a_texto(P_rec), "->", P_rec.tolist())
    print("   Verificación K·K⁻¹ = I (mod 27):",
          np.array_equal((K @ K_inv) % MOD, np.eye(3, dtype=int)))
    print("   ¡Desencriptación exitosa!" if vector_a_texto(P_rec) == PIN else "   ERROR")`,
    blocks: [
      {
        num: 1,
        title: 'Importaciones',
        summary: 'Importa NumPy y las funciones reutilizables desde el módulo Hill.',
        startLine: 1,
        endLine: 8,
        accent: 'cobalt',
        lineNotes: [
          { line: 1, text: 'Importa NumPy para el manejo de matrices.' },
          { line: 2, text: 'Importa constantes y funciones de cifrado/descifrado desde Hill.py.' },
        ],
      },
      {
        num: 2,
        title: 'Ejecución principal (Prueba RED)',
        summary: 'Define el PIN y la clave K, cifra, descifra y valida los resultados en consola.',
        startLine: 10,
        endLine: 29,
        accent: 'emerald',
        lineNotes: [
          { line: 11, text: 'Define el PIN secreto a cifrar ("RED").' },
          { line: 12, text: 'Define la matriz clave oficial K (3×3).' },
          { line: 16, text: 'Calcula K⁻¹, det(K) mod 27 y el inverso 8⁻¹ = 17.' },
          { line: 17, text: 'Convierte "RED" en el vector numérico [18, 4, 3].' },
          { line: 18, text: 'Cifra el vector usando K para obtener [24, 1, 11] ("XBL").' },
          { line: 19, text: 'Descifra el criptograma con K⁻¹ para recuperar [18, 4, 3].' },
          { line: 21, text: 'Imprime texto original, matriz K, det, inverso y matriz K⁻¹.' },
          { line: 25, text: 'Imprime texto cifrado y texto descifrado con sus vectores.' },
          { line: 27, text: 'Comprueba que (K @ K_inv) % 27 sea exactamente la identidad I₃.' },
          { line: 29, text: 'Emite confirmación de éxito si el texto recuperado coincide con PIN.' },
        ],
      },
    ],
  },
  {
    id: 'step',
    anexo: 'Anexo A.3 · Figura A3',
    filename: 'Encriptacion y Desencriptacion Hill Paso a Paso.py',
    shortTitle: 'Paso a Paso (74 líneas)',
    subtitle: 'Traza didáctica completa en consola (Pasos 0 al 5) para cualquier palabra o frase.',
    code: `from math import gcd
import numpy as np
from Hill import (
    MOD,
    texto_a_vector, vector_a_texto, rellenar_bloque,
    determinante_sarrus, inversa_modular,
    cifrar, descifrar,
    formatear_matriz, formatear_vector, separador,
)


def main():
    K = np.array([[2, 3, 1],
                  [1, 1, 2],
                  [3, 2, 1]], dtype=int)

    texto = input("Ingrese el texto a cifrar: ").strip()
    if not texto:
        print("No ingresó ningún texto. Saliendo.")
        return

    vector_original = texto_a_vector(texto)
    vector = rellenar_bloque(vector_original.copy())
    texto_preparado = vector_a_texto(vector)

    separador("PASO 0: PREPARACIÓN DEL TEXTO")
    print(f"  Texto ingresado       : {texto}")
    print(f"  Texto normalizado     : {texto.upper().replace(' ', '')}")
    print(f"  Texto rellenado (X)   : {texto_preparado}  (longitud {len(vector)})")
    print(f"  Vector numérico       : {formatear_vector(vector)}")

    separador("PASO 1: MATRIZ CLAVE K (3×3)")
    print(formatear_matriz(K))

    separador("PASO 2: DETERMINANTE E INVERSA MODULAR")
    det_bruto = determinante_sarrus(K)
    det = det_bruto % MOD
    print(f"  Determinante (Sarrus)    : det(K) = {det_bruto}")
    print(f"  Determinante mod 27      : {det}")
    print(f"  MCD({det}, 27)             : {gcd(det, MOD)}  -> invertible ✔")
    inv_det = pow(det, -1, MOD)
    print(f"  Inverso de {det} mod 27    : {inv_det}  (porque {det}·{inv_det} ≡ 1 mod 27)")

    K_inv, _, _ = inversa_modular(K, verbose=True)
    print("   Matriz inversa K⁻¹ (mod 27):\\n", formatear_matriz(K_inv))

    separador("PASO 3: CIFRADO  C = K · P  (mod 27)")
    print(f"  Vector a cifrar P = {formatear_vector(vector)}")
    C = cifrar(K, vector, verbose=True)
    texto_cifrado = vector_a_texto(C)
    print(f"\\n  Vector cifrado C      : {formatear_vector(C)}")
    print(f"  Texto cifrado         : {texto_cifrado}")

    separador("PASO 4: DESCIFRADO  P = K⁻¹ · C  (mod 27)")
    print(f"  Vector cifrado C = {formatear_vector(C)}")
    P_rec = descifrar(K_inv, C, verbose=True)
    texto_recuperado = vector_a_texto(P_rec)
    print(f"\\n  Vector recuperado     : {formatear_vector(P_rec)}")
    print(f"  Texto recuperado      : {texto_recuperado}")

    separador("PASO 5: VERIFICACIÓN")
    identidad = (K @ K_inv) % MOD
    print("  K · K⁻¹ (mod 27):\\n", formatear_matriz(identidad))
    print("  ¿Es la identidad?     :",
          np.array_equal(identidad, np.eye(3, dtype=int)))

    coincide = (texto_recuperado[:len(vector_original)] ==
                texto.upper().replace(" ", ""))
    print("  ¿Se recuperó el texto?:",
          "¡SÍ! ✔" if coincide else "NO ✘")


if __name__ == "__main__":
    main()`,
    blocks: [
      {
        num: 1,
        title: 'Importaciones',
        summary: 'Importa gcd, NumPy y todas las utilidades del módulo Hill.',
        startLine: 1,
        endLine: 9,
        accent: 'cobalt',
        lineNotes: [
          { line: 1, text: 'Importa máximo común divisor (gcd).' },
          { line: 2, text: 'Importa la librería NumPy.' },
          { line: 3, text: 'Importa constantes y funciones de cifrado, descifrado y formato.' },
        ],
      },
      {
        num: 2,
        title: 'Función principal y Paso 0 (Preparación)',
        summary: 'Define la matriz clave, lee el texto ingresado y lo normaliza/rellena con X.',
        startLine: 12,
        endLine: 30,
        accent: 'amber',
        lineNotes: [
          { line: 13, text: 'Define la matriz clave K de 3×3.' },
          { line: 17, text: 'Lee el texto ingresado por el usuario y elimina espacios extremos.' },
          { line: 18, text: 'Verifica si el texto está vacío y detiene la ejecución.' },
          { line: 22, text: 'Convierte el texto en vector numérico en ℤ₂₇.' },
          { line: 23, text: 'Rellena con "X" para completar bloques exactos de 3.' },
          { line: 26, text: 'Imprime el Paso 0 con texto normalizado, relleno y vector numérico.' },
        ],
      },
      {
        num: 3,
        title: 'Pasos 1 y 2 (Matriz K, Determinante e Inversa)',
        summary: 'Imprime K, calcula el determinante por Sarrus, comprueba coprimalidad y obtiene K⁻¹.',
        startLine: 32,
        endLine: 45,
        accent: 'violet',
        lineNotes: [
          { line: 33, text: 'Imprime la matriz clave K formateada.' },
          { line: 36, text: 'Calcula el determinante bruto mediante la regla de Sarrus.' },
          { line: 37, text: 'Aplica módulo 27 al determinante.' },
          { line: 40, text: 'Comprueba MCD(det, 27) = 1 para confirmar invertibilidad.' },
          { line: 41, text: 'Calcula el inverso modular del determinante con pow(det, -1, 27).' },
          { line: 44, text: 'Obtiene K⁻¹ mostrando cofactores y adjunta (verbose=True).' },
        ],
      },
      {
        num: 4,
        title: 'Pasos 3 y 4 (Cifrado y Descifrado)',
        summary: 'Cifra bloque por bloque con K y luego recupera el texto con K⁻¹.',
        startLine: 47,
        endLine: 59,
        accent: 'cobalt',
        lineNotes: [
          { line: 49, text: 'Ejecuta el cifrado bloque a bloque mostrando cada producto K·P.' },
          { line: 50, text: 'Convierte el vector cifrado C en cadena de texto.' },
          { line: 56, text: 'Ejecuta el descifrado bloque a bloque mostrando K⁻¹·C.' },
          { line: 57, text: 'Convierte el vector recuperado nuevamente a texto.' },
        ],
      },
      {
        num: 5,
        title: 'Paso 5 (Verificación final)',
        summary: 'Comprueba K · K⁻¹ ≡ I₃ y valida que el texto recuperado coincida con el original.',
        startLine: 61,
        endLine: 70,
        accent: 'emerald',
        lineNotes: [
          { line: 62, text: 'Multiplica K por K⁻¹ módulo 27.' },
          { line: 64, text: 'Evalúa con np.array_equal si resulta la matriz identidad I₃.' },
          { line: 67, text: 'Compara el texto recuperado (sin relleno X) contra el original.' },
          { line: 69, text: 'Imprime confirmación visual ¡SÍ! ✔ o NO ✘.' },
        ],
      },
      {
        num: 6,
        title: 'Punto de entrada',
        summary: 'Ejecuta main() únicamente cuando el script se corre directamente.',
        startLine: 73,
        endLine: 74,
        accent: 'amber',
        lineNotes: [
          { line: 73, text: 'Verifica si el archivo es el script principal.' },
          { line: 74, text: 'Invoca a main().' },
        ],
      },
    ],
  },
  {
    id: 'menu',
    anexo: 'Anexo A.4 · Figura A4',
    filename: 'Menu desifrado y cifrado Hill.py',
    shortTitle: 'Menú Consola (168 líneas)',
    subtitle: 'Interfaz interactiva con 4 opciones: cifrar, descifrar, mostrar K / K⁻¹ y comparar contra resultado esperado.',
    code: `import numpy as np
from Hill import (
    MOD,
    texto_a_vector, vector_a_texto, rellenar_bloque,
    inversa_modular,
    cifrar, descifrar,
    formatear_matriz, formatear_vector, separador,
)

K = np.array([[2, 3, 1],
              [1, 1, 2],
              [3, 2, 1]], dtype=int)


def menu():
    # Menú principal
    print("\\n" + "╔" + "═" * 68 + "╗")
    print("║" + " " * 15 + "CIFRADO DE HILL 3x3 — Z27" + " " * 28 + "║")
    print("╠" + "═" * 68 + "╣")
    print("║  1) Cifrar un texto" + " " * 48 + "║")
    print("║  2) Descifrar un texto" + " " * 44 + "║")
    print("║  3) Mostrar matriz K y su inversa K⁻¹" + " " * 29 + "║")
    print("║  4) Salir" + " " * 57 + "║")
    print("╚" + "═" * 68 + "╝")


def opcion_cifrar():
    # Opción 1: cifrar texto
    separador("OPCIÓN 1: CIFRAR TEXTO")
    texto = input("  Ingrese el texto a cifrar: ").strip()
    if not texto:
        print("  ⚠ No ingresó ningún texto.")
        return

    vector_orig = texto_a_vector(texto)
    vector = rellenar_bloque(vector_orig.copy())
    texto_norm = texto.upper().replace(" ", "")

    print(f"\\n  Texto normalizado     : {texto_norm}")
    print(f"  Texto rellenado (X)   : {vector_a_texto(vector)}")
    print(f"  Vector numérico       : {formatear_vector(vector)}")

    print("\\n  Matriz clave K:")
    print(formatear_matriz(K))

    try:
        K_inv, det, inv_det = inversa_modular(K)
    except ValueError as e:
        print(f"  ✘ {e}")
        return

    print(f"\\n  det(K) mod 27         : {det}")
    print(f"  Inverso de {det} mod 27   : {inv_det}")

    print("\\n  --- Proceso de cifrado (bloque a bloque) ---")
    C = cifrar(K, vector, verbose=True)
    texto_cifrado = vector_a_texto(C)

    print(f"\\n  Vector cifrado        : {formatear_vector(C)}")
    print(f"  ► TEXTO CIFRADO       : {texto_cifrado}")

    esperado = input(
        "\\n  (Opcional) Ingrese el texto cifrado ESPERADO para comparar "
        "(Enter para omitir): "
    ).strip().upper().replace(" ", "")

    if esperado:
        if esperado == texto_cifrado:
            print(f"  ✔ CORRECTO: coincide con el esperado '{esperado}'.")
        else:
            print(f"  ✘ DIFERENTE: obtenido '{texto_cifrado}' "
                  f"≠ esperado '{esperado}'.")


def opcion_descifrar():
    # Opción 2: descifrar texto
    separador("OPCIÓN 2: DESCIFRAR TEXTO")
    texto = input("  Ingrese el texto cifrado: ").strip()
    if not texto:
        print("  ⚠ No ingresó ningún texto.")
        return

    try:
        vector = texto_a_vector(texto)
    except ValueError as e:
        print(f"  ✘ {e}")
        return

    print(f"\\n  Texto normalizado     : {texto.upper().replace(' ', '')}")
    print(f"  Vector numérico       : {formatear_vector(vector)}")

    print("\\n  Matriz clave K:")
    print(formatear_matriz(K))

    try:
        K_inv, det, inv_det = inversa_modular(K, verbose=True)
    except ValueError as e:
        print(f"  ✘ {e}")
        return

    print("\\n  Matriz inversa K⁻¹ (mod 27):")
    print(formatear_matriz(K_inv))

    print("\\n  --- Proceso de descifrado (bloque a bloque) ---")
    P = descifrar(K_inv, vector, verbose=True)
    texto_descifrado = vector_a_texto(P)

    print(f"\\n  Vector descifrado     : {formatear_vector(P)}")
    print(f"  ► TEXTO DESCIFRADO    : {texto_descifrado}")

    esperado = input(
        "\\n  (Opcional) Ingrese el texto original ESPERADO para comparar "
        "(Enter para omitir): "
    ).strip().upper().replace(" ", "")

    if esperado:
        if texto_descifrado == esperado:
            print(f"  ✔ CORRECTO: coincide con el esperado '{esperado}'.")
        elif texto_descifrado.rstrip("X") == esperado.rstrip("X"):
            print(f"  ✔ CORRECTO (ignorando relleno 'X'): '{esperado}'.")
        else:
            print(f"  ✘ DIFERENTE: obtenido '{texto_descifrado}' "
                  f"≠ esperado '{esperado}'.")


def opcion_mostrar_matrices():
    # Opción 3: mostrar K y K⁻¹
    separador("OPCIÓN 3: MATRIZ CLAVE K Y SU INVERSA K⁻¹")
    print("  Matriz K:")
    print(formatear_matriz(K))

    try:
        K_inv, det, inv_det = inversa_modular(K, verbose=True)
    except ValueError as e:
        print(f"  ✘ {e}")
        return

    print("\\n  Matriz inversa K⁻¹ (mod 27):")
    print(formatear_matriz(K_inv))

    identidad = (K @ K_inv) % MOD
    print("\\n  Verificación K · K⁻¹ (mod 27):")
    print(formatear_matriz(identidad))
    print("  ¿Es la identidad?     :",
          "✔ SÍ" if np.array_equal(identidad, np.eye(3, dtype=int)) else "✘ NO")


def main():
    # Bucle del menú
    while True:
        menu()
        opcion = input("  Seleccione una opción (1-4): ").strip()

        if opcion == "1":
            opcion_cifrar()
        elif opcion == "2":
            opcion_descifrar()
        elif opcion == "3":
            opcion_mostrar_matrices()
        elif opcion == "4":
            print("\\n  ¡Hasta luego!\\n")
            break
        else:
            print("\\n  ⚠ Opción inválida. Intente nuevamente.")


if __name__ == "__main__":
    main()`,
    blocks: [
      {
        num: 1,
        title: 'Importaciones',
        summary: 'Importa NumPy y las funciones del módulo Hill.',
        startLine: 1,
        endLine: 8,
        accent: 'cobalt',
        lineNotes: [
          { line: 1, text: 'Importa NumPy para operaciones matriciales.' },
          { line: 2, text: 'Importa funciones de conversión, inversión, cifrado y formato.' },
        ],
      },
      {
        num: 2,
        title: 'Matriz clave K',
        summary: 'Define la matriz clave global de tamaño 3×3.',
        startLine: 10,
        endLine: 12,
        accent: 'amber',
        lineNotes: [
          { line: 10, text: 'Crea la matriz oficial K de enteros.' },
        ],
      },
      {
        num: 3,
        title: 'Función menu()',
        summary: 'Imprime en consola el cuadro del menú con las cuatro opciones.',
        startLine: 15,
        endLine: 24,
        accent: 'violet',
        lineNotes: [
          { line: 17, text: 'Imprime el marco superior y el título CIFRADO DE HILL 3x3 — Z27.' },
          { line: 20, text: 'Muestra las opciones 1 (Cifrar), 2 (Descifrar), 3 (Matrices) y 4 (Salir).' },
        ],
      },
      {
        num: 4,
        title: 'opcion_cifrar() — Entrada y cifrado',
        summary: 'Lee el texto, aplica relleno X, valida K con try/except y cifra bloque a bloque.',
        startLine: 27,
        endLine: 57,
        accent: 'emerald',
        lineNotes: [
          { line: 30, text: 'Solicita el texto por consola y valida que no esté vacío.' },
          { line: 35, text: 'Convierte a vector numérico y completa bloques de 3 con relleno X.' },
          { line: 46, text: 'Valida invertibilidad con inversa_modular(K) dentro de try/except.' },
          { line: 56, text: 'Cifra bloque a bloque con verbose=True y convierte a texto.' },
        ],
      },
      {
        num: 5,
        title: 'opcion_cifrar() — Resultado y comparación',
        summary: 'Muestra el texto cifrado y permite compararlo contra un resultado esperado.',
        startLine: 59,
        endLine: 72,
        accent: 'amber',
        lineNotes: [
          { line: 59, text: 'Imprime el vector cifrado y el criptograma resultante.' },
          { line: 62, text: 'Solicita opcionalmente un criptograma esperado para validar.' },
          { line: 67, text: 'Compara ambos valores e informa si coincide exactamente.' },
        ],
      },
      {
        num: 6,
        title: 'opcion_descifrar()',
        summary: 'Valida el criptograma, calcula K⁻¹, descifra por bloques y reconoce el relleno X.',
        startLine: 75,
        endLine: 123,
        accent: 'violet',
        lineNotes: [
          { line: 78, text: 'Lee el criptograma y controla errores de caracteres fuera de ℤ₂₇.' },
          { line: 96, text: 'Calcula K⁻¹ con detalle de cofactores y adjunta.' },
          { line: 105, text: 'Ejecuta descifrar(K_inv, vector, verbose=True) bloque a bloque.' },
          { line: 119, text: 'Compara contra el texto esperado reconociendo el relleno X con rstrip("X").' },
        ],
      },
      {
        num: 7,
        title: 'opcion_mostrar_matrices()',
        summary: 'Muestra K, calcula K⁻¹ y verifica que K · K⁻¹ ≡ I₃ (mod 27).',
        startLine: 126,
        endLine: 145,
        accent: 'cobalt',
        lineNotes: [
          { line: 129, text: 'Imprime la matriz clave K.' },
          { line: 132, text: 'Calcula e imprime K⁻¹ con su determinante e inverso.' },
          { line: 141, text: 'Multiplica (K @ K_inv) % 27 y comprueba si es la identidad I₃.' },
        ],
      },
      {
        num: 8,
        title: 'main() y punto de entrada',
        summary: 'Bucle while True que despacha cada opción del menú hasta elegir Salir (4).',
        startLine: 148,
        endLine: 168,
        accent: 'emerald',
        lineNotes: [
          { line: 150, text: 'Mantiene el menú activo hasta que el usuario selecciona 4.' },
          { line: 154, text: 'Despacha opciones 1, 2, 3, sale con break en 4 o avisa opción inválida.' },
          { line: 167, text: 'Punto de entrada estándar if __name__ == "__main__": main().' },
        ],
      },
    ],
  },
];
