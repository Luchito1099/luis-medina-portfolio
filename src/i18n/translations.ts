/** All interface copy lives here. Content (projects, services…) lives in src/data. */
export type Lang = 'en' | 'es';

const es = {
  meta: {
    title: 'Luis Medina — Automatización, Ingeniería de Datos, Software e IA',
    description: 'Luis Medina construye sistemas inteligentes para problemas reales de negocio mediante datos, automatización, software e inteligencia artificial.',
  },
  nav: { projects: 'Proyectos', profile: 'Perfil', method: 'Método', contact: 'Contacto', language: 'Idioma', toDark: 'Activar modo noche', toLight: 'Activar modo día', openMenu: 'Abrir menú', closeMenu: 'Cerrar menú' },
  intro: {
    role: 'Automatización · Datos · Software · IA',
    title: 'Construyo sistemas inteligentes para problemas reales.',
    body: 'Transformo desafíos empresariales en soluciones eficientes, escalables e inteligentes mediante automatización, software e inteligencia artificial.',
    tagline: 'Ingeniería que convierte ideas en sistemas inteligentes.',
  },
  projects: {
    title: 'Proyectos', all: 'Todos', empty: 'No hay proyectos en esta disciplina todavía.',
    open: 'Abrir caso', back: 'Proyectos', prev: 'Anterior', next: 'Siguiente', of: 'de',
    overview: 'Resumen', problem: 'El problema', challenges: 'Las dificultades', solution: 'Mi solución', howItWorks: 'Cómo funciona', role: 'Mi rol', results: 'Resultado', nextStep: 'Siguiente versión', nextStepTag: 'Propuesta · diseñada, no implementada', technologies: 'Tecnologías',
    buildFilter: 'Cómo se construyó', build: { self: 'Desarrollado por mí', 'ai-led': 'Dirigido por mí · construido con IA' },
    buildShort: { self: 'Hecho por mí', 'ai-led': 'Dirigido con IA' },
    buildNote: 'Yo definí el problema, diseñé la solución y tomé las decisiones; agentes de IA escribieron el código bajo mi dirección y yo validé cada entrega.',
    github: 'GitHub', live: 'Demo en vivo', jump: 'Ir a un proyecto',
    status: { implemented: 'Implementado', prototype: 'Prototipo', concept: 'Concepto' },
    mockup: 'Maqueta ilustrativa. No se muestran datos reales.',
    hint: 'Teclas ← → para cambiar de proyecto, Esc para cerrar.',
  },
  profile: {
    label: 'Perfil', title: 'Donde la tecnología se encuentra con el negocio.',
    p1: 'Soy egresado de Ingeniería Electrónica, enfocado en tecnología, datos y optimización de procesos empresariales.',
    p2: 'Mi enfoque combina pensamiento analítico, desarrollo de software y comprensión del negocio para diseñar soluciones que resuelvan desafíos operativos reales. Diseño cada solución y dirijo su construcción, ya sea escribiendo el código yo mismo o liderando agentes de IA.',
    p3: 'Creo que la tecnología debe ir más allá de generar información: debe transformar la manera en que operan las empresas.',
    what: 'Qué hago', seeProjects: 'Ver proyectos',
  },
  method: { label: 'Método', title: 'De problemas de negocio a soluciones inteligentes.' },
  stack: { label: 'Stack', title: 'Las herramientas detrás de los sistemas.' },
  experience: {
    label: 'Experiencia', title: 'Analítica comercial, inteligencia de negocios y automatización.',
    responsibilities: 'Responsabilidades', achievements: 'Logros', technologies: 'Tecnologías',
    cv: 'Descargar CV', cvSoon: 'CV disponible a solicitud', present: 'Actualidad',
  },
  contact: {
    label: 'Contacto', title: '¿Tienes un proceso que podría funcionar mejor?',
    body: 'Conversemos y exploremos cómo la tecnología puede ayudarte.',
    name: 'Nombre', email: 'Correo', message: 'Mensaje', placeholderMsg: 'Cuéntame qué proceso quieres mejorar.',
    submit: 'Preparar mensaje', ready: 'Tu mensaje está listo. Envíalo desde tu app de correo o cópialo.',
    open: 'Abrir en mi correo', copy: 'Copiar mensaje', copied: 'Copiado', emailLabel: 'Correo', pending: 'Datos de contacto próximamente.',
    required: 'Completa los tres campos, por favor.',
  },
  footer: { rights: 'Todos los derechos reservados.', top: 'Volver arriba' },
};

