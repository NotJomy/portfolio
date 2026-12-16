---
name: "CV web · Jonathan Gaviria Ocampo"
description: "Estudio nocturno cálido: CV bilingüe de una página con bokeh WebGL, tipografía con carácter y versión impresa A4."
colors:
  ink-950: "#0d0a12"
  ink-900: "#141019"
  ink-850: "#191420"
  ink-800: "#1f1829"
  cream: "#f7efe6"
  cream-soft: "#dccfc2"
  muted: "#b3a399"
  honey: "#ffb86b"
  peach: "#ff8f73"
  mint: "#8fe0c8"
  violet: "#d79bff"
  surface: "rgba(30, 23, 40, 0.72)"
typography:
  display:
    fontFamily: "'Bricolage Grotesque', 'Manrope', system-ui, sans-serif"
    fontSize: "clamp(3.1rem, 8.8vw, 6.6rem)"
    fontWeight: 700
    lineHeight: 0.94
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "'Bricolage Grotesque', 'Manrope', system-ui, sans-serif"
    fontSize: "clamp(1.7rem, 3.4vw, 2.35rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "'Bricolage Grotesque', 'Manrope', system-ui, sans-serif"
    fontSize: "clamp(1.3rem, 2.2vw, 1.6rem)"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "'Bricolage Grotesque', 'Manrope', system-ui, sans-serif"
    fontSize: "clamp(1.22rem, 2.1vw, 1.62rem)"
    fontWeight: 400
    lineHeight: 1.52
    letterSpacing: "-0.01em"
  body:
    fontFamily: "'Manrope', system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "'Manrope', system-ui, sans-serif"
    fontSize: "0.76rem"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "0.14em"
rounded:
  xl: "30px"
  lg: "24px"
  md: "16px"
  mark: "18px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "20px"
  lg: "32px"
  xl: "clamp(40px, 6vw, 64px)"
components:
  button-primary:
    backgroundColor: "{colors.honey}"
    textColor: "#2a1608"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: "13px 22px"
  button-ghost:
    backgroundColor: "rgba(247, 239, 230, 0.04)"
    textColor: "{colors.cream}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: "13px 22px"
  button-pill:
    backgroundColor: "rgba(255, 184, 107, 0.12)"
    textColor: "{colors.honey}"
    rounded: "{rounded.pill}"
    padding: "8px 14px"
  chip:
    backgroundColor: "rgba(247, 239, 230, 0.055)"
    textColor: "{colors.cream-soft}"
    rounded: "{rounded.pill}"
    padding: "6px 12px"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.cream}"
    rounded: "{rounded.lg}"
    padding: "22px 24px"
  topbar:
    backgroundColor: "rgba(20, 16, 25, 0.66)"
    textColor: "{colors.cream}"
    rounded: "{rounded.pill}"
    padding: "8px 10px 8px 12px"
---

# Design System: CV web · Jonathan Gaviria Ocampo

## Overview

**Creative North Star: "Estudio nocturno cálido"**

La hoja de vida se lee como una mesa de trabajo junto a una ventana al anochecer: un fondo de ciruela casi negro, luces ámbar y durazno que flotan como ventanas lejanas, y una tipografía grande, amable y con carácter que hace que el nombre sea lo primero que se recuerda. El mundo es oscuro, pero no tecnológico: no hay neón azul, ni rejillas de tarjetas grises, ni brillos fríos. La calidez viene de la luz (miel, durazno) y de un contrapunto de menta reservado para el estado profesional y los idiomas.

El movimiento es parte de la atmósfera, no un espectáculo: un campo de luciérnagas WebGL derivando lentamente detrás del contenido, un intro de una sola vez con el nombre que emerge desde su propia línea y revelados suaves al bajar. Todo el contenido existe desde el primer render; las animaciones solo lo acompañan y desaparecen por completo con `prefers-reduced-motion`.

