# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Tres públicos confirmados, sin jerarquía entre ellos: reclutadores de prácticas profesionales que reciben el enlace por correo o postulación; empresas específicas en procesos de selección donde se comparte el enlace directamente; y visitantes que llegan desde GitHub o LinkedIn. Leen rápido, a menudo desde el móvil, y buscan confirmar en segundos el perfil, la formación y la evidencia de trabajo.

## Product Purpose

Hoja de vida web de una sola página que presenta el perfil académico y técnico de Jonathan Gaviria Ocampo, estudiante de Ingeniería en Sistemas y Computación en la Universidad Tecnológica de Pereira, para postularse a prácticas profesionales y darse a conocer ante empresas y visitantes. El éxito es que un lector entienda el perfil en 30 segundos, recuerde su fundamento en IA y datos, revise los repositorios y lo contacte. También debe exportarse a PDF en A4 para postulaciones formales.

## Positioning

Perfil híbrido de ingeniería de software con fundamentos en inteligencia artificial y ciencia de datos, respaldado por proyectos académicos reales (VuelaVuela y TrimItApp) con repositorios públicos que demuestran las capacidades. Un CV genérico no puede reclamar esa combinación con evidencia verificable.

## Operating Context

Se comparte por enlace en postulaciones, correos, el perfil de GitHub (github.com/NotJomy) y LinkedIn; también se imprime o exporta a PDF (Ctrl+P, hoja A4 clara) para procesos formales. Los lectores escanean rápido y suelen comparar varios candidatos.

## Capabilities and Constraints

- Página única con secciones: Perfil (con los idiomas integrados), Educación, Proyectos académicos y Habilidades; encabezado con nombre, rol y contacto (teléfono, correo, GitHub).
- Construida con React 18 + Vite; el contenido vive centralizado en `src/data/cv.js` y debe seguir editándose sin tocar componentes.
- Tema oscuro en pantalla y hoja de estilos de impresión clara optimizada para A4.
- Versión bilingüe español + inglés implementada como conmutador ES/EN en el encabezado, con preferencia recordada en el navegador y URL compartible (`?lang=en`); el texto en inglés queda pendiente de revisión por el autor.
- El contenido cambiará en los próximos meses al graduarse; la fecha de graduación y el texto en inglés quedan por confirmar.
- Los repositorios públicos de VuelaVuela y TrimItApp deben ser visibles y fáciles de encontrar como evidencia.

## Brand Commitments

- Nombre: Jonathan Gaviria Ocampo; rol actual: Estudiante de Ingeniería en Sistemas y Computación.
- Voz en español, directa y profesional, en primera persona.
- Canales de contacto existentes: +57 310 371 6678, jona.gavi2004@gmail.com, github.com/NotJomy.
- Sin logotipo ni identidad visual confirmada más allá del favicon actual.

## Evidence on Hand

- Repositorios públicos en github.com/NotJomy: VuelaVuela (React, Node.js, PostgreSQL, Material UI) y TrimItApp (React, Firebase Authentication, Google OAuth).
- Descripciones y viñetas reales de ambos proyectos en `src/data/cv.js`; formación y habilidades declaradas por el propio autor.
- No hay testimonios, métricas, certificaciones ni URLs de demos confirmadas; no inventar ninguno.

## Product Principles

1. Claridad en 30 segundos: el mensaje de fundamentos en IA y datos debe entenderse antes de hacer scroll.
2. Evidencia sobre afirmaciones: cada capacidad relevante se conecta con proyectos y repositorios reales.
3. Paridad de impresión: la exportación a PDF A4 es un caso de uso de primera clase, no un extra.
4. Una sola fuente de verdad: el contenido se edita en un único archivo de datos.
5. Bilingüe sin duplicar la verdad: español e inglés comparten estructura y hechos.
