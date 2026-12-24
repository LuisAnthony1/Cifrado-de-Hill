# Cifrado de Hill en $\mathbb{Z}_{27}$ — Presentación Web Interactiva (UNSAAC 2026-II)

**Implementación Matricial del Cifrado de Hill para la Protección de Credenciales en Sistemas de Información**

Presentación web de **35 diapositivas fijas sin scroll** desarrollada en **React 19 + TypeScript + Tailwind CSS + Framer Motion** para la sustentación del trabajo final de **Álgebra Lineal Computacional** en la Escuela Profesional de Ingeniería Informática y de Sistemas de la **Universidad Nacional de San Antonio Abad del Cusco (UNSAAC)**.

Incluye el **informe académico completo (APA 7, 52 páginas)**, la **presentación exportada en PDF vectorial 16:9 (35 páginas idénticas 1 a 1)** y los **4 scripts originales de Python + NumPy**.

---

## Datos Académicos

| Campo | Detalle |
| --- | --- |
| **Universidad** | Universidad Nacional de San Antonio Abad del Cusco (UNSAAC) |
| **Facultad** | Facultad de Ingeniería Eléctrica, Electrónica, Informática y Mecánica |
| **Escuela Profesional** | Ingeniería Informática y de Sistemas |
| **Asignatura** | Álgebra Lineal Computacional |
| **Docente** | Elizabeth Carpio Joyas |
| **Ciclo Académico** | 2026-II · Diciembre del 2026 — Cusco, Perú |
| **Integrantes** | Luis Anthony Mamani Mescco · Pier Apolo Ninantay Gonzales · Sadhu Jeffrey Gonza Zapata · Fabrissio J. Chaman |

---

## Entregables Incluidos en el Repositorio

| Entregable | Ubicación | Descripción |
| --- | --- | --- |
| **Informe Final (PDF)** | [`public/docs/Informe_Cifrado_de_Hill_UNSAAC.pdf`](public/docs/Informe_Cifrado_de_Hill_UNSAAC.pdf) | Informe completo en normativa APA 7 (52 páginas, demostraciones, tablas y anexos de código) |
| **Presentación (PDF 16:9)** | [`public/docs/Presentacion_Cifrado_de_Hill_UNSAAC.pdf`](public/docs/Presentacion_Cifrado_de_Hill_UNSAAC.pdf) | Exportación vectorial exacta de las 35 diapositivas (`01 / 35` – `35 / 35`), descargable desde la diapositiva 35 |
| **Códigos Python (Anexo A)** | [`python/`](python/) | Los 4 módulos ejecutables en Python + NumPy para el anillo $\mathbb{Z}_{27}$ |
| **Presentación Web** | [`src/`](src/) | Aplicación estática 100% frontend (cero `.env`), lista para local y despliegue inmediato en Vercel |

---

## Características Principales

- **35 Diapositivas en Tema Claro (`1280 × 720` escalado sin scroll):** Diseño de alto contraste orientado a proyección en aula y pantallas táctiles, con numeración unificada **`01 / 35` a `35 / 35`** idéntica en web escritorio, móvil y PDF.
- **Modo Presentación en Escritorio (`▶ Empezar`):** Cápsula compacta en la esquina inferior izquierda para activar pantalla completa (`Fullscreen API`); desaparece durante la exposición y se sale con `Esc`.
- **Navegación Segura por Cuartos Laterales (`1/4 · 2/4 · 1/4`):** Solo los clics en el cuarto izquierdo (`< 25%`) retroceden y los del cuarto derecho (`> 75%`) avanzan; los `2/4` centrales ignoran clics para evitar saltos accidentales al señalar o interactuar.
- **Persistencia al Actualizar (`F5` / `Ctrl+R`):** Sincroniza silenciosamente la diapositiva y el sub-paso en la URL (`?s=N.K`) y `sessionStorage` para no perder el avance al recargar la página.
- **Lectura Vertical Continua en Móvil (`< 768px`):** Muestra las 35 pantallas completadas en orden vertical con separadores sutiles y numeración `01 / 35` – `35 / 35`, sin botones invasivos ni rotación forzada.
- **Animaciones Automáticas + Revelado Progresivo:** Las demostraciones visuales (portada, producto fila × columna, alfabeto $\mathbb{Z}_{27}$, mapa de residuos, transposición $\text{Cof}(K) \leftrightarrow \text{Adj}(K)$, verificación $K \cdot K^{-1} \equiv I_3$ y recorrido de `Hill.py`) ciclan automáticamente con opción de fijar manualmente cada estado; el clic se reserva para revelar contenido nuevo sin avanzar jamás de pantalla automáticamente.
- **Motor Matemático Exacto en Enteros $\mathbb{Z}_{27}$:**
  - Alfabeto español de 27 letras (`A = 0`, `Ñ = 14`, `Z = 26`) y clave $K = [[2,3,1],[1,1,2],[3,2,1]]$, $\det(K) = 8$, $8^{-1} \equiv 17 \pmod{27}$.
  - Regla de Sarrus con diagonales animadas, verificación por Laplace, cofactores 2×2, transposición física a $\text{Adj}(K)$, algoritmo de Euclides extendido y prueba $K \cdot K^{-1} \equiv I_3$.
  - **Laboratorio de Cifrado Hill (Slide 28):** Permite cifrar/descifrar cualquier palabra, editar $K$ y ver el diagnóstico matemático completo cuando $\text{MCD}(\det K, 27) \neq 1$ (matrices singulares o múltiplos de 3).
  - **Terminal Python (Slide 32):** Simula la salida exacta de los scripts del proyecto con cualquier texto ingresado y los casos de error `ValueError`.
