---
version: 1
slug: "src-app-jsx"
primary_target: "src/App.jsx"
related_targets: []
---

# Surface brief: CV web de una página

- **Scope:** rediseño visual completo de la página única del CV (ES/EN, impresión A4). El contenido factual de `src/data/cv.js` y el comportamiento bilingüe se conservan.
- **Mode:** Experience
- **Audience:** reclutadores de prácticas, empresas en selección y visitantes desde GitHub/LinkedIn; leen rápido, a menudo desde el móvil.
- **Job:** que el perfil se entienda en 30 segundos, que la evidencia (VuelaVuela, TrimItApp) sea fácil de hallar y que contactar o descargar el PDF sea inmediato.
- **Proof:** repositorios públicos en github.com/NotJomy, formación UTP, proyectos y habilidades declaradas.
- **Constraints:** React 18 + Vite; una sola fuente de verdad en `src/data/cv.js`; PDF A4 claro en dos páginas; accesibilidad AA; `prefers-reduced-motion` con alternativa; sin inventar logros, métricas ni URLs.
- **Open decisions:** texto en inglés pendiente de revisión del autor; fecha de graduación futura.

## Direction contract

- **THESIS:** Un estudio cálido al anochecer: el CV se lee como una mesa de trabajo junto a la ventana, con luz ámbar, bokeh lento y tipografía con carácter; rechaza el CV oscuro tecnológico de neón azul y tarjetas grises planas.
- **OWN-WORLD:** Ciruela-carbón (#0d0a12, #1c1624) como suelo, crema (#f7efe6) para leer, miel (#ffb86b) y durazno (#ff8f73) como luz, menta (#8fe0c8) solo como contrapunto; Bricolage Grotesque para títulos y Manrope para texto; superficies de radio amplio con brillo interior cálido, grano sutil y resplandor de lámpara.
- **STORY:** Quien llega entiende nombre, rol y foco en la primera pantalla; baja y encuentra educación, dos proyectos con evidencia, habilidades, intereses e idiomas; termina con una invitación clara a escribir o descargar el PDF.
- **FIRST VIEWPORT:** Sobre un campo de luciérnagas WebGL, el nombre en dos líneas ocupa la izquierda (Bricolage 700, hasta ~6.4rem, segunda línea en miel), debajo el rol, dos acciones (Hablemos / Ver proyectos) y contacto; a la derecha, una ficha de vidrio cálido con universidad, semestre, período, ubicación e idiomas. Barra superior en píldora con navegación, conmutador ES/EN y Descargar PDF.
- **FORM:** Candidate 7 of the grounded list (night-window study, warm bokeh field), fused with the challenger discipline of slow layered drift; seed:ed0476e056ed29b2.
- **FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
