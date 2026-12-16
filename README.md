# CV web · Jonathan Gaviria Ocampo

Hoja de vida bilingüe (ES / EN) de una sola página, con un mundo visual propio —"estudio nocturno cálido"—, fondo WebGL de luces suaves, animaciones GSAP y una versión impresa clara en A4 (dos páginas).

## Stack

- **React 18 + Vite 5** (JavaScript, `.jsx`).
- **GSAP** (`ScrollTrigger`, `ScrollToPlugin`) para el intro del hero, los revelados al hacer scroll y el desplazamiento suave entre secciones.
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

Todo el texto del CV está centralizado en [`src/data/cv.js`](src/data/cv.js). Ahí puedes actualizar el perfil, la educación, los proyectos, las habilidades y los idiomas sin tocar los componentes. Los textos de interfaz (navegación, botones, llamada final) también viven allí, en `sections.es` y `sections.en`.

El contenido es bilingüe (español e inglés). Los hechos compartidos —nombre, contacto, tecnologías, instituciones— se escriben una sola vez; solo los textos que cambian de idioma se guardan por locale:

```js
role: { es: "Ingeniero en Sistemas y Computación", en: "Systems and Computer Engineering Graduate" }
```

## Idioma

El conmutador ES / EN está en la barra superior. La preferencia se guarda en `localStorage` (`cv-lang`) y el idioma activo queda en la URL, así puedes compartir la versión en inglés directamente:

```
https://tu-dominio/?lang=en
```

Sin parámetro, la página abre en español (o en el último idioma guardado en ese navegador).

## CV en PDF e impresión

El botón **Ver CV en PDF** de la barra superior abre en una pestaña nueva el PDF estático del idioma activo:

- `public/cv/CV_Jonathan_Gaviria_ES.pdf` (español)
- `public/cv/CV_Jonathan_Gaviria_EN.pdf` (inglés)

Para actualizar el CV, reemplaza esos dos archivos; las rutas viven en `profile.cv` dentro de `src/data/cv.js`.

La página también incluye una hoja de estilos de impresión clara optimizada para A4 con márgenes de 12 mm (útil con `Ctrl+P` / `Cmd+P`): oculta el fondo, el grano, la navegación y las llamadas a la acción, y reorganiza el contenido en dos páginas. Se imprime el idioma que esté activo. En el diálogo del navegador elige "Guardar como PDF" y activa "Gráficos de fondo" si quieres conservar los bordes y fondos suaves de las tarjetas.

## Accesibilidad y movimiento

- El fondo WebGL es decorativo (`aria-hidden`) y se pausa cuando la pestaña no está visible.
- Con `prefers-reduced-motion: reduce` no se registra ninguna animación GSAP: el hero se muestra completo y el canvas pinta un solo fotograma.
- El idioma activo, el idioma de la página y la etiqueta del conmutador se actualizan con `aria-pressed`, `aria-current` y `lang`.
- Un enlace "Saltar al contenido" es el primer elemento tabulable y mueve el foco a `<main>`.
- En móvil la navegación de secciones pasa a una segunda fila desplazable dentro de la barra superior, y los controles táctiles miden al menos 44 px de alto.
- Contraste de texto ≥ 4.5:1 y foco visible en miel.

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
   ├─ Header.jsx           barra superior en píldora (navegación, idioma y CV en PDF)
   ├─ LanguageSwitch.jsx   conmutador ES / EN
   ├─ ProjectCard.jsx      tarjeta de proyecto con foco e inclinación
   ├─ Section.jsx          cabecera + cuerpo de sección
   ├─ SkillGroup.jsx       grupo de habilidades
   └─ Icons.jsx            iconografía SVG propia
public/
├─ cv/                     CV en PDF (ES y EN)
├─ fonts/                  Bricolage Grotesque + Manrope (woff2)
├─ og-cover.png            imagen de vista previa 1200×630 para compartir enlaces
└─ favicon.svg
DESIGN.md                  sistema visual (tokens, componentes, reglas)
PRODUCT.md                 propósito, usuarios y principios del producto
```

## Documentación de diseño

- [`DESIGN.md`](DESIGN.md): sistema visual completo (tokens, tipografía, profundidad, componentes y reglas de uso).
- [`PRODUCT.md`](PRODUCT.md): verdad del producto, públicos y principios.
