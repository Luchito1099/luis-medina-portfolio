import type { Localized } from '../i18n/LanguageContext';

/**
 * Portfolio projects. Add, remove or edit entries here; the site updates itself.
 *
 * status — be accurate, it is shown on every card:
 *   'implemented' = built and used · 'prototype' = working proof of concept · 'concept' = design only
 * build — how it was built, also shown on every card and used as a filter:
 *   'self'  = I wrote it myself
 *   'ai-led' = I defined the problem and the solution, directed AI agents that wrote the code, and reviewed the result
 * challenges / howItWorks / role / results / nextStep are optional: sections without content are hidden.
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
  /** 7. Optional: how it would scale with more resources. Designed, not built; the page says so. */
  nextStep?: {
    intro: Localized;
    options: { title: Localized; flow: Localized[]; text: Localized }[];
  };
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
    description: { en: 'Distribution KPI forecast with ±1% month-end error, SKU comparison and customers with opportunity.', es: 'Proyección de la KPI de distribución con ±1 % de error a fin de mes, comparativo por SKU y clientes con oportunidad.' },
    problem: { en: 'Nobody knew where the distribution KPI would close. Gaps showed up too late.', es: 'No se sabía dónde cerraría la KPI de distribución. Las brechas se veían tarde.' },
    challenges: [
      { en: 'Sales are uneven across the month: a straight-line forecast fails.', es: 'La venta no es pareja en el mes: proyectar en línea recta falla.' },
      { en: 'The forecast had to be reliable enough to act on.', es: 'La proyección debía ser confiable para tomar decisiones.' },
      { en: 'The team needed to know which SKUs and customers to recover.', es: 'Hacía falta saber qué SKUs y qué clientes recuperar.' },
    ],
    solution: { en: 'Forecast weighted by week and by working day, taken from history. SKU comparison vs LM and LY. List of customers with opportunity.', es: 'Proyección con pesos por semana y por día laborable, sacados del histórico. Comparativo por SKU vs LM y LY. Lista de clientes con oportunidad.' },
    howItWorks: [
      { en: 'History → weight for each week of the month.', es: 'Histórico → peso de cada semana del mes.' },
      { en: 'Weekly weight → weight for each working day.', es: 'Peso semanal → peso de cada día laborable.' },
      { en: 'Actual result ÷ accumulated weight = projected close.', es: 'Avance real ÷ peso acumulado = cierre proyectado.' },
      { en: 'Each SKU vs last month (LM) and last year (LY).', es: 'Cada SKU vs mes anterior (LM) y año anterior (LY).' },
      { en: 'Customers not yet buying each SKU (unlisted).', es: 'Clientes que aún no compran cada SKU (unlisted).' },
      { en: 'Flags whoever is projecting below 100%.', es: 'Alerta a quien proyecta menos del 100 %.' },
    ],
    role: { en: 'I designed the forecast method and built everything.', es: 'Diseñé el método de proyección y construí todo.' },
    results: [
      { en: '±1% error on the month-end forecast.', es: 'Error de ±1 % en la proyección de fin de mes.' },
      { en: 'Sellers, supervisors and managers below 100% identified during the month.', es: 'Vendedores, supervisores y gerencia bajo el 100 % identificados durante el mes.' },
    ],
    tech: ['SQL', 'Python', 'Databricks', 'Power BI'],
    github: '', live: '',
  },
  {
    id: 'kpi-reporting-automation',
    name: { en: 'Automated KPI Reports by Management Area', es: 'Reportes de KPIs Automatizados por Gerencia' },
    category: { en: 'Business Automation', es: 'Automatización de Negocios' },
    status: 'implemented',
    build: 'self',
    disciplines: ['automation', 'data'],
    mockup: 'report',
    description: { en: 'Reports on many KPIs, from copy-paste to an automatic PDF per management area.', es: 'Reportes de muchas KPIs que pasaron de copiar y pegar a un PDF automático por gerencia.' },
    problem: { en: 'Reports on many KPIs built by copying and pasting from several sources. Slow and error-prone.', es: 'Reportes de muchas KPIs armados copiando y pegando de varias fuentes. Lento y propenso a errores.' },
    challenges: [
      { en: 'Different sources, each with its own format.', es: 'Fuentes distintas, cada una con su formato.' },
      { en: 'Only the tools already available.', es: 'Solo con las herramientas disponibles.' },
      { en: 'A separate report per management area.', es: 'Un reporte separado por gerencia.' },
    ],
    solution: { en: 'Each KPI with its own ODBC query, unified in a DAX data model. A macro builds one PDF per management area from pivot tables.', es: 'Cada KPI con su consulta por ODBC, unificadas en un modelo de datos con DAX. Una macro genera un PDF por gerencia desde tablas dinámicas.' },
    howItWorks: [
      { en: 'One query per KPI, via ODBC.', es: 'Una consulta por KPI, vía ODBC.' },
      { en: 'Data model with DAX measures.', es: 'Modelo de datos con medidas en DAX.' },
      { en: 'Pivot tables: one click refreshes everything.', es: 'Tablas dinámicas: un clic actualiza todo.' },
      { en: 'Macro → one PDF per management area.', es: 'Macro → un PDF por gerencia.' },
    ],
    role: { en: 'I designed the flow and built the queries, ODBC and DAX model. I generated the macro with AI and validated it.', es: 'Diseñé el flujo y construí consultas, ODBC y modelo DAX. La macro la generé con IA y la validé.' },
    results: [
      { en: 'From copy-paste to 2 steps: refresh and run the macro.', es: 'De copiar y pegar a 2 pasos: actualizar y correr la macro.' },
      { en: 'Each management area gets its own organised PDF.', es: 'Cada gerencia recibe su PDF ordenado.' },
    ],
    nextStep: {
      intro: { en: 'With access to notebooks and the cloud, the flow would be 100% automatic.', es: 'Con acceso a notebooks y a la nube, el flujo sería 100 % automático.' },
      options: [
        {
          title: { en: 'Option A · Everything in the notebook', es: 'Opción A · Todo en el notebook' },
          flow: [{ en: 'Spark (notebook)', es: 'Spark (notebook)' }, { en: 'Final KPI table', es: 'Tabla final de KPIs' }, { en: 'PDF with Python', es: 'PDF con Python' }, { en: 'Gmail to each manager', es: 'Gmail a cada gerente' }],
          text: { en: 'Simple. Downside: generating PDFs in the notebook can be slow with many references.', es: 'Simple. Contra: generar los PDF en el notebook puede tardar con muchas referencias.' },
        },
        {
          title: { en: 'Option B · Lighter on resources', es: 'Opción B · Ahorrando recursos' },
          flow: [{ en: 'Spark (notebook)', es: 'Spark (notebook)' }, { en: 'Azure Blob Storage', es: 'Azure Blob Storage' }, { en: 'Azure Functions / Logic Apps', es: 'Azure Functions / Logic Apps' }, { en: 'PDF + delivery', es: 'PDF + envío' }, { en: 'Gmail or WhatsApp', es: 'Gmail o WhatsApp' }],
          text: { en: 'The notebook only processes data; the function builds and sends the PDF. WhatsApp needs a Meta app with a sender number; one-to-one, not group messages.', es: 'El notebook solo procesa datos; la función genera y envía el PDF. WhatsApp requiere una app en Meta con un número emisor; envío individual, no grupal.' },
        },
      ],
    },
    tech: ['SQL', 'ODBC', 'Excel', 'DAX', 'VBA'],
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