- **100% Frontend, Cero `.env`:** Sin backend ni variables de entorno; funciona directo con `npm run dev` y despliega automáticamente en **Vercel**.

---

## Estructura de las 35 Diapositivas

| Diapositivas | Bloque | Contenido |
| --- | --- | --- |
| **01** | Carátula | Portada UNSAAC, integrantes, docente, fecha (`Diciembre del 2026`), matriz animada y accesos (`Informe`, `Python`, `Repositorio`) |
| **02 – 06** | Introducción y Objetivos | ¿Por qué este tema?, ciberseguridad (SQLi y tablas arcoíris), Cifrado César interactivo, Cifrado de Hill (1929), objetivos general y específicos |
| **07 – 09** | Antecedentes | Evolución histórica de estudios previos (1929–2026), antecedente nacional (Herrera Damiani, 2014) e internacional (Eisenberg, 2001) |
| **10 – 17** | Marco Teórico | Espacios vectoriales y matrices, reloj modular $\mathbb{Z}_{12}$, congruencia y negativos, alfabeto $\mathbb{Z}_{27}$, inverso multiplicativo, anillo vs. cuerpo, teorema de la inversa y ejemplo 2×2 `ALGEBRA` |
| **18 – 20** | Reto Matemático | Escenario ERP/cajeros, variables del modelo, pregunta central y validación de $K$ por Regla de Sarrus ($\det K = 8$) |
| **21 – 22** | Encriptación Matemática | Fase de encriptación y desarrollo fila por fila `RED → XBL` |
| **23 – 27** | Desencriptación Matemática | Flujo en 7 pasos y Laplace, cofactores y adjunta, Euclides extendido ($8^{-1}\equiv 17$) y $K^{-1}$, verificación $K \cdot K^{-1} \equiv I_3$, recuperación `XBL → RED` y `NCQ → SOL` |
| **28 – 29** | Laboratorio y Resultados | Laboratorio Hill en $\mathbb{Z}_{27}$, biyectividad sobre $27^3 = 19\,683$ bloques y difusión poligráfica |
| **30 – 32** | Código Python | Arquitectura de 4 módulos + Tabla B1, recorrido de `Hill.py` (1/2) y bloques + Terminal (2/2) |
| **33 – 35** | Cierre y Referencias | Conclusiones, ataque de texto claro conocido vs. Argon2id / AES-256-GCM, Referencias con enlaces directos y descarga PDF |

---

## Códigos Python Incluidos (`python/`)

Los **4 scripts originales en Python + NumPy** del Anexo A se encuentran listos para ejecutarse:

| Archivo | Función |
| --- | --- |
| [`python/Hill.py`](python/Hill.py) | Librería base en $\mathbb{Z}_{27}$: alfabeto con `Ñ`, relleno con `X`, Sarrus entero, cofactores, adjunta, inversa modular y cifrado/descifrado por bloques |
| [`python/Encriptacion y Desencriptacion Hill.py`](python/Encriptacion%20y%20Desencriptacion%20Hill.py) | Prueba directa del reto (`RED` → `XBL` → `RED`) y validación $K \cdot K^{-1} \equiv I_3$ |
| [`python/Encriptacion y Desencriptacion Hill Paso a Paso.py`](python/Encriptacion%20y%20Desencriptacion%20Hill%20Paso%20a%20Paso.py) | Traza paso a paso en consola (Pasos 0 al 5) para cualquier texto |
| [`python/Menu desifrado y cifrado Hill.py`](python/Menu%20desifrado%20y%20cifrado%20Hill.py) | Menú interactivo de consola con 4 opciones y comprobación contra resultado esperado |

```bash
pip install numpy
python "python/Encriptacion y Desencriptacion Hill.py"
```

---

## Arquitectura del Proyecto