export type Dictionary = typeof es;

const en: Dictionary = {
  meta: {
    title: 'Luis Medina — Business Automation, Data Engineering, Software & AI',
    description: 'Luis Medina builds intelligent systems for real-world business problems through data, automation, software and artificial intelligence.',
  },
  nav: { projects: 'Projects', profile: 'Profile', method: 'Method', contact: 'Contact', language: 'Language', toDark: 'Switch to night mode', toLight: 'Switch to day mode', openMenu: 'Open menu', closeMenu: 'Close menu' },
  intro: {
    role: 'Automation · Data · Software · AI',
    title: 'Building intelligent systems for real-world problems.',
    body: 'I transform business challenges into efficient, scalable and data-driven solutions through automation, software and artificial intelligence.',
    tagline: 'Engineering ideas into intelligent systems.',
  },
  projects: {
    title: 'Projects', all: 'All', empty: 'No projects in this discipline yet.',
    open: 'Open case', back: 'Projects', prev: 'Previous', next: 'Next', of: 'of',
    overview: 'Overview', problem: 'The problem', challenges: 'The challenges', solution: 'My solution', howItWorks: 'How it works', role: 'My role', results: 'Result', nextStep: 'Next version', nextStepTag: 'Proposal · designed, not built', technologies: 'Technologies',
    buildFilter: 'How it was built', build: { self: 'Built by me', 'ai-led': 'Led by me · built with AI' },
    buildShort: { self: 'Built by me', 'ai-led': 'AI-led' },
    buildNote: 'I defined the problem, designed the solution and made the decisions; AI agents wrote the code under my direction and I validated every delivery.',
    github: 'GitHub', live: 'Live demo', jump: 'Jump to a project',
    status: { implemented: 'Implemented', prototype: 'Prototype', concept: 'Concept' },
    mockup: 'Illustrative mockup. No real data is shown.',
    hint: 'Use ← → to switch projects, Esc to close.',
  },
  profile: {
    label: 'Profile', title: 'Technology meets business.',
    p1: "I'm an Electronic Engineering graduate focused on technology, data and business process optimization.",
    p2: 'My approach combines analytical thinking, software development and business understanding to design solutions that solve real operational challenges. I design each solution and lead how it gets built, whether I write the code myself or direct AI agents.',
    p3: 'I believe technology should go beyond producing information. It should transform the way businesses operate.',
    what: 'What I do', seeProjects: 'See projects',
  },
  method: { label: 'Method', title: 'From business problems to intelligent solutions.' },
  stack: { label: 'Stack', title: 'The tools behind the systems.' },
  experience: {
    label: 'Experience', title: 'Commercial analytics, business intelligence and automation.',
    responsibilities: 'Responsibilities', achievements: 'Achievements', technologies: 'Technologies',
    cv: 'Download CV', cvSoon: 'CV available on request', present: 'Present',
  },
  contact: {
    label: 'Contact', title: 'Have a problem worth solving?',
    body: "Let's connect and explore how technology can improve the way businesses operate.",
    name: 'Name', email: 'Email', message: 'Message', placeholderMsg: 'Tell me about the process you want to improve.',
    submit: 'Prepare message', ready: 'Your message is ready. Send it from your email app, or copy it.',
    open: 'Open in email app', copy: 'Copy message', copied: 'Copied', emailLabel: 'Email', pending: 'Contact details coming soon.',
    required: 'Please complete all three fields.',
  },
  footer: { rights: 'All rights reserved.', top: 'Back to top' },
};

export const translations: Record<Lang, Dictionary> = { en, es };
