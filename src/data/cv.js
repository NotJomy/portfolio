// Contenido bilingüe de la hoja de vida.
// Los hechos compartidos (nombre, contacto, tecnologías, instituciones) viven
// una sola vez; solo lo que cambia con el idioma se guarda por locale.

export const profile = {
  name: "Jonathan Gaviria Ocampo",
  role: {
    es: "Estudiante de Ingeniería en Sistemas y Computación",
    en: "Systems and Computer Engineering Student",
  },
  summary: {
    es: "Estudiante de décimo semestre de Ingeniería en Sistemas y Computación de la Universidad Tecnológica de Pereira, interesado en el desarrollo de software, inteligencia artificial, análisis de datos y tecnologías emergentes. Busco realizar mis prácticas profesionales en una organización que me permita aplicar los conocimientos adquiridos durante mi formación académica, adquirir experiencia en entornos de desarrollo reales y aportar valor mediante soluciones tecnológicas innovadoras.",
    en: "Tenth-semester Systems and Computer Engineering student at Universidad Tecnológica de Pereira, interested in software development, artificial intelligence, data analysis, and emerging technologies. I am looking for an internship where I can apply what I have learned in my academic training, gain experience in real development environments, and add value through innovative technology solutions.",
  },
  contact: {
    phone: { label: "+57 310 371 6678", href: "tel:+573103716678" },
    email: {
      label: "jona.gavi2004@gmail.com",
      href: "mailto:jona.gavi2004@gmail.com",
    },
    github: { label: "github.com/NotJomy", href: "https://github.com/NotJomy" },
  },
};

export const education = {
  institution: "Universidad Tecnológica de Pereira",
  location: "Pereira, Colombia",
  program: {
    es: "Ingeniería en Sistemas y Computación",
    en: "Systems and Computer Engineering",
  },
  period: { es: "2022 – Actualidad", en: "2022 – Present" },
  semester: { es: "Décimo semestre", en: "Tenth semester" },
};

export const projects = [
  {
    name: "VuelaVuela",
    description: {
      es: "Aplicación web desarrollada para la gestión de una aerolínea ficticia, que permite a los usuarios buscar vuelos, registrarse, reservar y comprar asientos, además de recibir notificaciones relacionadas con sus reservas.",
      en: "Web application built to manage a fictional airline, letting users search flights, sign up, book and purchase seats, and receive notifications about their reservations.",
    },
    bullets: {
      es: [
        "Desarrollé funcionalidades tanto del frontend como del backend para el proceso de búsqueda, reserva y compra de vuelos.",
        "Implementé interfaces de usuario responsivas utilizando React y Material UI, priorizando una experiencia de usuario intuitiva.",
        "Participé en el diseño e integración de la base de datos PostgreSQL y en el desarrollo de la API con Node.js para la gestión de usuarios, vuelos y reservas.",
        "Colaboré en un equipo de desarrollo aplicando control de versiones con Git y metodologías de trabajo colaborativo.",
      ],
      en: [
        "Built both frontend and backend features for the flight search, booking, and purchase flow.",
        "Implemented responsive user interfaces with React and Material UI, prioritizing an intuitive user experience.",
        "Took part in designing and integrating the PostgreSQL database and in developing the Node.js API for managing users, flights, and reservations.",
        "Worked in a development team using Git version control and collaborative workflows.",
      ],
    },
    tech: [
      "React",
      "Node.js",
      "PostgreSQL",
      "Material UI",
      "JavaScript",
      "Git",
    ],
  },
  {
    name: "TrimItApp",
    description: {
      es: "Aplicación web orientada a la detección y gestión de suscripciones y pagos recurrentes, diseñada para ayudar a los usuarios a identificar y monitorear sus gastos periódicos mediante el análisis de su información financiera.",
      en: "Web application for detecting and managing subscriptions and recurring payments, designed to help users identify and track their periodic expenses by analyzing their financial information.",
    },
    bullets: {
      es: [
        "Implementé el sistema de autenticación y registro de usuarios utilizando Firebase Authentication con inicio de sesión mediante cuentas de Google.",
        "Desarrollé funcionalidades del frontend para la gestión de usuarios y la visualización de información relacionada con suscripciones y pagos recurrentes.",
        "Integré servicios de Firebase para garantizar un acceso seguro y una experiencia de autenticación fluida.",
        "Colaboré en el desarrollo de una solución enfocada en facilitar el seguimiento y control de gastos por suscripciones.",
      ],
      en: [
        "Implemented user authentication and registration with Firebase Authentication, including sign-in with Google accounts.",
        "Developed frontend features for user management and for displaying information about subscriptions and recurring payments.",
        "Integrated Firebase services to ensure secure access and a smooth authentication experience.",
        "Contributed to a solution focused on making it easier to track and control subscription spending.",
      ],
    },
    tech: [
      "React",
      "Firebase Authentication",
      "Google OAuth",
      "JavaScript",
      "Git",
    ],
  },
];

