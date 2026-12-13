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
    id: 'kpi-reporting-automation',
    name: { en: 'Automated KPI Reports by Management Area', es: 'Reportes de KPIs Automatizados por Gerencia' },
    category: { en: 'Business Automation', es: 'Automatización de Negocios' },
    status: 'implemented',
    build: 'self',
    disciplines: ['automation', 'data'],
    mockup: 'report',
    description: {
      en: 'Many KPI reports that used to be assembled by copying and pasting from different sources now come from a single data model: refresh the pivot tables, run a macro, and one PDF is generated for each management area.',
      es: 'Muchos reportes de KPIs que se armaban copiando y pegando desde distintas fuentes ahora salen de un solo modelo de datos: se actualizan las tablas dinámicas, se corre una macro y se genera un PDF por cada gerencia.',
    },
    problem: {
      en: 'I had to send reports on many KPIs. Each one meant copying and pasting information from different sources by hand: slow, repetitive work, easy to get wrong, and the result was not always well organised for the people reading it.',
      es: 'Tenía que enviar reportes de muchas KPIs. Cada uno implicaba copiar y pegar información de distintas fuentes a mano: un trabajo lento, repetitivo y propenso a errores, y el resultado no siempre llegaba ordenado para quien lo leía.',
    },
    challenges: [
      {
        en: 'The KPIs came from different sources, each with its own format.',
        es: 'Las KPIs venían de fuentes distintas, cada una con su propio formato.',
      },
      {
        en: 'I had to work with the tools already at hand, without new platforms or licenses.',
        es: 'Había que resolverlo con las herramientas que tenía a la mano, sin plataformas ni licencias nuevas.',
      },
      {
        en: 'Each management area needed its own report, not one large file for everyone.',
        es: 'Cada gerencia necesitaba su propio reporte, no un archivo grande para todos.',
      },
    ],
    solution: {
      en: 'Get each KPI cleanly at the source with its own query over ODBC, unify them all in one data model with DAX, and let the report build itself from pivot tables: a macro turns them into one PDF per management area.',
      es: 'Obtener cada KPI de forma limpia desde su origen con su propia consulta por ODBC, unificarlas todas en un modelo de datos con DAX, y que el reporte se arme solo a partir de tablas dinámicas: una macro las convierte en un PDF por cada gerencia.',
    },
    howItWorks: [
      { en: 'Extraction: each KPI has its own query, connected through ODBC, so the data arrives clean and always the same way.', es: 'Extracción: cada KPI tiene su propia consulta, conectada por ODBC, para que el dato llegue limpio y siempre de la misma forma.' },
      { en: 'Model: a data model unifies all the KPIs, with the measures written in DAX.', es: 'Modelo: un modelo de datos unifica todas las KPIs, con las medidas escritas en DAX.' },
      { en: 'Views: pivot tables read from the model; refreshing them updates every KPI at once.', es: 'Vistas: las tablas dinámicas leen del modelo; al actualizarlas se refrescan todas las KPIs a la vez.' },
      { en: 'Report: a macro takes the pivot tables and generates one PDF for each management area.', es: 'Reporte: una macro toma las tablas dinámicas y genera un PDF por cada gerencia.' },
    ],
    role: {
      en: 'I designed the whole flow and built the queries, the ODBC connections and the DAX data model myself. I generated the macro that produces the PDFs with AI, telling it what the report had to look like and checking the result.',
      es: 'Diseñé todo el flujo y construí yo mismo las consultas, las conexiones ODBC y el modelo de datos con DAX. La macro que genera los PDF la hice con IA: le indiqué cómo debía quedar el reporte y validé el resultado.',
    },
    results: [
      { en: 'From copying and pasting between sources to two steps: refresh the pivot tables and run the macro.', es: 'De copiar y pegar entre fuentes a dos pasos: actualizar las tablas dinámicas y correr la macro.' },
      { en: 'Each management area receives its own PDF, with the information better organised.', es: 'Cada gerencia recibe su propio PDF, con la información más ordenada.' },
    ],
    nextStep: {
      intro: {
        en: 'The current version works with the tools that were available. With access to notebooks and the cloud, the flow could run 100% on its own, from the data to each manager’s inbox. I designed two ways to do it.',
        es: 'La versión actual funciona con las herramientas que había disponibles. Con acceso a notebooks y a la nube, el flujo podría ser 100 % automático, desde el dato hasta el correo de cada gerente. Diseñé dos formas de hacerlo.',
      },
      options: [
        {
          title: { en: 'Option A · Everything in the notebook', es: 'Opción A · Todo en el notebook' },
          flow: [
            { en: 'Spark (notebook)', es: 'Spark (notebook)' },
            { en: 'Final KPI table', es: 'Tabla final de KPIs' },
            { en: 'PDF with Python', es: 'PDF con Python' },
            { en: 'Gmail to each manager', es: 'Gmail a cada gerente' },
          ],
          text: {
            en: 'Spark replaces the SQL queries, the final KPI table feeds a Python script that builds each PDF, and a Python library sends it by Gmail to each manager. Simple, but generating the PDFs inside the notebook can take a while when there are many references.',
            es: 'Spark reemplaza las consultas SQL, la tabla final de KPIs alimenta un código en Python que arma cada PDF, y una librería de Python lo envía por Gmail a cada gerente. Es simple, pero generar los PDF dentro del notebook puede tardar cuando hay muchas referencias.',
          },
        },
        {
          title: { en: 'Option B · Lighter on resources', es: 'Opción B · Ahorrando recursos' },
          flow: [
            { en: 'Spark (notebook)', es: 'Spark (notebook)' },
            { en: 'Azure Blob Storage', es: 'Azure Blob Storage' },
            { en: 'Azure Functions / Logic Apps', es: 'Azure Functions / Logic Apps' },
            { en: 'PDF + delivery', es: 'PDF + envío' },
            { en: 'Gmail or WhatsApp', es: 'Gmail o WhatsApp' },
          ],
          text: {
            en: 'The notebook only processes the data and drops the result in Azure Blob Storage. That triggers an Azure Function or a Logic App (similar to Power Automate), which generates the PDF and sends it, so the notebook is free sooner. Delivery can be by Gmail, the simplest, or by WhatsApp: that needs an app in Meta linked to a phone number that acts as the sender, and each report goes to one person, not to a group.',
            es: 'El notebook solo procesa los datos y deja el resultado en Azure Blob Storage. Eso activa una Azure Function o una Logic App (similar a Power Automate), que genera el PDF y lo envía, así el notebook se libera antes. El envío puede ser por Gmail, que es lo más sencillo, o por WhatsApp: para eso se crea una aplicación en Meta vinculada a un número que funciona como emisor, y cada reporte va a una sola persona, no a un grupo.',
          },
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
