import type { Localized } from '../i18n/LanguageContext';

/**
 * Portfolio projects. Add, remove or edit entries here; the site updates itself.
 *
 * status — be accurate, it is shown on every card:
 *   'implemented' = built and used · 'prototype' = working proof of concept · 'concept' = design only
 * build — how it was built, also shown on every card and used as a filter:
 *   'self'  = I wrote it myself
 *   'ai-led' = I defined the problem and the solution, directed AI agents that wrote the code, and reviewed the result
 * challenges / howItWorks / role / results are optional: sections without content are hidden.
 * github / live — leave '' to hide the link.
 * Do not add metrics, clients or results that you cannot back up.
 */
export type ProjectStatus = 'implemented' | 'prototype' | 'concept';
export type BuildMode = 'self' | 'ai-led';
export type Discipline = 'automation' | 'data' | 'software' | 'ai';
export type MockupKind = 'dashboard' | 'report' | 'copilot' | 'platform' | 'flow';

export interface Project {
  id: string;
  name: Localized;
  category: Localized;
  status: ProjectStatus;
  build: BuildMode;
  /** Used by the filters on the project index. */
  disciplines: Discipline[];
  mockup: MockupKind;
  /** One or two sentences, shown in the index preview and at the top of the case. */
  description: Localized;
  /** 1. What hurt, and for whom. */
  problem: Localized;
  /** 2. What made it hard. */
  challenges?: Localized[];
  /** 3. The idea, and why this route. */
  solution: Localized;
  /** 4. The flow, step by step, in plain words. */
  howItWorks?: Localized[];
  /** 5. What I did (and what AI did, for 'ai-led'). */
  role?: Localized;
  /** 6. What changed. Only results you can back up. */
  results?: Localized[];
  tech: string[];
  github: string;
  live: string;
}