El papel es un modo de primera clase: la misma página se imprime en A4 claro, en dos páginas, sin fondo, sin granulación, sin animaciones y sin botones de interfaz. La versión impresa es la que se envía a una postulación; la web es la que se comparte por enlace.

**Key Characteristics:**
- Fondo ciruela-carbón con tres halos radiales cálidos fijos y un campo de bokeh Three.js.
- Nombre en Bricolage Grotesque que ocupa la primera pantalla; segunda línea en miel.
- Superficies de vidrio cálido con radio amplio, brillo interior y sombra profunda.
- Miel y durazno para la acción; menta solo para disponibilidad, idiomas y el punto final del progreso.
- Impresión A4 clara y legible como ciudadano de primera clase.

## Colors

Paleta de noche cálida: suelos ciruela, tinta crema para leer, luz de miel y durazno para actuar, menta como acento escaso.

### Primary
- **Miel de lámpara** (`#ffb86b`): color de la segunda línea del nombre, iconos, enlaces activos, etiquetas de grupo y acento del botón primario junto con el durazno. El chip activo de idioma y el botón primario usan un degradado de miel a durazno con texto `#2a1608`.
- **Durazno de ventana** (`#ff8f73`): extremo cálido de los degradados de acción y del punto de las viñetas de proyecto.

### Secondary
- **Menta de estado** (`#8fe0c8`): solo en la píldora de estado ("Graduado · diciembre 2026") y en la etiqueta "Proyecto en equipo", en el icono de las tarjetas de idioma y en el extremo frío de la barra de progreso. Nunca se usa como color de texto de cuerpo.

### Neutral
- **Ciruela tinta** (`#0d0a12`): suelo de la página y `theme-color`.
- **Ciruela profundo** (`#141019`), **ciruela medio** (`#191420`), **ciruela claro** (`#1f1829`): superficies de la barra superior, halos y tarjetas.
- **Vidrio cálido** (`rgba(30, 23, 40, 0.72)`): fondo de tarjetas translúcidas sobre el campo de bokeh.
- **Crema** (`#f7efe6`): títulos y texto principal sobre oscuro.
- **Crema suave** (`#dccfc2`): cuerpo de texto en tarjetas, botones fantasma y viñetas.
- **Malva apagado** (`#b3a399`): texto secundario, descripciones, navegación inactiva; contraste ≥ 4.5:1 sobre el suelo ciruela.

### Named Rules
**The One Warm Light Rule.** El acento cálido (miel → durazno) pertenece a lo que el visitante debe hacer o recordar: el apellido, la acción primaria, el PDF. La menta nunca compite con él.

**The Paper Is Light Rule.** En impresión los tokens oscuros desaparecen por completo: fondo blanco, tinta `#111`, azul `#1f4fa3` para acentos estructurales y grises `#ccc`/`#ddd` para bordes. Ningún color del mundo nocturno se imprime.

## Typography

**Display Font:** Bricolage Grotesque (variable 400–800, autoalojada en `/fonts`, subsets latin + latin-ext), con Manrope y system-ui como respaldo.
**Body Font:** Manrope (variable 400–800, autoalojada), con system-ui como respaldo.

Bricolage aporta el carácter: sus formas ligeramente irregulares hacen que un nombre largo se lea como un letrero de estudio, no como un CV corporativo. Manrope mantiene el cuerpo neutral y compacto para leer rápido en pantalla y en papel.

