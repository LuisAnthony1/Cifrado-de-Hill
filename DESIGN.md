---
name: Taller Criptográfico Diurno — Cifrado de Hill UNSAAC
description: Sistema de diseño diurno de precisión suizo-académica para presentaciones interactivas de Álgebra Lineal Computacional en ℤ₂₇.
colors:
  canvas-alabaster: "#F6F8FB"
  surface-ceramic: "#FFFFFF"
  surface-subtle: "#EDF2F8"
  ink-obsidian: "#0F172A"
  ink-slate: "#475569"
  ink-muted: "#64748B"
  line-hairline: "#DCE3EE"
  cobalt-matrix: "#1D4ED8"
  cobalt-tint: "#EFF6FF"
  emerald-plain: "#047857"
  emerald-tint: "#ECFDF5"
  amber-cipher: "#B45309"
  amber-tint: "#FFFBEB"
  crimson-alert: "#BE123C"
  crimson-tint: "#FFF1F2"
  violet-inverse: "#5B21B6"
  violet-tint: "#F5F3FF"
typography:
  display:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "3.375rem"
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "2rem"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
  math:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0em"
rounded:
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  pill: "9999px"
spacing:
  xs: "6px"
  sm: "12px"
  md: "20px"
  lg: "32px"
  xl: "48px"
components:
  play-trigger:
    backgroundColor: "{colors.cobalt-matrix}"
    textColor: "{colors.surface-ceramic}"
    rounded: "{rounded.pill}"
    width: "32px"
    height: "32px"
  matrix-cell:
    backgroundColor: "{colors.cobalt-tint}"
    textColor: "{colors.ink-obsidian}"
    rounded: "{rounded.sm}"
    width: "40px"
    height: "40px"
  surface-panel:
    backgroundColor: "{colors.surface-ceramic}"
    textColor: "{colors.ink-obsidian}"
    rounded: "{rounded.lg}"
    padding: "20px"
  formula-banner:
    backgroundColor: "{colors.cobalt-tint}"
    textColor: "{colors.cobalt-matrix}"
    rounded: "{rounded.md}"
    padding: "12px 20px"
---

# Design System: Taller Criptográfico Diurno — Cifrado de Hill UNSAAC

## Overview

**Creative North Star: "Taller Criptográfico Diurno"**

Una superficie de exhibición matemática luminosa que combina la disciplina tipográfica de los catálogos suizos con la claridad auditada de un cuaderno de álgebra lineal proyectado en aula. El sistema rechaza deliberadamente las diapositivas oscuras con encabezados neón (su versión previa) y las láminas corporativas estáticas de viñetas: aquí el lienzo diurno retrocede para que las matrices, los vectores columna, los relojes modulares y el código Python cobren vida paso a paso.

**Key Characteristics:**
- Lienzo alabastro luminoso (`#F6F8FB`) optimizado para proyectores académicos y pantallas móviles sin fatiga visual.
- Codificación cromática estricta por función algebraica que se mantiene idéntica a lo largo de las 35 pantallas.
- Escenario fijo proporcional 16:9 (`1280 × 720`) con escalado fluido y cero scroll en cualquier dispositivo.
- Animaciones hardware-accelerated de respuesta inmediata (`cubic-bezier(0.23, 1, 0.32, 1)`) y retroalimentación táctil `scale(0.96)`.

## Colors

Cada color tiene un significado matemático inmutable; ningún acento se usa de forma decorativa arbitraria.

### Primary
- **Cobalt Matrix** (`#1D4ED8`) con velo **Cobalt Tint** (`#EFF6FF`): Representa la matriz clave $K$, las transformaciones lineales y la acción principal del reproductor (botón Play superior y barra de progreso).

### Secondary
- **Emerald Plain** (`#047857`) con velo **Emerald Tint** (`#ECFDF5`): Representa el texto claro $P$, el PIN `"RED"`, los 18 elementos coprimos de $\mathbb{Z}_{27}$ ($\text{MCD}=1$) y toda verificación exitosa ($K\cdot K^{-1}\equiv I_3$).
- **Amber Cipher** (`#B45309`) con velo **Amber Tint** (`#FFFBEB`): Representa el texto cifrado $C$ (`"XBL"`), los residuos del anillo $\mathbb{Z}_{27}$, la letra `Ñ = 14` y el relleno automático `X`.

### Tertiary
- **Violet Inverse** (`#5B21B6`) con velo **Violet Tint** (`#F5F3FF`): Representa la matriz inversa modular $K^{-1}$, los cofactores, la adjunta y los estándares modernos de producción (Argon2id / AES-256-GCM).
- **Crimson Alert** (`#BE123C`) con velo **Crimson Tint** (`#FFF1F2`): Reservado exclusivamente para vulnerabilidades (SQLi, ataque de texto claro conocido), los 9 múltiplos de 3 sin inverso y errores controlados `ValueError`.

### Neutral
- **Canvas Alabaster** (`#F6F8FB`): Fondo panorámico principal libre de ruido visual.
- **Surface Ceramic** (`#FFFFFF`): Tarjetas de escenario matemático, tablas y bloques de código.
- **Surface Subtle** (`#EDF2F8`): Encabezados de tablas y zonas secundarias.
- **Ink Obsidian** (`#0F172A`), **Ink Slate** (`#475569`) e **Ink Muted** (`#64748B`): Jerarquía de texto de alto contraste ($\ge 4.5:1$).
- **Line Hairline** (`#DCE3EE`): Bordes de precisión de 1px.