export const skillGroups = [
  {
    label: {
      es: "Lenguajes de programación",
      en: "Programming languages",
    },
    items: ["Python", "JavaScript", "C++", "SQL"],
  },
  {
    label: {
      es: "Frameworks y librerías",
      en: "Frameworks and libraries",
    },
    items: [
      "React",
      "Node.js",
      "Material UI",
      "Firebase",
      "Scikit-learn",
      "Pandas",
      "NumPy",
    ],
  },
  {
    label: { es: "Bases de datos", en: "Databases" },
    items: ["PostgreSQL", "MySQL"],
  },
  {
    label: {
      es: "Herramientas y tecnologías",
      en: "Tools and technologies",
    },
    items: ["Git", "GitHub", "Firebase Authentication", "Google OAuth"],
  },
];

export const interests = {
  es: [
    "Inteligencia Artificial",
    "Machine Learning",
    "Desarrollo de Software",
    "Ciencia de Datos",
    "Ingeniería de Software",
  ],
  en: [
    "Artificial Intelligence",
    "Machine Learning",
    "Software Development",
    "Data Science",
    "Software Engineering",
  ],
};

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
      interests: "Intereses",
      languages: "Idiomas",
    },
    menuLabel: "Secciones del CV",
    profile: "Perfil",
    education: "Educación",
    projects: "Proyectos académicos",
    skills: "Habilidades",
    interests: "Áreas de interés",
    languages: "Idiomas",
    languageSwitch: "Idioma",
    availability: "En búsqueda de prácticas profesionales",
    heroCtaPrimary: "Hablemos",
    heroCtaSecondary: "Ver proyectos",
    downloadPdf: "Descargar PDF",
    printAria: "Imprimir o guardar como PDF",
    viewGithub: "Ver GitHub",
    cardLabel: "Ficha académica",
    cardLanguagesLabel: "Idiomas",
    footerTitle: "¿Hablamos?",
    footerSub:
      "Estoy buscando dónde realizar mis prácticas profesionales. Escríbeme y con gusto conversamos.",
    footerNote: "Hecho con React, GSAP y Three.js",
    backToTop: "Volver arriba",
    description:
      "Hoja de vida de Jonathan Gaviria Ocampo, estudiante de Ingeniería en Sistemas y Computación.",
  },
  en: {
    nav: {
      profile: "Profile",
      education: "Education",
      projects: "Projects",
      skills: "Skills",
      interests: "Interests",
      languages: "Languages",
    },
    menuLabel: "CV sections",
    profile: "Profile",
    education: "Education",
    projects: "Academic projects",
    skills: "Skills",
    interests: "Areas of interest",
    languages: "Languages",
    languageSwitch: "Language",
    availability: "Looking for an internship",
    heroCtaPrimary: "Let's talk",
    heroCtaSecondary: "View projects",
    downloadPdf: "Download PDF",
    printAria: "Print or save as PDF",
    viewGithub: "View GitHub",
    cardLabel: "Academic card",
    cardLanguagesLabel: "Languages",
    footerTitle: "Shall we talk?",
    footerSub:
      "I'm looking for an internship where I can grow. Send me a message and I'd be glad to talk.",
    footerNote: "Built with React, GSAP and Three.js",
    backToTop: "Back to top",
    description:
      "CV of Jonathan Gaviria Ocampo, Systems and Computer Engineering student at Universidad Tecnológica de Pereira.",
  },
};
