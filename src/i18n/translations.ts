/** All interface copy lives here. Content (projects, services…) lives in src/data. */
export type Lang = 'en' | 'es';

const es = {
  meta: {
    title: 'Luis Medina — Automatización, Ingeniería de Datos, Software e IA',
    description: 'Luis Medina construye sistemas inteligentes para problemas reales de negocio mediante datos, automatización, software e inteligencia artificial.',
  },
  nav: {
    projects: 'Proyectos', what: 'Qué hago', method: 'Método', stack: 'Stack', experience: 'Experiencia', contact: 'Contacto',
    menu: 'Menú', close: 'Cerrar', language: 'Idioma', toDark: 'Activar modo noche', toLight: 'Activar modo día', main: 'Principal',
  },
  intro: {
    titleA: 'Construyo sistemas inteligentes para ', titleB: 'problemas reales.',
    body: 'Transformo desafíos empresariales en soluciones eficientes, escalables e inteligentes mediante automatización, software e inteligencia artificial.',
    tagline: 'Ingeniería que convierte ideas en sistemas inteligentes.',
    seeProjects: 'Ver proyectos', contact: 'Contacto',
    stats: { projects: 'proyectos', solutions: 'soluciones dentro de sistemas', disciplines: 'disciplinas', live: 'en uso real' },
  },
  disc: { automation: 'Automatización', data: 'Datos', software: 'Software', ai: 'IA' },
  build: { self: 'Código propio', 'ai-led': 'Dirigido por mí · código con IA' },
  buildShort: { self: 'Código propio', 'ai-led': 'Dirigido con IA' },
  status: { implemented: 'Implementado', prototype: 'Prototipo', concept: 'Concepto', retired: 'Retirado', building: 'En construcción' },
  projects: {
    label: 'Proyectos', title: 'Antes y después.',
    all: 'Todos', anyBuild: 'Cualquier autoría', disciplineFilter: 'Filtrar por disciplina', buildFilter: 'Filtrar por autoría',
    empty: 'Ningún proyecto cumple los dos filtros. Prueba con otra combinación.',
    before: 'Antes', after: 'Después', system: 'Sistema', open: 'Ver el caso', openSystem: 'Ver el sistema',
    inSystems: 'También dentro de sistemas grandes', inSystemsBody: 'Soluciones que cumplen el filtro y viven dentro de un sistema.',
    partOf: 'Parte de',
  },
  levels: {
    label: 'Cómo está organizado', title: 'Tres niveles, un mismo formato.',
    items: [
      { name: 'Disciplina', text: 'La puerta de entrada. Es un filtro, no una carpeta: un mismo proyecto puede aparecer en dos.' },
      { name: 'Proyecto o sistema', text: 'Un proyecto resuelve un problema. Un sistema agrupa varias soluciones que comparten negocio y datos.' },
      { name: 'Solución', text: 'Solo existe dentro de un sistema. Tiene su propio antes y después, su disciplina y su estado.' },
    ],
    level: 'Nivel', projectTag: '1 antes → 1 después', solutionTag: 'Frente → soluciones',
    whenTitle: '¿Cuándo es un sistema?', whenText: 'Cuando tiene tres o más soluciones que se pueden explicar por separado. Menos que eso, es un proyecto con buen detalle.',
    filterTitle: '¿Cómo se filtra?', filterText: 'Al elegir una disciplina salen los proyectos de esa disciplina y, debajo, las soluciones sueltas que viven dentro de un sistema.',
  },
  case: {
    back: 'Todos los proyectos', prev: 'Proyecto anterior', next: 'Siguiente proyecto', nextLabel: 'Siguiente', go: 'Ver',
    problem: 'El problema', challenges: 'Lo difícil', solution: 'La solución', howItWorks: 'Cómo funciona', role: 'Mi rol',
    results: 'Resultados', retired: 'Por qué se retiró', nextStep: 'Siguiente paso', nextStepTag: 'Diseñado, no construido', tech: 'Tecnología',
    video: 'Video', github: 'GitHub', live: 'Demo en vivo',
    demoTitle: 'Pruébalo', demoOpen: 'Abrir la demo', demoCard: 'Probar la demo', demoUser: 'Usuario', demoPass: 'Contraseña', copy: 'Copiar', copied: 'Copiado',
    fronts: 'frentes del negocio', solutions: 'soluciones', disciplines: 'disciplinas',
    mapLabel: 'Mapa del sistema', mapTitle: 'Dividido por frente, no por tecnología.', frontCount: (n: number) => `${n} ${n === 1 ? 'solución' : 'soluciones'}`,
    meTitle: 'Lo que hice yo', aiTitle: 'Lo que hizo la IA',
    me: ['Definir el problema y el alcance.', 'Diseñar la arquitectura y el modelo de datos.', 'Escribir las reglas de negocio.', 'Revisar, probar y decidir qué sale a producción.'],
    ai: ['Escribir el código, bajo mi dirección.', 'Proponer alternativas que yo aprobé o descarté.'],
    hint: 'Teclas ← → para cambiar de proyecto, Esc para cerrar.',
  },
  what: {
    label: 'Qué hago', title: 'Cuatro disciplinas.',
    see: (p: number, s: number) => `Ver ${p} ${p === 1 ? 'proyecto' : 'proyectos'}${s ? ` y ${s} ${s === 1 ? 'solución' : 'soluciones'}` : ''}`,
  },
  profile: {
    label: 'Perfil', title: 'Donde la tecnología se encuentra con el negocio.',
    p1: 'Soy egresado de Ingeniería Electrónica, enfocado en tecnología, datos y optimización de procesos empresariales.',
    p2: 'Mi enfoque combina pensamiento analítico, desarrollo de software y comprensión del negocio para diseñar soluciones que resuelvan desafíos operativos reales. Diseño cada solución y dirijo su construcción, ya sea escribiendo el código yo mismo o liderando agentes de IA.',
    p3: 'Creo que la tecnología debe ir más allá de generar información: debe transformar la manera en que operan las empresas.',
  },
  method: {
    label: 'Método', title: 'De problemas de negocio a soluciones inteligentes.',
    criteriaLabel: 'Criterio', criteriaTitle: 'Cómo elijo con qué construir',
    criteria: [
      'Primero lo resuelvo en la cabeza: pienso cómo lo haría con lo que ya sé.',
      'Después comparo opciones: reviso qué herramientas y librerías podrían llevarme a la misma solución.',
      'Elijo con una regla simple: si es más complejo y no mejora nada, no lo uso. Si es más complejo pero rinde más, lo aprendo y lo aplico.',
    ],
    criteriaClose: 'Así cada proyecto me deja una herramienta nueva, pero solo cuando se la ganó.',
  },
  ai: {
    label: 'Dónde entra la IA', title: 'Cuatro de cinco pasos son míos siempre.',
    body: 'La IA solo aparece en el paso de desarrollar, y no en todas las disciplinas. Lo que se construye, por qué y si quedó bien, lo decido yo.',
    legend: { me: 'Lo hago yo', mix: 'Yo, con IA en partes', ai: 'La IA escribe, yo dirijo y reviso' },
  },
  stack: {
    label: 'Stack', title: 'Las herramientas detrás de los sistemas.',
    legend: { write: 'Lo escribo desde cero', assist: 'Lo manejo con apoyo de IA' },
  },
  experience: {
    label: 'Experiencia', title: 'Analítica comercial, inteligencia de negocios y automatización.',
    responsibilities: 'Responsabilidades', achievements: 'Logros', technologies: 'Tecnologías',
    cv: 'Descargar CV', cvSoon: 'CV disponible a solicitud', present: 'Actualidad',
  },
  contact: {
    label: 'Contacto', titleA: '¿Tienes un proceso que podría ', titleB: 'funcionar mejor?',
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
  nav: {
    projects: 'Projects', what: 'What I do', method: 'Method', stack: 'Stack', experience: 'Experience', contact: 'Contact',
    menu: 'Menu', close: 'Close', language: 'Language', toDark: 'Switch to night mode', toLight: 'Switch to day mode', main: 'Main',
  },
  intro: {
    titleA: 'Building intelligent systems for ', titleB: 'real-world problems.',
    body: 'I transform business challenges into efficient, scalable and data-driven solutions through automation, software and artificial intelligence.',
    tagline: 'Engineering ideas into intelligent systems.',
    seeProjects: 'See projects', contact: 'Contact',
    stats: { projects: 'projects', solutions: 'solutions inside systems', disciplines: 'disciplines', live: 'in real use' },
  },
  disc: { automation: 'Automation', data: 'Data', software: 'Software', ai: 'AI' },
  build: { self: 'Own code', 'ai-led': 'Directed by me · AI-written code' },
  buildShort: { self: 'Own code', 'ai-led': 'AI-led' },
  status: { implemented: 'Implemented', prototype: 'Prototype', concept: 'Concept', retired: 'Retired', building: 'In progress' },
  projects: {
    label: 'Projects', title: 'Before and after.',
    all: 'All', anyBuild: 'Any authorship', disciplineFilter: 'Filter by discipline', buildFilter: 'Filter by authorship',
    empty: 'No project matches both filters. Try another combination.',
    before: 'Before', after: 'After', system: 'System', open: 'See the case', openSystem: 'See the system',
    inSystems: 'Also inside larger systems', inSystemsBody: 'Solutions that match the filter and live inside a system.',
    partOf: 'Part of',
  },
  levels: {
    label: 'How it is organised', title: 'Three levels, one format.',
    items: [
      { name: 'Discipline', text: 'The way in. It is a filter, not a folder: the same project can appear in two.' },
      { name: 'Project or system', text: 'A project solves one problem. A system groups several solutions that share a business and its data.' },
      { name: 'Solution', text: 'Only exists inside a system. It has its own before and after, discipline and status.' },
    ],
    level: 'Level', projectTag: '1 before → 1 after', solutionTag: 'Front → solutions',
    whenTitle: 'When is it a system?', whenText: 'When it has three or more solutions that can be explained on their own. Fewer than that, it is a well-detailed project.',
    filterTitle: 'How does filtering work?', filterText: 'Pick a discipline and you get its projects and, below them, the individual solutions that live inside a system.',
  },
  case: {
    back: 'All projects', prev: 'Previous project', next: 'Next project', nextLabel: 'Next', go: 'View',
    problem: 'The problem', challenges: 'What made it hard', solution: 'The solution', howItWorks: 'How it works', role: 'My role',
    results: 'Results', retired: 'Why it was retired', nextStep: 'Next step', nextStepTag: 'Designed, not built', tech: 'Technology',
    video: 'Video', github: 'GitHub', live: 'Live demo',
    demoTitle: 'Try it', demoOpen: 'Open the demo', demoCard: 'Try the demo', demoUser: 'User', demoPass: 'Password', copy: 'Copy', copied: 'Copied',
    fronts: 'business fronts', solutions: 'solutions', disciplines: 'disciplines',
    mapLabel: 'System map', mapTitle: 'Split by business front, not by technology.', frontCount: (n: number) => `${n} ${n === 1 ? 'solution' : 'solutions'}`,
    meTitle: 'What I did', aiTitle: 'What AI did',
    me: ['Define the problem and the scope.', 'Design the architecture and the data model.', 'Write the business rules.', 'Review, test and decide what goes to production.'],
    ai: ['Write the code, under my direction.', 'Suggest alternatives that I approved or discarded.'],
    hint: 'Use ← → to switch projects, Esc to close.',
  },
  what: {
    label: 'What I do', title: 'Four disciplines.',
    see: (p: number, s: number) => `See ${p} ${p === 1 ? 'project' : 'projects'}${s ? ` and ${s} ${s === 1 ? 'solution' : 'solutions'}` : ''}`,
  },
  profile: {
    label: 'Profile', title: 'Technology meets business.',
    p1: "I'm an Electronic Engineering graduate focused on technology, data and business process optimization.",
    p2: 'My approach combines analytical thinking, software development and business understanding to design solutions that solve real operational challenges. I design each solution and lead how it gets built, whether I write the code myself or direct AI agents.',
    p3: 'I believe technology should go beyond producing information. It should transform the way businesses operate.',
  },
  method: {
    label: 'Method', title: 'From business problems to intelligent solutions.',
    criteriaLabel: 'Criteria', criteriaTitle: 'How I choose what to build with',
    criteria: [
      'First I solve it in my head: how would I do it with what I already know.',
      'Then I compare options: which tools and libraries could get me to the same solution.',
      'I choose with a simple rule: if it is more complex and improves nothing, I skip it. If it is more complex but performs better, I learn it and use it.',
    ],
    criteriaClose: 'So every project leaves me a new tool, but only when the tool has earned it.',
  },
  ai: {
    label: 'Where AI comes in', title: 'Four of five steps are always mine.',
    body: 'AI only shows up in the develop step, and not in every discipline. What gets built, why, and whether it turned out right is my call.',
    legend: { me: 'I do it', mix: 'Me, with AI in parts', ai: 'AI writes, I direct and review' },
  },
  stack: {
    label: 'Stack', title: 'The tools behind the systems.',
    legend: { write: 'I write it from scratch', assist: 'I handle it with AI support' },
  },
  experience: {
    label: 'Experience', title: 'Commercial analytics, business intelligence and automation.',
    responsibilities: 'Responsibilities', achievements: 'Achievements', technologies: 'Technologies',
    cv: 'Download CV', cvSoon: 'CV available on request', present: 'Present',
  },
  contact: {
    label: 'Contact', titleA: 'Have a problem ', titleB: 'worth solving?',
    body: "Let's connect and explore how technology can improve the way businesses operate.",
    name: 'Name', email: 'Email', message: 'Message', placeholderMsg: 'Tell me about the process you want to improve.',
    submit: 'Prepare message', ready: 'Your message is ready. Send it from your email app, or copy it.',
    open: 'Open in email app', copy: 'Copy message', copied: 'Copied', emailLabel: 'Email', pending: 'Contact details coming soon.',
    required: 'Please complete all three fields.',
  },
  footer: { rights: 'All rights reserved.', top: 'Back to top' },
};

export const translations: Record<Lang, Dictionary> = { en, es };