```text
├── python/                          # 4 scripts originales en Python + NumPy (Anexo A)
│   ├── Hill.py
│   ├── Encriptacion y Desencriptacion Hill.py
│   ├── Encriptacion y Desencriptacion Hill Paso a Paso.py
│   └── Menu desifrado y cifrado Hill.py
├── public/
│   ├── docs/                        # Documentos oficiales servidos por la web
│   │   ├── Informe_Cifrado_de_Hill_UNSAAC.pdf
│   │   └── Presentacion_Cifrado_de_Hill_UNSAAC.pdf
│   └── assets/                      # Escudos UNSAAC/EPISI, og-preview e ilustraciones
├── scripts/
│   └── export-pdf.cjs               # Exportador reproducible del PDF vectorial 35 págs. 16:9
├── src/
│   ├── components/
│   │   ├── DeckShell.tsx            # Motor del deck: 16:9, Fullscreen, cuartos de clic, persistencia URL, móvil y modo ?print=1
│   │   ├── MathBlocks.tsx           # Matrices, vectores columna, fórmulas y contenedores revelables
│   │   ├── MathMotion.tsx           # Animaciones de producto fila×columna, Sarrus SVG y transposición física
│   │   ├── PythonSyntax.tsx         # Coloreado sintáctico de Python (tema claro)
│   │   └── SlidePrimitives.tsx      # Cabeceras limpias, separadores y barra de controles inferior
│   ├── data/
│   │   └── pythonCode.ts            # Fragmentos de los 4 módulos Python y simulador exacto de consola
│   ├── hooks/
│   │   └── useAutoCycle.ts          # Bucles automáticos tipo GIF con pausa manual y soporte estático móvil/PDF
│   ├── lib/
│   │   └── hillMath.ts              # Álgebra lineal entera modular exacta en Z27 y diagnóstico de claves inválidas
│   ├── slides/                      # Las 35 diapositivas agrupadas por bloque temático
│   │   ├── index.ts
│   │   ├── SlidesIntro.tsx          # 01–06
│   │   ├── SlidesBackground.tsx     # 07–09
│   │   ├── SlidesTheory.tsx         # 10–17
│   │   ├── SlidesChallenge.tsx      # 18–22
│   │   ├── SlidesDecryption.tsx     # 23–27
│   │   ├── SlidesLabAndResults.tsx  # 28–29
│   │   ├── SlidesCode.tsx           # 30–32
│   │   └── SlidesClosing.tsx        # 33–35
│   ├── types/
│   │   └── presentation.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html                       # Favicon UNSAAC, metadatos Open Graph y Google Fonts
├── package.json                     # React 19 + Vite 6 + Tailwind CSS v4 + Framer Motion
└── vercel.json                      # Configuración SPA para Vercel
```

---

## Instalación y Uso Local

No se requiere archivo `.env` ni servidor backend.

```bash
# 1. Instalar dependencias
npm install

# 2. Ejecutar en desarrollo local
npm run dev

# 3. Compilar para producción
npm run build

# 4. Previsualizar compilación de producción (puerto 4173)
npm run preview
```

### Regenerar el PDF de 35 Diapositivas (opcional)

Si se edita alguna diapositiva, se puede regenerar el PDF 16:9 exacto con `npm run preview` activo:

```bash
npm run build
node scripts/export-pdf.cjs
npm run build
```

### Controles y Atajos durante la Exposición (Escritorio)

| Control / Tecla | Acción |
| --- | --- |
| **Cápsula `▶ Empezar`** (abajo izq.) o `F` | Entrar en pantalla completa (`Esc` para salir) |
| **Clic en 1/4 derecho** · `→` · `Espacio` · `Enter` | Avanzar paso o diapositiva |
| **Clic en 1/4 izquierdo** · `←` · `Backspace` | Retroceder paso o diapositiva |
| **Clic en 2/4 centrales** | Zona neutra (no cambia de diapositiva) |
| `Shift + →` / `Shift + ←` | Saltar directamente a la diapositiva siguiente / anterior |
| `G` o contador **`01/35`** (abajo der.) | Abrir / cerrar índice visual de las 35 diapositivas |
| `L` o botón de mira (abajo der.) | Activar / desactivar puntero láser virtual |
| `Home` / `End` | Ir a la primera o última diapositiva |

---

## Despliegue en Vercel

1. Importar el repositorio [`LuisAnthony1/Cifrado-de-Hill`](https://github.com/LuisAnthony1/Cifrado-de-Hill) en [Vercel](https://vercel.com/).
2. Configuración automática de **Vite**:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Variables de entorno:** Ninguna.
3. Hacer clic en **Deploy**.

---

## Licencia

Trabajo académico desarrollado por estudiantes de la Escuela Profesional de Ingeniería Informática y de Sistemas — **UNSAAC (Ciclo 2026-II)**.
