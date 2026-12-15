# CV web · Jonathan Gaviria Ocampo

Hoja de vida de una sola página construida con React + Vite, tema oscuro y estilos de impresión para exportar a PDF.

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

Los archivos estáticos quedan en `dist/`.

## Editar el contenido

Todo el texto del CV está centralizado en [`src/data/cv.js`](src/data/cv.js). Ahí puedes actualizar el perfil, la educación, los proyectos, las habilidades, los intereses y los idiomas sin tocar los componentes.

El contenido es bilingüe (español e inglés). Los hechos compartidos —nombre, contacto, tecnologías, instituciones— se escriben una sola vez; solo los textos que cambian de idioma se guardan por locale:

```js
role: { es: "Estudiante de Ingeniería…", en: "Systems and Computer Engineering Student" }
```

## Idioma

El conmutador ES / EN está en la esquina superior del encabezado. La preferencia se guarda en el navegador y el idioma activo queda en la URL, así puedes compartir la versión en inglés directamente:

```
https://tu-dominio/?lang=en
```

Sin parámetro, la página abre en español.

## Exportar a PDF

Abre el sitio en el navegador y usa `Ctrl+P` (o `Cmd+P`). La hoja de estilos incluye una versión clara optimizada para A4, sin los colores del tema oscuro. Se imprime el idioma que esté activo.

## Estructura

```
src/
├── main.jsx
├── App.jsx
├── index.css
├── data/cv.js
└── components/
    ├── Header.jsx
    ├── LanguageSwitch.jsx
    ├── Section.jsx
    ├── ProjectCard.jsx
    ├── SkillGroup.jsx
    └── Icons.jsx
```
