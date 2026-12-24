# Cifrado de Hill en $\mathbb{Z}_{27}$ — Presentación Web Interactiva (UNSAAC 2026-II)

**Implementación Matricial del Cifrado de Hill para la Protección de Credenciales en Sistemas de Información**

Aplicación web de presentación en **35 pantallas fijas sin scroll** diseñada como alternativa superior a PowerPoint/Canva para la defensa académica del curso **Álgebra Lineal Computacional** — Escuela Profesional de Ingeniería Informática y de Sistemas, **Universidad Nacional de San Antonio Abad del Cusco (UNSAAC)**.

---

## Datos Académicos

| Campo | Detalle |
| --- | --- |
| **Universidad** | Universidad Nacional de San Antonio Abad del Cusco (UNSAAC) |
| **Facultad** | Facultad de Ingeniería Eléctrica, Electrónica, Informática y Mecánica |
| **Escuela Profesional** | Ingeniería Informática y de Sistemas |
| **Asignatura** | Álgebra Lineal Computacional |
| **Docente** | Elizabeth Carpio Joyas |
| **Ciclo Académico** | 2026-II (30 de octubre de 2026 — Cusco, Perú) |
| **Integrantes** | Luis Anthony Mamani Mescco · Pier Apolo Ninantay Gonzales · Sadhu Jeffrey Gonza Zapata · Fabrissio J. Chaman |

---

## Características Principales

- **35 Diapositivas Fijas sin Scroll (`100vw × 100dvh`):** Cada pantalla se adapta con precisión a escritorio, proyector 16:9 y móvil en horizontal sin desplazamiento vertical ni horizontal.
- **Modo Presentación Instantáneo (Botón Play):** Un control mínimo con icono **Play** en la parte superior activa la **Fullscreen API** del navegador y, en dispositivos móviles compatibles (Android), bloquea automáticamente la orientación en **horizontal (`landscape`)**. En iOS/Safari (donde el sistema restringe el bloqueo de orientación por JavaScript), muestra un aviso elegante para girar el teléfono.
- **Coreografía Paso a Paso por Diapositiva:** Hacer clic en la pantalla o presionar `→` / `Espacio` revela animadamente cada paso matemático o línea de código dentro de la diapositiva antes de avanzar a la siguiente lámina.
- **Animaciones Matemáticas Reales en $\mathbb{Z}_{27}$:**
  - Reloj interactivo de aritmética modular ($\mathbb{Z}_{12}$).
  - Mapa interactivo de los 27 elementos de $\mathbb{Z}_{27}$ (18 unidades invertibles vs. 9 múltiplos de 3 prohibidos).
  - Determinante animado por **Regla de Sarrus** y verificación por **Cofactores de Laplace** ($\det K = 8$).
  - Multiplicación fila × columna animada (`RED` → `XBL` y `XBL` → `RED`).
  - Explorador interactivo de los **9 cofactores** $C_{ij}$ y transposición a $\text{Adj}(K)$.
  - **Algoritmo de Euclides Extendido** ($8^{-1} \equiv 17 \pmod{27}$) y comprobación $K \cdot K^{-1} \equiv I_3$.
  - **Laboratorio Interactivo en Vivo:** Cifra y descifra cualquier texto (`RED`, `SOL`, `SISTEMA`, `CUSCO`, `INFORMATICA`, etc.) y permite editar la matriz $K$ en tiempo real validando $\text{MCD}(\det K, 27) = 1$.
  - **Recorrido Animado de Código Python (`Hill.py`):** Resaltado progresivo línea por línea y consola interactiva simulada con las evidencias del Anexo B.
  - **Demostración del Ataque de Texto Claro Conocido** ($K \equiv C' \cdot (P')^{-1} \pmod{27}$) y comparativa con **Argon2id** y **AES-256-GCM**.
- **Controles de Expositor:** Mapa visual de las 35 diapositivas (`G` / `Esc`), puntero láser virtual (`L`), salto directo de diapositiva (`Shift + →` / `Shift + ←`) y gestos táctiles (*swipe*) en móvil.
- **100% Frontend, Cero `.env`:** Toda la matemática entera modular se ejecuta localmente en el navegador; lista para probar en local y desplegar en **Vercel** sin configuración adicional.

---

## Arquitectura del Proyecto

