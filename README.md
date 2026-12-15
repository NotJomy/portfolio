# CV web · Jonathan Gaviria Ocampo

Hoja de vida bilingüe (ES / EN) de una sola página, con un mundo visual propio —"estudio nocturno cálido"—, fondo WebGL de luces suaves, animaciones GSAP y una versión impresa clara en A4 (dos páginas).

## Stack

- **React 18 + Vite 5** (JavaScript, `.jsx`).
- **GSAP** (`ScrollTrigger`, `ScrollToPlugin`) para el intro del hero, los revelados al hacer scroll, la marquesina de intereses y el desplazamiento suave entre secciones.
- **Three.js** cargado de forma diferida (`import()` dinámico) para el campo de bokeh del fondo; si WebGL no está disponible, queda el degradado CSS.
- **Fuentes autoalojadas** en `public/fonts/` (Bricolage Grotesque para títulos y Manrope para texto, subsets latin + latin-ext). Sin peticiones a terceros.
- **CSS propio** con tokens en `src/index.css`, sin framework de estilos.

## Requisitos

- Node.js 18 o superior
- npm

## Uso

```bash
npm install
npm run dev
```

El servidor de desarrollo se abre en `http://localhost:5173`.

## Compilar para producción

```bash
npm run build
npm run preview
```

Los archivos estáticos quedan en `dist/`. Three.js se separa en su propio chunk y solo se descarga después de la primera pintura.

## Editar el contenido

Todo el texto del CV está centralizado en [`src/data/cv.js`](src/data/cv.js). Ahí puedes actualizar el perfil, la educación, los proyectos, las habilidades, los intereses y los idiomas sin tocar los componentes. Los textos de interfaz (navegación, botones, llamada final) también viven allí, en `sections.es` y `sections.en`.

El contenido es bilingüe (español e inglés). Los hechos compartidos —nombre, contacto, tecnologías, instituciones— se escriben una sola vez; solo los textos que cambian de idioma se guardan por locale:

```js
role: { es: "Estudiante de Ingeniería…", en: "Systems and Computer Engineering Student" }
```

## Idioma

El conmutador ES / EN está en la barra superior. La preferencia se guarda en `localStorage` (`cv-lang`) y el idioma activo queda en la URL, así puedes compartir la versión en inglés directamente:

```
https://tu-dominio/?lang=en
```

Sin parámetro, la página abre en español (o en el último idioma guardado en ese navegador).

## Exportar a PDF

Usa el botón **Descargar PDF** de la barra superior o `Ctrl+P` / `Cmd+P`. La hoja de estilos incluye una versión clara optimizada para A4 con márgenes de 12 mm: oculta el fondo, el grano, la navegación y las llamadas a la acción, y reorganiza el contenido en dos páginas. Se imprime el idioma que esté activo. En el diálogo del navegador elige "Guardar como PDF" y activa "Gráficos de fondo" si quieres conservar los bordes y fondos suaves de las tarjetas.

## Accesibilidad y movimiento

- El fondo WebGL es decorativo (`aria-hidden`) y se pausa cuando la pestaña no está visible.
- Con `prefers-reduced-motion: reduce` no se registra ninguna animación GSAP: el hero se muestra completo, el canvas pinta un solo fotograma y la marquesina se convierte en una lista estática.
- El idioma activo, el idioma de la página y la etiqueta del conmutador se actualizan con `aria-pressed`, `aria-current` y `lang`.
- Contraste de texto ≥ 4.5:1, foco visible en miel y tamaños de toque de al menos 34–44 px.

## Estructura

```
src/
├─ main.jsx
├─ App.jsx                 composición, estado de idioma y coreografía GSAP
├─ index.css               tokens, componentes, responsive, reduced-motion e impresión
├─ data/
│  └─ cv.js                contenido bilingüe y textos de interfaz
└─ components/
   ├─ Backdrop.jsx         escena Three.js (bokeh con parallax de puntero)
   ├─ Header.jsx           barra superior en píldora
   ├─ LanguageSwitch.jsx   conmutador ES / EN
   ├─ Marquee.jsx          cinta de áreas de interés
   ├─ ProjectCard.jsx      tarjeta de proyecto con foco e inclinación
   ├─ Section.jsx          cabecera + cuerpo de sección
   ├─ SkillGroup.jsx       grupo de habilidades
   └─ Icons.jsx            iconografía SVG propia
public/
└─ fonts/                  Bricolage Grotesque + Manrope (woff2)
DESIGN.md                  sistema visual (tokens, componentes, reglas)
PRODUCT.md                 propósito, usuarios y principios del producto
```

## Documentación de diseño

- [`DESIGN.md`](DESIGN.md): sistema visual completo (tokens, tipografía, profundidad, componentes y reglas de uso).
- [`PRODUCT.md`](PRODUCT.md): verdad del producto, públicos y principios.