### Named Rules
**The Semantic Algebra Rule.** Un color nunca cambia de significado entre diapositivas: verde siempre es texto claro o validez modular, azul siempre es $K$, ámbar siempre es texto cifrado o residuo mod 27, violeta siempre es $K^{-1}$ y carmesí siempre señala riesgo o invalidez.

## Typography

**Display Font:** `Bricolage Grotesque` (fallback `system-ui, sans-serif`)
**Body Font:** `Source Sans 3` (fallback `system-ui, sans-serif`)
**Math & Code Font:** `JetBrains Mono` con `font-variant-numeric: tabular-nums`

**Character:** Empareja la presencia contemporánea y expresiva de `Bricolage Grotesque` en titulares con la claridad editorial de `Source Sans 3` para lectura de aula y la alineación estricta tabular de `JetBrains Mono` en matrices, residuos y código Python.

### Hierarchy
- **Display** (800, `54px–58px`, line-height `1.04`, tracking `-0.03em`): Carátula UNSAAC y separadores de sección.
- **Headline** (700, `32px`, line-height `1.12`, tracking `-0.025em`): Título principal de cada diapositiva sin kickers previos.
- **Body** (400–600, `14px–17px`, line-height `1.55`, máx. `75–82ch`): Explicaciones matemáticas, antecedentes y conclusiones.
- **Math / Code** (600–700, `11.2px–24px`, `tabular-nums`): Exclusivo para matrices, vectores, congruencias y scripts de `Hill.py`.

### Named Rules
**The Tabular Integrity Rule.** Ninguna matriz, tabla de residuos o bloque de código usa cifras proporcionales; toda alineación numérica usa `tabular-nums`, y los bloques de código Python desactivan ligaduras (`font-variant-ligatures: none`) para mostrar sintaxis exacta (`!=`, `->`).

## Layout

Escenario fijo 16:9 (`1280 × 720`) escalado proporcionalmente (`min(vw / 1280, vh / 720)`) dentro de un contenedor `100vw × 100dvh` con `overflow: hidden`. En dispositivos móviles en orientación vertical (`vh > vw && vw < 768px`), presenta una portada móvil nativa de lectura cómoda que invita a iniciar en pantalla completa horizontal (rotación automática en Android y guía de giro en iOS). Las grillas internas utilizan una cuadrícula de 12 columnas con márgenes exteriores generosos (`px-12 pt-11 pb-8`) y divisores hairline de 1px.

## Elevation & Depth

Profundidad física sutil mediante capas tonales (alabastro `#F6F8FB` → cerámica `#FFFFFF`) combinadas con sombras ambientales de desplazamiento suave, nunca halos neón ni sombras sólidas duras.

### Shadow Vocabulary
- **Surface Card** (`0 2px 10px -2px rgba(15, 23, 42, 0.05), 0 1px 2px rgba(15, 23, 42, 0.03)`): Contenedores informativos y tablas.
- **Surface Elevated** (`0 12px 32px -8px rgba(15, 23, 42, 0.08), 0 2px 6px -1px rgba(15, 23, 42, 0.04)`): Escenarios matemáticos interactivos, laboratorio vivo y consola Python.

## Shapes

Geometría limpia de radios calibrados: `8px` para celdas matriciales, `12px` para fórmulas y botones de filtro, `16px–24px` para tarjetas y paneles, y `9999px` (cápsula) para el botón superior Play y los indicadores de diapositiva.

## Components

### Buttons (Play Trigger & Controls)
- **Shape:** Círculo perfecto (`9999px`, `32px × 32px`) para el botón superior Play; píldoras compactas para filtros de paso.
- **Primary:** Relleno `#1D4ED8` con icono blanco; al presionar aplica `transform: scale(0.96)` en `150ms cubic-bezier(0.23, 1, 0.32, 1)`.
- **Presenter Micro-bar:** Esquina inferior derecha con opacidad reducida (`0.25–0.70`) que sube a `1.0` al acercar el cursor.

### Matrix & Vector Blocks (`MatrixGrid`, `VectorColumn`)
- **Structure:** Corchetes matemáticos vectoriales a izquierda y derecha rodeando celdas cuadradas `shrink-0` con soporte de resaltado por fila, columna, tachado de menores y clic interactivo.

### Code Walkthrough Sheet
- **Behavior:** Lámina de código diurna sobre blanco puro con barrido animado de resaltador (`opacity` + `translateX(3px)`) sincronizado con tarjetas explicativas interactivas.

## Do's and Don'ts

### Do:
- **Do** mantener siempre el lienzo fijo sin scroll (`100vw × 100dvh`) y las 35 diapositivas centradas dentro del escenario proporcional 16:9.
- **Do** respetar la codificación semántica de los cinco colores algebraicos y animar únicamente `transform` y `opacity`.
- **Do** proteger todo control interactivo interno con `data-interactive="true"` para que interactuar no avance la diapositiva.

### Don't:
- **Don't** añadir fondos oscuros, texto con degradados, bordes decorativos en un solo costado ni kickers en mayúsculas sobre encabezados.
- **Don't** animar entradas desde `scale(0)` ni usar curvas `ease-in` en elementos interactivos.
- **Don't** sustituir cálculos exactos de enteros módulo 27 por aproximaciones de punto flotante.
