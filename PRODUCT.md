# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Tres públicos confirmados, sin jerarquía entre ellos: reclutadores y empresas en procesos de selección que reciben el enlace por correo o postulación; equipos técnicos que evalúan evidencia de trabajo; y visitantes que llegan desde GitHub o LinkedIn. Leen rápido, a menudo desde el móvil, y buscan confirmar en segundos el perfil, la formación y la evidencia de trabajo.

## Product Purpose

Hoja de vida web de una sola página que presenta el perfil profesional de Jonathan Gaviria Ocampo, ingeniero en Sistemas y Computación de la Universidad Tecnológica de Pereira, para darse a conocer ante empresas, reclutadores y visitantes. El éxito es que un lector entienda el perfil en 30 segundos, recuerde su experiencia full stack con fundamentos en ciencia de datos y desarrollo asistido por IA, revise los repositorios de sus proyectos y lo contacte. El CV en PDF queda disponible en español e inglés para postulaciones formales.

## Positioning

Perfil híbrido de ingeniería de software con fundamentos en inteligencia artificial y ciencia de datos, respaldado por proyectos académicos reales (VuelaVuela y TrimItApp) con repositorios públicos que demuestran las capacidades, además de la certificación GCI World de The University of Tokyo. Un CV genérico no puede reclamar esa combinación con evidencia verificable.

## Operating Context

Se comparte por enlace en postulaciones, correos, el perfil de GitHub (github.com/NotJomy) y LinkedIn; también se imprime o exporta a PDF (Ctrl+P, hoja A4 clara) y se ofrece el CV en PDF (ES/EN) desde la barra superior. Los lectores escanean rápido y suelen comparar varios candidatos.

## Capabilities and Constraints

- Página única con secciones: Perfil (con los idiomas integrados), Educación y certificaciones, Proyectos académicos y Habilidades; encabezado con nombre, rol y contacto (teléfono, correo, GitHub).
- Construida con React 18 + Vite; el contenido vive centralizado en `src/data/cv.js` y debe seguir editándose sin tocar componentes.
- Tema oscuro en pantalla y hoja de estilos de impresión clara optimizada para A4.
- Versión bilingüe español + inglés implementada como conmutador ES/EN en el encabezado, con preferencia recordada en el navegador y URL compartible (`?lang=en`).
- El CV en PDF se sirve como archivo estático en `public/cv/` (uno por idioma); si el CV cambia, se reemplazan ambos archivos.
- Los repositorios públicos de VuelaVuela y TrimItApp están enlazados directamente desde cada proyecto, con la etiqueta "Proyecto en equipo" (colaboración con compañeros).

## Brand Commitments

- Nombre: Jonathan Gaviria Ocampo; rol actual: Ingeniero en Sistemas y Computación, graduado en diciembre de 2026.
- Voz en español, directa y profesional, en primera persona.
- Canales de contacto existentes: +57 310 371 6678, jona.gavi2004@gmail.com, github.com/NotJomy.
- Sin logotipo ni identidad visual confirmada más allá del favicon actual.

## Evidence on Hand

- Repositorios públicos: VuelaVuela (React, Node.js, PostgreSQL, Material UI) en github.com/NotJomy/VuelaVuela-Project y TrimItApp (React, Firebase, JavaScript) en github.com/LairezMk/TrimitApp; en ambos Jonathan fue colaborador junto a otros compañeros.
- Descripciones y viñetas reales de ambos proyectos en `src/data/cv.js`; formación, certificación y habilidades declaradas por el propio autor en su CV.
- No hay testimonios, métricas ni demos adicionales confirmadas; no inventar ninguno.

## Product Principles

1. Claridad en 30 segundos: el mensaje de fundamentos en IA y datos debe entenderse antes de hacer scroll.
2. Evidencia sobre afirmaciones: cada capacidad relevante se conecta con proyectos y repositorios reales.
3. Paridad de impresión: la exportación a PDF A4 es un caso de uso de primera clase, no un extra.
4. Una sola fuente de verdad: el contenido se edita en un único archivo de datos.
5. Bilingüe sin duplicar la verdad: español e inglés comparten estructura y hechos.
