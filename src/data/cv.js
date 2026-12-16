// Contenido bilingüe de la hoja de vida.
// Los hechos compartidos (nombre, contacto, tecnologías, instituciones) viven
// una sola vez; solo lo que cambia con el idioma se guarda por locale.

export const profile = {
  name: "Jonathan Gaviria Ocampo",
  role: {
    es: "Ingeniero en Sistemas y Computación",
    en: "Systems and Computer Engineering Graduate",
  },
  // Línea de posicionamiento del hero: resume el perfil sin añadir afirmaciones
  // nuevas, para que se entienda antes de hacer scroll.
  focus: {
    es: "Full stack · Ciencia de datos · Desarrollo asistido por IA",
    en: "Full stack · Data science · AI-assisted development",
  },
  summary: {
    es: "Ingeniero en Sistemas y Computación con formación en desarrollo de software y experiencia en proyectos web full stack, integración de APIs, bases de datos relacionales y autenticación de usuarios. Manejo de React, Node.js, JavaScript y Python, con conocimientos en ciencia de datos y desarrollo de software asistido por inteligencia artificial mediante agentes de programación. Español nativo e inglés B1. Pereira, Colombia.",
    en: "Systems and Computer Engineering graduate with a background in software development and hands-on project experience in full-stack web development, API integration, relational databases, and user authentication. Skilled in React, Node.js, JavaScript, and Python, with knowledge of data science and AI-assisted software development using coding agents. Native Spanish speaker; English B1. Pereira, Colombia.",
  },
  contact: {
    phone: { label: "+57 310 371 6678", href: "tel:+573103716678" },
    email: {
      label: "jona.gavi2004@gmail.com",
      href: "mailto:jona.gavi2004@gmail.com",
    },
    github: { label: "github.com/NotJomy", href: "https://github.com/NotJomy" },
  },
  // Rutas relativas para que funcionen tanto en la raíz del dominio como en
  // un subdirectorio (por ejemplo, GitHub Pages).
  cv: {
    es: "cv/CV_Jonathan_Gaviria_ES.pdf",
    en: "cv/CV_Jonathan_Gaviria_EN.pdf",
  },
};

export const education = [
  {
    id: "utp",
    institution: "Universidad Tecnológica de Pereira",
    location: "Pereira, Colombia",
    program: {
      es: "Ingeniería en Sistemas y Computación",
      en: "Systems and Computer Engineering",
    },
    status: { es: "Graduado", en: "Graduated" },
    period: { es: "2022 – dic. 2026", en: "2022 – Dec. 2026" },
  },
  {
    id: "utokyo",
    institution: "The University of Tokyo",
    location: "Matsuo-Iwasawa Laboratory",
    program: { es: "GCI World", en: "GCI World" },
    period: { es: "ago. 2026", en: "Aug. 2026" },
    badge: { es: "Certificado · abr. 2026", en: "Certificate · Apr. 2026" },
    detail: {
      es: "Fundamentos teóricos e implementación de ciencia de datos; evaluación final aprobada.",
      en: "Fundamental theories and implementations of data science; final assessment passed.",
    },
  },
];

export const projects = [
  {
    name: "VuelaVuela",
    href: "https://github.com/NotJomy/VuelaVuela-Project",
    team: true,
    description: {
      es: "Aplicación web desarrollada para la gestión de una aerolínea ficticia, que permite a los usuarios buscar vuelos, registrarse, reservar y comprar asientos, además de recibir notificaciones relacionadas con sus reservas.",
      en: "Web application built to manage a fictional airline, letting users search flights, sign up, book and purchase seats, and receive notifications about their reservations.",
    },
    bullets: {
      es: [
        "Desarrollé funcionalidades frontend y backend para la búsqueda, reserva y compra de vuelos.",
        "Implementé interfaces responsivas con React y Material UI para los flujos de usuario.",
        "Participé en el diseño e integración de PostgreSQL y en el desarrollo de una API con Node.js para gestionar usuarios, vuelos y reservas.",
        "Colaboré en el desarrollo en equipo mediante Git y control de versiones.",
      ],
      en: [
        "Developed frontend and backend features for flight search, booking, and ticket purchases.",
        "Implemented responsive user interfaces with React and Material UI for key user flows.",
        "Contributed to PostgreSQL database design and integration and to a Node.js API for managing users, flights, and bookings.",
        "Collaborated with the development team using Git for version control.",
      ],
    },
    tech: ["React", "Node.js", "PostgreSQL", "Material UI"],
  },
  {
    name: "TrimItApp",
    href: "https://github.com/LairezMk/TrimitApp",
    team: true,
    description: {
      es: "Aplicación web orientada a la detección y gestión de suscripciones y pagos recurrentes, diseñada para ayudar a los usuarios a identificar y monitorear sus gastos periódicos mediante el análisis de su información financiera.",
      en: "Web application for detecting and managing subscriptions and recurring payments, designed to help users identify and track their periodic expenses by analyzing their financial information.",
    },
    bullets: {
      es: [
        "Implementé el registro y la autenticación de usuarios mediante Firebase Authentication y Google OAuth.",
        "Desarrollé funcionalidades frontend para la gestión de usuarios y la visualización de suscripciones y pagos recurrentes.",
        "Integré servicios de Firebase para gestionar el acceso a la aplicación.",
      ],
      en: [
        "Implemented user registration and authentication with Firebase Authentication and Google OAuth.",
        "Developed frontend features for user management and visualization of subscriptions and recurring payments.",
        "Integrated Firebase services to manage application access.",
      ],
    },
    tech: ["React", "Firebase", "JavaScript"],
  },
];

