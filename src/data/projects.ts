import type { Localized } from '../i18n/LanguageContext';

/**
 * Portfolio projects. Add, remove or edit entries here; the site updates itself.
 *
 * status — be accurate, it is shown on every card:
 *   'implemented' = built and used · 'prototype' = working proof of concept · 'concept' = design only
 * github / live — leave '' to hide the link.
 * Do not add metrics, clients or results that you cannot back up.
 */
export type ProjectStatus = 'implemented' | 'prototype' | 'concept';
export type Discipline = 'automation' | 'data' | 'software' | 'ai';
export type MockupKind = 'dashboard' | 'report' | 'copilot' | 'platform' | 'flow';

export interface Project {
  id: string;
  name: Localized;
  category: Localized;
  status: ProjectStatus;
  /** Used by the filters on the project index. */
  disciplines: Discipline[];
  mockup: MockupKind;
  description: Localized;
  problem: Localized;
  solution: Localized;
  tech: string[];
  github: string;
  live: string;
}

export const projects: Project[] = [
  {
    id: 'commercial-intelligence',
    name: { en: 'Commercial Intelligence System', es: 'Sistema de Inteligencia Comercial' },
    category: { en: 'Data & Business Intelligence', es: 'Datos e Inteligencia de Negocios' },
    status: 'implemented',
    disciplines: ['data'],
    mockup: 'dashboard',
    description: {
      en: 'A commercial intelligence solution designed to consolidate business indicators, monitor KPIs, analyze performance and support decision-making across organizational levels.',
      es: 'Una solución de inteligencia comercial diseñada para consolidar indicadores, monitorear KPIs, analizar el desempeño y apoyar la toma de decisiones en distintos niveles de la organización.',
    },
    problem: {
      en: 'Commercial indicators live in separate sources and are calculated differently by each team, so every level of the organization reads a different version of performance.',
      es: 'Los indicadores comerciales viven en fuentes separadas y cada equipo los calcula distinto, por lo que cada nivel de la organización lee una versión diferente del desempeño.',
    },
    solution: {
      en: 'A single data model built in Databricks with SQL and Python transformations, with KPI definitions kept in one place and Power BI views tailored to each organizational level.',
      es: 'Un único modelo de datos construido en Databricks con transformaciones en SQL y Python, con las definiciones de KPI en un solo lugar y vistas de Power BI adaptadas a cada nivel de la organización.',
    },
    tech: ['Python', 'SQL', 'Databricks', 'Power BI'],
    github: '', live: '',
  },
  {
    id: 'reporting-engine',
    name: { en: 'Automated Reporting Engine', es: 'Motor de Reportes Automatizados' },
    category: { en: 'Business Automation', es: 'Automatización de Negocios' },
    status: 'implemented',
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