### Hierarchy
- **Display** (Bricolage 700, `clamp(3.1rem, 8.8vw, 6.6rem)`, 0.94, −0.035em): solo el nombre en el hero. "Jonathan" en crema; "Gaviria Ocampo" en miel, en una línea por palabra a ancho completo (tres líneas en escritorio y móvil).
- **Headline** (Bricolage 600, `clamp(1.7rem, 3.4vw, 2.35rem)`, 1.1, −0.025em): títulos de sección e "¿Hablamos?" del pie en tamaño `clamp(2.4rem, 6.4vw, 4.4rem)`.
- **Title** (Bricolage 600, `clamp(1.3rem, 2.2vw, 1.6rem)`, 1.25, −0.02em): institución, nombres de proyecto, estado de la ficha.
- **Lead** (Bricolage 400, `clamp(1.22rem, 2.1vw, 1.62rem)`, 1.52, máximo 68ch): párrafo de perfil; se lee como una entradilla, no como un muro de texto.
- **Body** (Manrope 400, 1rem, 1.65): descripciones de proyecto, viñetas (0.93rem, 1.6), texto del pie. Medida máxima 65–75ch.
- **Label** (Manrope 700, 0.76rem, 0.14em, mayúsculas): solo etiquetas de grupo de habilidades. No se usan eyebrows sobre los títulos de sección.

## Layout

- **Contenedor:** `.shell` centrado, `max-width: 1180px`, padding lateral de 24px (16px bajo 640px).
- **Barra superior:** píldora sticky a `top: 14px` (8px en móvil) con marca, navegación de cuatro anclas, conmutador ES/EN y botón "Ver CV en PDF" (abre el PDF estático en una pestaña nueva). Bajo 960px la navegación pasa a una segunda fila desplazable dentro de la barra y todos los objetivos táctiles alcanzan 44px de alto; bajo 1100px la marca queda solo con el monograma.
- **Hero:** dos columnas `minmax(0, 1.45fr) minmax(0, 0.85fr)` con separación `clamp(32px, 5vw, 72px)` y altura mínima `100svh − 96px`. Izquierda: estado, nombre, rol, línea de foco, dos acciones y contacto. Derecha: ficha académica de vidrio cálido. Bajo 960px pasa a una columna.
- **Ritmo de secciones:** cada sección abre con borde superior fino, `margin-top` y `padding-top` de `clamp(40px, 6vw, 64px)` / `clamp(34px, 5vw, 52px)`, `scroll-margin-top: 96px`. Cabecera con icono en cuadro de 46px y título; el cuerpo respira con `clamp(22px, 3vw, 32px)`.
- **Rejillas:** proyectos en una columna con viñetas en dos columnas (una bajo 760px); habilidades 2×2 (1 columna bajo 760px); perfil con los idiomas en columna lateral (apilados bajo 960px, idiomas en dos columnas y luego una bajo 640px).
- **Breakpoints:** 1100px (se oculta el texto de marca), 960px (navegación y hero), 760px (proyectos y habilidades), 640px (móvil), 560px y 430px (ajustes de educación y botones).
- **Impresión:** A4 vertical, márgenes `12mm`, una columna; hero compacto con la ficha en dos columnas, proyectos y habilidades en dos columnas, `break-inside: avoid` en tarjetas. Resultado verificado: 2 páginas.

## Elevation & Depth

La profundidad viene de la luz y del vidrio, no de sombras grises: cada tarjeta lleva un brillo interior en el borde superior, una sombra profunda difusa y un `backdrop-filter` suave que deja pasar el bokeh.

- **Fondo:** `body` con tres `radial-gradient` fijos (miel arriba a la derecha, malva a la izquierda, menta abajo), un canvas WebGL fijo con 150 puntos (70 en móvil) y DPR limitado a 1.6, un velo que oscurece hacia abajo y una capa de grano SVG al 5.5% de opacidad.
- **Vidrio:** tarjetas con `rgba(30, 23, 40, 0.72)`, borde `rgba(247, 239, 230, 0.10)`, `blur(12px)`; la ficha del hero y el CTA del pie usan degradados cálidos propios y `blur(16px)`.
- **Foco de luz:** la ficha del hero tiene un halo radial miel arriba a la derecha; el CTA del pie, un resplandor central miel. Las tarjetas de proyecto revelan un foco radial que sigue al puntero (`--mx`, `--my`).