export const skillGroups = [
  {
    label: { es: "Lenguajes", en: "Languages" },
    items: ["Python", "JavaScript", "C++", "SQL"],
  },
  {
    label: { es: "Frontend", en: "Frontend" },
    items: ["React", "Material UI"],
  },
  {
    label: { es: "Backend y bases de datos", en: "Backend and databases" },
    items: ["Node.js", "PostgreSQL", "MySQL"],
  },
  {
    label: { es: "Datos y aprendizaje automático", en: "Data and machine learning" },
    items: ["Scikit-learn", "Pandas", "NumPy"],
  },
  {
    label: { es: "Herramientas y servicios", en: "Tools and services" },
    items: [
      "Git",
      "GitHub",
      "Firebase",
      "Firebase Authentication",
      "Google OAuth",
    ],
  },
  {
    label: { es: "Desarrollo asistido por IA", en: "AI-assisted development" },
    // Un ítem puede ser texto fijo o un par { es, en } cuando se traduce.
    items: [
      "OpenCode",
      { es: "Agentes de programación", en: "Coding agents" },
      "Agent Skills",
    ],
  },
];

export const languages = [
  {
    name: { es: "Español", en: "Spanish" },
    level: { es: "Nativo", en: "Native" },
  },
  {
    name: { es: "Inglés", en: "English" },
    level: { es: "B1", en: "B1" },
  },
];

export const sections = {
  es: {
    nav: {
      profile: "Perfil",
      education: "Educación",
      projects: "Proyectos",
      skills: "Habilidades",
    },
    menuLabel: "Secciones del CV",
    skipToContent: "Saltar al contenido",
    profile: "Perfil",
    education: "Educación y certificaciones",
    projects: "Proyectos académicos",
    skills: "Habilidades",
    languages: "Idiomas",
    languageSwitch: "Idioma",
    status: "Graduado · diciembre 2026",
    heroCtaPrimary: "Hablemos",
    heroCtaSecondary: "Ver proyectos",
    viewCv: "Ver CV en PDF",
    viewCvAria: "Abrir el CV en PDF en una nueva pestaña",
    viewGithub: "Ver repositorio",
    teamProject: "Proyecto en equipo",
    cardLabel: "Ficha académica",
    cardLanguagesLabel: "Idiomas",
    footerTitle: "¿Hablamos?",
    footerSub:
      "Escríbeme y conversemos sobre desarrollo de software, datos o inteligencia artificial.",
    footerNote: "Hecho con React, GSAP y Three.js",
    backToTop: "Volver arriba",
    description:
      "Hoja de vida de Jonathan Gaviria Ocampo, ingeniero en Sistemas y Computación.",
  },
  en: {
    nav: {
      profile: "Profile",
      education: "Education",
      projects: "Projects",
      skills: "Skills",
    },
    menuLabel: "CV sections",
    skipToContent: "Skip to content",
    profile: "Profile",
    education: "Education and certifications",
    projects: "Academic projects",
    skills: "Skills",
    languages: "Languages",
    languageSwitch: "Language",
    status: "Graduated · December 2026",
    heroCtaPrimary: "Let's talk",
    heroCtaSecondary: "View projects",
    viewCv: "View CV (PDF)",
    viewCvAria: "Open the CV PDF in a new tab",
    viewGithub: "View repository",
    teamProject: "Team project",
    cardLabel: "Academic card",
    cardLanguagesLabel: "Languages",
    footerTitle: "Shall we talk?",
    footerSub:
      "Write to me and let's talk about software development, data, or artificial intelligence.",
    footerNote: "Built with React, GSAP and Three.js",
    backToTop: "Back to top",
    description:
      "CV of Jonathan Gaviria Ocampo, Systems and Computer Engineering graduate.",
  },
};