export const projects: Project[] = [
  {
    id: 'distribution-forecast',
    name: { en: 'Distribution KPI Tracking & Forecast', es: 'Seguimiento y Proyección de Distribución' },
    category: { en: 'Data & Business Intelligence', es: 'Datos e Inteligencia de Negocios' },
    status: 'implemented',
    build: 'self',
    disciplines: ['data'],
    mockup: 'dashboard',
    description: {
      en: 'Daily tracking of the distribution KPI with a month-end forecast accurate to ±1%, a SKU-level comparison against last month and last year, and the list of customers with an opportunity to buy.',
      es: 'Seguimiento diario de la KPI de distribución con una proyección a fin de mes con margen de error de ±1 %, un comparativo por SKU contra el mes anterior y el año anterior, y la lista de clientes con oportunidad de compra.',
    },
    problem: {
      en: 'The sales team had trouble with the distribution KPI: during the month nobody knew where it would close, so gaps were discovered when it was too late to act on them.',
      es: 'El equipo comercial tenía problemas con la KPI de distribución: durante el mes nadie sabía dónde iba a cerrar, y las brechas se descubrían cuando ya era tarde para corregirlas.',
    },
    challenges: [
      {
        en: 'Sales are not spread evenly across the month: some weeks and some days sell much more than others, so a straight-line projection from the days elapsed is misleading.',
        es: 'La venta no se reparte de forma pareja en el mes: algunas semanas y algunos días venden mucho más que otros, así que proyectar en línea recta según los días transcurridos engaña.',
      },
      {
        en: 'The forecast had to be reliable enough for sellers, supervisors and management to act on it, not just a reference number.',
        es: 'La proyección tenía que ser lo bastante confiable como para que vendedores, supervisores y gerencia actuaran sobre ella, no solo un número de referencia.',
      },
      {
        en: 'Knowing the gap was not enough: the team also needed to know which SKUs were falling behind and which customers could close it.',
        es: 'Conocer la brecha no bastaba: el equipo también necesitaba saber qué SKUs se estaban quedando atrás y qué clientes podían cerrarla.',
      },
    ],
    solution: {
      en: 'A forecast based on how the month actually behaves. From the history I calculated a weight for each week of the month and, from it, a weight for each working day. Projecting with those weights instead of a straight line brought month-end accuracy to ±1%. Next to it, a SKU-level comparison against last month (LM) and last year (LY), and the list of customers who could buy (unlisted), so every gap comes with where to recover it.',
      es: 'Una proyección basada en cómo se comporta realmente el mes. Con el histórico calculé un peso para cada semana del mes y, a partir de él, un peso para cada día laborable. Proyectar con esos pesos en lugar de en línea recta llevó la precisión a ±1 % a fin de mes. Al lado, un comparativo por SKU contra el mes anterior (LM) y el año anterior (LY), y la lista de clientes que podían comprar (unlisted), para que cada brecha viniera con dónde recuperarla.',
    },
    howItWorks: [
      { en: 'History: analyse how distribution moves week by week within past months.', es: 'Histórico: analizar cómo se mueve la distribución semana a semana dentro de los meses anteriores.' },
      { en: 'Weights: turn that pattern into a weight per week, and then a weight per working day.', es: 'Pesos: convertir ese patrón en un peso por semana y luego en un peso por cada día laborable.' },
      { en: 'Forecast: each day, divide the result so far by the accumulated weight of the days worked to project the month-end close.', es: 'Proyección: cada día, dividir el avance real entre el peso acumulado de los días trabajados para proyectar el cierre de mes.' },
      { en: 'Comparison: put each SKU next to last month (LM) and last year (LY) to see which ones are falling behind.', es: 'Comparativo: poner cada SKU frente al mes anterior (LM) y al año anterior (LY) para ver cuáles se quedan atrás.' },
      { en: 'Opportunities: list the customers who have not bought each SKU yet (unlisted), so the team knows where to go.', es: 'Oportunidades: listar los clientes que aún no compran cada SKU (unlisted), para que el equipo sepa a dónde ir.' },
      { en: 'Follow-up: flag the sellers, supervisors and managers projecting below 100% while there is still time to act.', es: 'Seguimiento: identificar a los vendedores, supervisores y gerencia que proyectan menos del 100 % cuando todavía hay tiempo para actuar.' },
    ],
    role: {
      en: 'I designed the forecast method, calculated the weights from the history and built the tracking and comparison myself.',
      es: 'Diseñé el método de proyección, calculé los pesos a partir del histórico y construí yo mismo el seguimiento y el comparativo.',
    },
    results: [
      { en: 'Month-end forecast with a margin of error of ±1%.', es: 'Proyección de fin de mes con un margen de error de ±1 %.' },
      { en: 'Sellers, supervisors and management projecting below 100% are identified during the month, not after the close.', es: 'Los vendedores, supervisores y gerencia que proyectan menos del 100 % se identifican durante el mes, no después del cierre.' },
    ],
    tech: ['SQL', 'Python', 'Databricks', 'Power BI'],
    github: '', live: '',
  },
  {
    id: 'reporting-engine',
    name: { en: 'Automated Reporting Engine', es: 'Motor de Reportes Automatizados' },
    category: { en: 'Business Automation', es: 'Automatización de Negocios' },
    status: 'implemented',
    build: 'self',
    disciplines: ['automation', 'data'],
    mockup: 'report',
    description: {
      en: 'An automated reporting solution that processes business information, validates data, generates reports and distributes relevant insights through scheduled workflows.',
      es: 'Una solución de reportes automatizados que procesa información del negocio, valida los datos, genera reportes y distribuye los hallazgos relevantes mediante flujos programados.',
    },
    problem: {
      en: 'Recurring reports are assembled by hand: someone runs queries, checks the numbers, formats the output and sends it. The work is repetitive and easy to get wrong.',
      es: 'Los reportes recurrentes se arman a mano: alguien ejecuta consultas, revisa las cifras, da formato y envía. Es un trabajo repetitivo y propenso a errores.',
    },
    solution: {
      en: 'Scheduled workflows run the queries, apply validation rules before anything is sent, render the report and deliver it to each audience through APIs.',
      es: 'Flujos programados ejecutan las consultas, aplican reglas de validación antes de cualquier envío, generan el reporte y lo entregan a cada audiencia mediante APIs.',
    },
    tech: ['Python', 'SQL', 'APIs', 'Automation'],
    github: '', live: '',
  },
  {
    id: 'ai-copilot',
    name: { en: 'AI Business Copilot', es: 'Copiloto de Negocio con IA' },
    category: { en: 'Artificial Intelligence', es: 'Inteligencia Artificial' },
    status: 'prototype',
    build: 'self',
    disciplines: ['ai'],
    mockup: 'copilot',
    description: {
      en: 'An intelligent assistant designed to retrieve business documentation, understand KPI definitions and provide contextual answers using enterprise knowledge.',
      es: 'Un asistente inteligente diseñado para consultar documentación del negocio, entender definiciones de KPI y dar respuestas con contexto a partir del conocimiento de la empresa.',
    },
    problem: {
      en: 'KPI definitions and business rules are spread across documents, and people depend on a few colleagues to explain what a number means.',
      es: 'Las definiciones de KPI y las reglas de negocio están repartidas en documentos, y las personas dependen de unos pocos colegas para entender qué significa una cifra.',
    },
    solution: {
      en: 'A retrieval-augmented assistant: documentation is indexed in AI Search, and Azure OpenAI answers each question using only the retrieved passages, with their sources.',
      es: 'Un asistente con recuperación aumentada: la documentación se indexa en AI Search y Azure OpenAI responde cada pregunta usando solo los pasajes recuperados, con sus fuentes.',
    },
    tech: ['Python', 'Azure OpenAI', 'AI Search', 'RAG'],
    github: '', live: '',
  },
  {
    id: 'management-platform',
    name: { en: 'Business Management Platform', es: 'Plataforma de Gestión de Negocios' },
    category: { en: 'Software Development', es: 'Desarrollo de Software' },
    status: 'concept',
    build: 'self',
    disciplines: ['software'],
    mockup: 'platform',
    description: {
      en: 'A web-based platform concept designed to centralize business operations, manage information and automate repetitive administrative workflows.',
      es: 'Un concepto de plataforma web diseñado para centralizar las operaciones del negocio, gestionar la información y automatizar flujos administrativos repetitivos.',
    },
    problem: {
      en: 'Small operations run on spreadsheets, chat threads and disconnected tools, so the same information is typed several times and nobody sees the whole picture.',
      es: 'Las operaciones pequeñas funcionan con hojas de cálculo, chats y herramientas desconectadas: la misma información se digita varias veces y nadie ve el panorama completo.',
    },
    solution: {
      en: 'A modular web application with a Django core, FastAPI services for integrations and a SQL database, where each piece of data has a single owner.',
      es: 'Una aplicación web modular con núcleo en Django, servicios en FastAPI para integraciones y una base de datos SQL, donde cada dato tiene un único dueño.',
    },
    tech: ['Python', 'Django', 'FastAPI', 'SQL'],
    github: '', live: '',
  },
  {
    id: 'ecommerce-automation',
    name: { en: 'E-commerce Automation', es: 'Automatización de E-commerce' },
    category: { en: 'Automation & Software', es: 'Automatización y Software' },
    status: 'implemented',
    build: 'self',
    disciplines: ['automation', 'software'],
    mockup: 'flow',
    description: {
      en: 'An automation ecosystem designed to connect e-commerce operations, data processing, reporting and operational workflows.',
      es: 'Un ecosistema de automatización diseñado para conectar las operaciones de e-commerce, el procesamiento de datos, los reportes y los flujos operativos.',
    },
    problem: {
      en: 'Orders, shipping and reporting each happen in a different tool, and moving data between them by hand slows down fulfilment.',
      es: 'Los pedidos, los envíos y los reportes ocurren en herramientas distintas, y mover los datos a mano entre ellas retrasa el despacho.',
    },
    solution: {
      en: 'n8n workflows and Python services connect the store, the order records and the reporting layer through APIs, so each order moves through the process without retyping.',
      es: 'Flujos en n8n y servicios en Python conectan la tienda, el registro de pedidos y la capa de reportes mediante APIs, para que cada pedido avance sin volver a digitarlo.',
    },
    tech: ['Python', 'n8n', 'APIs', 'Excel', 'WooCommerce'],
    github: '', live: '',
  },
];
