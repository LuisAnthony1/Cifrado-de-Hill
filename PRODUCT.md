# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React + Vite + TypeScript + Tailwind CSS + Framer Motion (100% frontend, sin variables de entorno `.env`, prueba local con `npm run dev` y despliegue directo en Vercel).

## Users

- **Expositores (estudiantes de Ingeniería Informática y de Sistemas — UNSAAC, ciclo 2026-II):** Luis Anthony Mamani Mescco, Pier Apolo Ninantay Gonzales, Sadhu Jeffrey Gonza Zapata y Fabrissio J. Chaman. Presentan su investigación de Álgebra Lineal Computacional en aula (proyector o pantalla grande) y también comparten el enlace para consulta o exposición desde celular.
- **Evaluadora y audiencia académica:** Docente Elizabeth Carpio Joyas y compañeros de la Facultad de Ingeniería Eléctrica, Electrónica, Informática y Mecánica (UNSAAC), quienes evalúan el rigor matemático, el desarrollo paso a paso, el contraste computacional y la defensa individual conforme a la rúbrica oficial (20 puntos).

## Product Purpose

Entregar una presentación web interactiva tipo diapositivas (35 pantallas fijas sin scroll vertical ni horizontal) sobre la *Implementación Matricial del Cifrado de Hill para la Protección de Credenciales en Sistemas de Información* (anillo $\mathbb{Z}_{27}$ con matriz clave $3\times 3$ en escenario ERP bancario / cajeros automáticos). Busca superar a Canva y PowerPoint mediante animaciones matemáticas paso a paso, explicaciones animadas del código Python, laboratorios interactivos en vivo y permanencia perpetua en la web.

## Positioning

A diferencia de una presentación estática (PPTX/Canva), cada diapositiva es un escenario matemático vivo: el cálculo matricial en $\mathbb{Z}_{27}$, la validación de invertibilidad, el cifrado/descifrado del PIN `RED`, la difusión poligráfica, el ataque de texto claro conocido y la lectura guiada del código Python se demuestran en tiempo real dentro del propio deck, sin salir a herramientas externas.

## Operating Context

- Exposición en vivo desde laptop/proyector mediante clic en pantalla o teclas de dirección (`←`, `→`, `Espacio`), activable en pantalla completa desde un botón discreto tipo icono `Play` en la parte superior.
- Visualización en dispositivos móviles al abrir el enlace desplegado en Vercel: al pulsar el botón `Play` intenta entrar en pantalla completa y bloquear la orientación en horizontal (`landscape`) automáticamente en navegadores compatibles (Android), con aviso elegante para girar el teléfono en iOS/Safari.
- Despliegue estático directo en GitHub + Vercel sin backend ni archivo `.env`.

## Capabilities and Constraints

- **Viewport fijo sin scroll:** `100vw` × `100dvh` (`overflow: hidden`) en cada una de las 35 diapositivas; cero desplazamiento vertical u horizontal.
- **Control de presentación:** Botón compacto solo icono `Play` arriba para iniciar en pantalla completa; clic en canvas y flechas del teclado para navegar diapositivas y sub-pasos internos; gestos táctiles (*swipe*) en móvil; índice/mapa rápido de diapositivas y modo puntero láser opcional.
- **Contenido fiel a la rúbrica y fuentes:** Cubre las 11 secciones de `ESTRUCTURA DEL TRABAJO.pdf` y los cálculos exactos del informe y PPTX corregidos (alfabeto español de 27 letras con `Ñ = 14`, clave $K = [[2,3,1],[1,1,2],[3,2,1]]$, $\det K = 8$, $8^{-1} \equiv 17 \pmod{27}$, `RED` $\leftrightarrow$ `XBL`, `SOL` $\leftrightarrow$ `NCQ`, `ANTHONY` $\to$ `ANTHONYXX` $\to$ `FZSRUKLPM`, ataque $K \equiv C' \cdot (P')^{-1}$, Argon2id y AES-256-GCM).
- **Sin backend ni `.env`:** Toda la aritmética modular $\mathbb{Z}_{27}$ y simulación de consola Python corren localmente en el navegador en TypeScript exacto con enteros.
- **Activos multimedia:** Ilustraciones conceptuales (escenario bancario/cajero, criptografía histórica, seguridad moderna) generadas localmente con IA e integradas en `public/assets/`.

## Brand Commitments

- **Tema claro obligatorio (solicitado explícitamente por el usuario):** A diferencia de las diapositivas previas de fondo oscuro, esta web debe diseñarse en **tema claro** con tonalidades agradables y armónicas de alto contraste pensadas para legibilidad en aula y pantalla.
- **Identidad institucional UNSAAC:** Universidad Nacional de San Antonio Abad del Cusco — Facultad de Ingeniería Eléctrica, Electrónica, Informática y Mecánica — Escuela Profesional de Ingeniería Informática y de Sistemas — Ciclo 2026-II (30 de octubre de 2026).

## Evidence on Hand

- `C:\Users\USER\Downloads\ESTRUCTURA DEL TRABAJO.pdf` (rúbrica oficial de 8 criterios / 20 puntos y 11 secciones obligatorias).
- `C:\Users\USER\Downloads\Informe_Cifrado_de_Hill_UNSAAC (Corregido).docx` (informe académico completo con tablas 1–11, demostraciones en $\mathbb{Z}_{27}$, ataque de texto claro conocido, referencias APA 7ma edición y anexos A y B de Python).
- `C:\Users\USER\Downloads\Presentacion_Cifrado_de_Hill_UNSAAC_Corregida.pptx` (34 diapositivas corregidas con los 4 integrantes y código Python estructurado).
- `C:\Users\USER\Downloads\Presentación Seguridad Digital Moderno Azul y Verde.pdf` (versión previa del equipo en tema oscuro usada como referencia de origen y contraste).

## Product Principles

1. **Rigor matemático exacto sin atajos:** Todos los cálculos, residuos mod 27, cofactores, adjunta, inverso modular y trazas coinciden al 100% con el informe manual y el código Python.
2. **Escenario vivo, no lámina estática:** Cada diapositiva usa pasos revelados progresivamente o controles interactivos en vivo para explicar un concepto a la vez con máxima claridad.
3. **Interfaz silenciosa:** Los controles del reproductor (Play, progreso, índice, láser) se apartan del protagonismo para que las matrices, los vectores y las demostraciones dominen la pantalla.
4. **Legibilidad de aula en tema claro:** Contraste alto, tipografía matemática y tabular precisa, jerarquía limpia y cero saturación visual.

## Accessibility & Inclusion

- Soporte completo de navegación por teclado (`ArrowRight`, `ArrowLeft`, `Space`, `Home`, `End`, `F` pantalla completa, `G` vista general, `L` puntero láser).
- Respeto a `prefers-reduced-motion` manteniendo transiciones suaves de opacidad sin desplazamientos bruscos.
- Alto contraste en tema claro (texto ≥ 4.5:1) y soporte responsivo para escritorio, proyector 16:9 y móvil en orientación horizontal.