**Shadow Vocabulary**
- `--shadow-card`: `inset 0 1px 0 rgba(255, 240, 220, 0.07), 0 24px 60px -32px rgba(0, 0, 0, 0.75)` — tarjetas de sección.
- Ficha del hero: `0 34px 80px -34px rgba(0, 0, 0, 0.85), 0 0 80px -30px rgba(255, 160, 96, 0.35)` — elevación principal.
- Botón primario: `0 14px 34px -14px rgba(255, 154, 114, 0.75)` en reposo; `0 18px 42px -14px rgba(255, 154, 114, 0.9)` en hover.
- Barra superior: `0 18px 50px -24px rgba(0, 0, 0, 0.8)`; al hacer scroll sube a `-24px / 0.9` y el fondo se opaca a `rgba(17, 13, 22, 0.88)`.

## Shapes

- **Radios:** 30px para la ficha del hero, tarjetas de proyecto y CTA del pie; 24px para educación, habilidades, idiomas y foco de proyecto; 18px para los cuadros de icono (marca, sección, proyecto); 16px para iconos pequeños; 999px para botones, chips, píldoras, barra superior y conmutador.
- **Bordes:** 1px translúcido crema al 10% en reposo; al 18% o miel al 28–50% en hover y estados activos.
- **Lenguaje formal:** todo es redondeado y suave; los únicos ángulos rectos son el grano, la barra de progreso de 3px y los pequeños rombos de las viñetas.
- **Iconografía:** SVG propios de trazo 1.7px con extremos redondeados (excepto el logo de GitHub, relleno). Nunca emojis ni caracteres Unicode como iconos.

## Components

**Buttons** — "Una acción, una luz". Píldoras con icono de 17px, `gap: 9px`, `padding: 13px 22px`, Manrope 600 0.95rem, `transition` de 0.25s.
- Primario (`.btn--primary`): degradado miel→durazno, texto `#2a1608`, sombra cálida; hover eleva 2px y aumenta el resplandor; active vuelve a 0.
- Fantasma (`.btn--ghost`): crema al 4% de fondo, borde translúcido; hover al 9% con borde miel al 45% y elevación de 2px.
- Píldora (`.btn--pill`): solo en la barra superior, fondo miel al 12%, texto miel, 0.8rem; es un enlace al PDF en pestaña nueva. Bajo 430px se oculta la etiqueta, queda el icono y el área táctil mínima es de 44px.
- Foco: `outline: 2px solid var(--honey)` con `outline-offset: 3px` en todos los elementos.

**Language switch** — Conmutador segmentado de dos botones (ES / EN) dentro de una cápsula con fondo crema al 6%; cada opción tiene `min-height: 34px` en escritorio y 44px en móvil, `aria-pressed` y etiqueta accesible ("Español (ES)", "English (EN)"). La opción activa toma el degradado cálido y texto oscuro.

**Topbar & navigation** — Píldora de vidrio con blur(18px), marca con monograma "JG" circular en degradado cálido, nombre y rol (hasta 320px de ancho); enlaces de 0.84rem que pasan de malva a crema en hover; el enlace activo (según ScrollTrigger al 40% del viewport) lleva un punto miel de 4px con resplandor y `aria-current="true"`. El hero y el pie no marcan ningún enlace. Un enlace de salto oculto hasta recibir foco es el primer elemento tabulable.

**Hero card (ficha académica)** — Tarjeta de vidrio cálido con degradado de ciruela a durazno oscuro; cabecera con monograma "JG" en cuadro de 54px y datos de la universidad; bloque destacado con semilla/icono de destello, estado y período; pie separado por línea con ubicación, la certificación de The University of Tokyo e idiomas. Flota ±9px en un ciclo de 3.8s cuando termina el intro.

**Section & SkillGroup** — Cabecera con icono en cuadro de 18px de radio y título Bricolage; cuerpo libre. Los grupos de habilidades son tarjetas de vidrio con etiqueta en mayúsculas miel y chips.

**Chips** — Cápsulas de 0.8rem, fondo crema al 5.5%, borde al 10%, texto crema suave; hover con fondo miel al 8% y borde miel al 40%.