```text
├── public/
│   └── assets/                  # Ilustraciones editoriales diurnas generadas con IA
│       ├── hero-banking-vault.png
│       ├── hill-1929-monograph.png
│       └── modern-security-shield.png
├── src/
│   ├── components/
│   │   ├── DeckShell.tsx        # Motor de presentación: viewport fijo, Fullscreen, rotación móvil, teclado, swipe, mapa y láser
│   │   ├── MathBlocks.tsx       # Componentes matemáticos reutilizables: matrices, vectores, bloques Z27, ecuaciones y chips
│   │   └── SlidePrimitives.tsx  # Cabecera editorial, separadores de sección y contenedores escalables sin scroll
│   ├── data/
│   │   └── pythonCode.ts        # Código fuente exacto de los 4 módulos Python (Anexo A) y trazas de consola (Anexo B)
│   ├── lib/
│   │   └── hillMath.ts          # Motor matemático exacto en enteros Z27 (Sarrus, cofactores, Euclides extendido, K⁻¹, cifrado/descifrado)
│   ├── slides/
│   │   ├── index.ts             # Registro ordenado de las 35 diapositivas con metadatos de sección y pasos
│   │   ├── SlidesIntro.tsx      # Diapositivas 01–06 (Carátula, Problemática, SQLi/Rainbow, César, Hill 1929, Objetivos)
│   │   ├── SlidesBackground.tsx # Diapositivas 07–09 (Antecedentes nacional e internacional)
│   │   ├── SlidesTheory.tsx     # Diapositivas 10–17 (Espacios vectoriales, Reloj mod 12, Congruencia, Z27, Inverso, Anillo vs Cuerpo, Teorema K⁻¹, Ejemplo 2×2)
│   │   ├── SlidesChallenge.tsx  # Diapositivas 18–22 (Escenario ERP/Cajero, Variables, Sarrus animado, Fase de Encriptación RED→XBL)
│   │   ├── SlidesDecryption.tsx # Diapositivas 23–27 (Flujo 7 pasos + Laplace, 9 Cofactores + Adjunta, Euclides Extendido + K⁻¹, K·K⁻¹=I₃, Recuperación RED y SOL)
│   │   ├── SlidesLabAndResults.tsx # Diapositivas 28–29 (Laboratorio interactivo en vivo + Biyectividad y Difusión Poligráfica)
│   │   ├── SlidesCode.tsx       # Diapositivas 30–32 (Arquitectura 4 módulos Python, Walkthrough animado de Hill.py y consola interactiva)
│   │   └── SlidesClosing.tsx    # Diapositivas 33–35 (Conclusiones, Ataque Texto Claro Conocido vs Argon2id/AES-256-GCM, Referencias APA 7 y Cierre)
│   ├── types/
│   │   └── presentation.ts      # Tipos TypeScript para slides, pasos y secciones
│   ├── App.tsx                  # Entrada principal de la aplicación
│   ├── index.css                # Sistema de tokens diurnos, tipografía y curvas de animación
│   └── main.tsx                 # Montaje React 19
├── index.html                   # Fuentes Google (Bricolage Grotesque, Source Sans 3, JetBrains Mono) y metadatos viewport
├── package.json                 # Scripts dev / build / preview (React 19 + Vite 6 + Tailwind v4 + Framer Motion)
├── vercel.json                  # Rewrites SPA para despliegue inmediato en Vercel
├── PRODUCT.md                   # Verdad de producto y requisitos académicos
└── DESIGN.md                    # Sistema de diseño documentado
```

---

## Instalación y Uso Local

No se requiere archivo `.env` ni servidor backend.

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo (expuesto también en red local para probar desde celular)
npm run dev

# 3. Compilar para producción
npm run build

# 4. Previsualizar compilación de producción
npm run preview
```

### Atajos de Teclado durante la Exposición

| Tecla / Gesto | Acción |
| --- | --- |
| `→` · `Espacio` · `Enter` · Clic en lienzo | Avanzar al siguiente paso animado (o siguiente diapositiva) |
| `←` · `Backspace` | Retroceder al paso anterior (o diapositiva anterior) |
| `Shift + →` / `Shift + ←` | Saltar directamente a la siguiente / anterior diapositiva completa |
| `F` o Botón **Play** superior | Iniciar / salir de pantalla completa (y rotar a horizontal en Android) |
| `G` o `Esc` | Abrir / cerrar vista general de las 35 diapositivas |
| `L` | Activar / desactivar puntero láser virtual |
| `Home` / `End` | Ir a la primera o última diapositiva |
| Deslizar (*swipe*) izq/der | Navegar en dispositivos táctiles |

---

## Despliegue en Vercel

1. Sube este repositorio a GitHub.
2. Importa el repositorio en [Vercel](https://vercel.com/).
3. Vercel detectará automáticamente **Vite**:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Variables de entorno:** Ninguna requerida.
4. Haz clic en **Deploy** y comparte el enlace público permanente.

---

## Licencia

Proyecto académico desarrollado por estudiantes de Ingeniería Informática y de Sistemas — **UNSAAC (2026-II)**.