**ProjectCard** — Tarjeta grande de 30px de radio con tres zonas: cabecera (marca de 54px con avión u tijeras, nombre, etiqueta "Proyecto en equipo", descripción de hasta 68ch y enlace "Ver repositorio" hacia el repositorio del proyecto), viñetas en dos columnas separadas por línea, y chips de tecnología. En punteros finos, el foco radial sigue al cursor y la tarjeta se inclina ±1.6° en X/Y con perspectiva de 1100px; al salir vuelve a plano en 0.7s. En táctil o con movimiento reducido no hay inclinación.

**Footer CTA** — Tarjeta de 30px de radio con resplandor miel central, título "¿Hablamos?" con el signo de interrogación en miel, subtítulo de 46ch, botones de correo y GitHub, y una franja inferior con copyright, nota técnica y "Volver arriba".

**Backdrop (Three.js)** — Canvas fijo `aria-hidden` detrás del contenido (`z-index: -3`). Shader propio de puntos suaves: halo `pow(smoothstep, 2.6)` + núcleo, mezcla aditiva, parpadeo por fase, deriva senoidal en los tres ejes y tamaño inverso a la profundidad. Paleta: miel, durazno, melocotón, crema, menta y violeta claro. Three.js se carga con `import()` dinámico en su propio chunk; si WebGL falla, el degradado CSS queda de fondo. Se pausa con `document.hidden`, y con `prefers-reduced-motion` pinta un único fotograma estático.

**Movimiento (GSAP + ScrollTrigger + ScrollToPlugin)** — Un solo momento firmado: el intro del hero (estado, máscara de línea del nombre, rol/acciones/contacto, ficha y sus ítems, 0.5–0.95s cada uno, `power3.out`/`power4.out`). Después: revelados `data-reveal` una sola vez al 88% del viewport, chips escalonados al 95%, barra de progreso `scaleX` con scrub, scroll suave a anclas (0.95s, `power3.inOut`), y un fundido corto de `main` al cambiar de idioma. Para `prefers-reduced-motion`, `gsap.matchMedia` no registra ninguna de estas animaciones y el CSS desactiva transiciones y animaciones decorativas.

## Do's and Don'ts

### Do:
- **Do** mantener el nombre como elemento más grande de la primera pantalla, con la segunda línea en `#ffb86b` sobre `#0d0a12`.
- **Do** usar `#ffb86b` y `#ff8f73` solo para acciones, foco, iconos y la luz del nombre; usar `#8fe0c8` con moderación (disponibilidad, idiomas).
- **Do** conservar `src/data/cv.js` como única fuente de verdad bilingüe; los textos de interfaz nuevos viven en `sections.es` / `sections.en`.
- **Do** dejar el contenido visible sin JavaScript y con `prefers-reduced-motion`; las animaciones son `gsap.from`/`fromTo` con `once: true` en revelados.
- **Do** verificar cada cambio visual con capturas a 1440×900 y 390×844 y con un PDF A4 de 2 páginas en ambos idiomas.
- **Do** usar las fuentes autoalojadas `/fonts/bricolage-grotesque-*.woff2` y `/fonts/manrope-*.woff2` con `font-display: swap`.

### Don't:
- **Don't** usar degradados en texto (`background-clip: text`), neón azul, glassmorphism frío ni tarjetas grises planas.
- **Don't** añadir eyebrows en mayúsculas sobre los títulos de sección ni iconos con emoji.
- **Don't** inventar métricas, logros, URLs o afirmaciones que no estén en `src/data/cv.js` o en el CV original.
- **Don't** usar barras de acento lateral en tarjetas ni hover que desplace el propio elemento en lugar de su contenido.
- **Don't** romper la paridad de impresión: sin `.backdrop`, `.grain`, barra superior, barra de progreso, acciones del hero ni CTA del pie en `@media print`; sin estados ocultos por animaciones.
- **Don't** subir el DPR del canvas por encima de 1.6 ni renderizar con la pestaña oculta.
