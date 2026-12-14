import type { Localized } from '../i18n/LanguageContext';

/**
 * Portfolio projects. Add, remove or edit entries here; the site updates itself.
 * Every number shown on the page (hero, filters, system counters) is calculated from this file.
 *
 * status — be accurate, it is shown on every card:
 *   'implemented' = built and in use · 'prototype' = working proof of concept
 *   'concept' = design only · 'retired' = worked and was dropped (give retiredReason)
 *   'building' = only for solutions inside a system
 * build — how it was built, shown on every card and used as a filter:
 *   'self'   = I wrote the code myself
 *   'ai-led' = I defined the problem and the solution, directed AI agents that wrote the code, and reviewed the result
 * before / after — the hook of every card. after.big is strongest as a number; never invent one.
 * challenges / howItWorks / role / results / nextStep / fronts / retiredReason / video are optional:
 *   sections without content are hidden.
 * github / live / video — leave '' to hide.
 *
 * Confidentiality: work projects are told by method, with no company, brand, client or sales figures.
 * Do not add metrics, clients or results that you cannot back up.
 */
export type ProjectStatus = 'implemented' | 'prototype' | 'concept' | 'retired';
export type SolutionStatus = ProjectStatus | 'building';
export type BuildMode = 'self' | 'ai-led';
export type Discipline = 'automation' | 'data' | 'software' | 'ai';

/** One side of the Before / After. */
export interface BeforeAfterSide {
  /** A number with its unit, or one to three words. */
  big: Localized;
  /** One sentence that completes it. */
  text: Localized;
}

/** A piece inside a system. It has no page of its own. */
export interface Solution {
  id: string;
  name: Localized;
  disciplines: Discipline[];
  status: SolutionStatus;
  build: BuildMode;
  before: Localized;
  after: Localized;
}

/** A business front inside a system (sales, operations, intelligence). */
export interface Front {
  name: Localized;
  text: Localized;
  solutions: Solution[];
}

export interface Project {
  id: string;
  name: Localized;
  category: Localized;
  status: ProjectStatus;
  build: BuildMode;
  disciplines: Discipline[];
  description: Localized;
  before: BeforeAfterSide;
  after: BeforeAfterSide;
  problem: Localized;
  challenges?: Localized[];
  solution: Localized;
  /** If present, the project is a system and its map by fronts is drawn. */
  fronts?: Front[];
  howItWorks?: Localized[];
  role?: Localized;
  results?: Localized[];
  /** Only with status 'retired': why it was dropped and what it taught, told as a technical or policy limit. */
  retiredReason?: Localized;
  /** How it would scale with more resources. Designed, not built; the page says so. */
  nextStep?: {
    intro: Localized;
    options: { title: Localized; flow: Localized[]; text: Localized }[];
  };
  tech: string[];
  github: string;
  live: string;
  /** Optional short video of the project working. '' hides it. */
  video?: string;
}

const L = (es: string, en: string): Localized => ({ es, en });

export const projects: Project[] = [
  {
    id: 'distribution-forecast',
    name: L('Seguimiento y Proyección de Distribución', 'Distribution KPI Tracking & Forecast'),
    category: L('Datos e Inteligencia de Negocios', 'Data & Business Intelligence'),
    status: 'implemented',
    build: 'self',
    disciplines: ['data'],
    description: L(
      'Proyección de la KPI de distribución con ±1 % de error a fin de mes, comparativo por SKU y clientes con oportunidad.',
      'Distribution KPI forecast with ±1% month-end error, SKU comparison and customers with opportunity.',
    ),
    before: {
      big: L('Tarde', 'Too late'),
      text: L('No se sabía dónde cerraría la KPI de distribución. Las brechas se veían tarde.', 'Nobody knew where the distribution KPI would close. Gaps showed up too late.'),
    },
    after: {
      big: L('±1 %', '±1%'),
      text: L('de error en la proyección de fin de mes, con comparativo por SKU y clientes con oportunidad.', 'month-end forecast error, with SKU comparison and customers with opportunity.'),
    },
    problem: L('No se sabía dónde cerraría la KPI de distribución. Las brechas se veían tarde.', 'Nobody knew where the distribution KPI would close. Gaps showed up too late.'),
    challenges: [
      L('La venta no es pareja en el mes: proyectar en línea recta falla.', 'Sales are uneven across the month: a straight-line forecast fails.'),
      L('La proyección debía ser confiable para tomar decisiones.', 'The forecast had to be reliable enough to act on.'),
      L('Hacía falta saber qué SKUs y qué clientes recuperar.', 'The team needed to know which SKUs and customers to recover.'),
    ],
    solution: L(
      'Proyección con pesos por semana y por día laborable, sacados del histórico. Comparativo por SKU vs LM y LY. Lista de clientes con oportunidad.',
      'Forecast weighted by week and by working day, taken from history. SKU comparison vs LM and LY. List of customers with opportunity.',
    ),
    howItWorks: [
      L('Histórico → peso de cada semana del mes.', 'History → weight for each week of the month.'),
      L('Peso semanal → peso de cada día laborable.', 'Weekly weight → weight for each working day.'),
      L('Avance real ÷ peso acumulado = cierre proyectado.', 'Actual result ÷ accumulated weight = projected close.'),
      L('Cada SKU vs mes anterior (LM) y año anterior (LY).', 'Each SKU vs last month (LM) and last year (LY).'),
      L('Clientes que aún no compran cada SKU (unlisted).', 'Customers not yet buying each SKU (unlisted).'),
      L('Alerta a quien proyecta menos del 100 %.', 'Flags whoever is projecting below 100%.'),
    ],
    role: L('Diseñé el método de proyección y construí todo.', 'I designed the forecast method and built everything.'),
    results: [
      L('Error de ±1 % en la proyección de fin de mes.', '±1% error on the month-end forecast.'),
      L('Vendedores, supervisores y gerencia bajo el 100 % identificados durante el mes.', 'Sellers, supervisors and managers below 100% identified during the month.'),
    ],
    tech: ['SQL', 'Python', 'Databricks', 'Power BI'],
    github: '', live: '',
  },
  {
    id: 'kpi-reporting-automation',
    name: L('Reportes de KPIs Automatizados por Gerencia', 'Automated KPI Reports by Management Area'),
    category: L('Automatización de Negocios', 'Business Automation'),
    status: 'implemented',
    build: 'self',
    disciplines: ['automation', 'data'],
    description: L(
      'Reportes de muchas KPIs que pasaron de copiar y pegar a un PDF automático por gerencia.',
      'Reports on many KPIs, from copy-paste to an automatic PDF per management area.',
    ),
    before: {
      big: L('Copiar y pegar', 'Copy and paste'),
      text: L('Reportes de muchas KPIs armados a mano desde varias fuentes. Lento y propenso a errores.', 'Reports on many KPIs built by hand from several sources. Slow and error-prone.'),
    },
    after: {
      big: L('2 pasos', '2 steps'),
      text: L('Actualizar y correr la macro. Cada gerencia recibe su PDF ordenado.', 'Refresh and run the macro. Each management area gets its own organised PDF.'),
    },
    problem: L('Reportes de muchas KPIs armados copiando y pegando de varias fuentes. Lento y propenso a errores.', 'Reports on many KPIs built by copying and pasting from several sources. Slow and error-prone.'),
    challenges: [
      L('Fuentes distintas, cada una con su formato.', 'Different sources, each with its own format.'),
      L('Solo con las herramientas disponibles.', 'Only the tools already available.'),
      L('Un reporte separado por gerencia.', 'A separate report per management area.'),
    ],
    solution: L(
      'Cada KPI con su consulta por ODBC, unificadas en un modelo de datos con DAX. Una macro genera un PDF por gerencia desde tablas dinámicas.',
      'Each KPI with its own ODBC query, unified in a DAX data model. A macro builds one PDF per management area from pivot tables.',
    ),
    howItWorks: [
      L('Una consulta por KPI, vía ODBC.', 'One query per KPI, via ODBC.'),
      L('Modelo de datos con medidas en DAX.', 'Data model with DAX measures.'),
      L('Tablas dinámicas: un clic actualiza todo.', 'Pivot tables: one click refreshes everything.'),
      L('Macro → un PDF por gerencia.', 'Macro → one PDF per management area.'),
    ],
    role: L(
      'Diseñé el flujo y construí consultas, ODBC y modelo DAX. La macro la generé con IA y la validé.',
      'I designed the flow and built the queries, ODBC and DAX model. I generated the macro with AI and validated it.',
    ),
    results: [
      L('De copiar y pegar a 2 pasos: actualizar y correr la macro.', 'From copy-paste to 2 steps: refresh and run the macro.'),
      L('Cada gerencia recibe su PDF ordenado.', 'Each management area gets its own organised PDF.'),
    ],
    nextStep: {
      intro: L('Con acceso a notebooks y a la nube, el flujo sería 100 % automático.', 'With access to notebooks and the cloud, the flow would be 100% automatic.'),
      options: [
        {
          title: L('Opción A · Todo en el notebook', 'Option A · Everything in the notebook'),
          flow: [L('Spark (notebook)', 'Spark (notebook)'), L('Tabla final de KPIs', 'Final KPI table'), L('PDF con Python', 'PDF with Python'), L('Gmail a cada gerente', 'Gmail to each manager')],
          text: L('Simple. Contra: generar los PDF en el notebook puede tardar con muchas referencias.', 'Simple. Downside: generating PDFs in the notebook can be slow with many references.'),
        },
        {
          title: L('Opción B · Ahorrando recursos', 'Option B · Lighter on resources'),
          flow: [L('Spark (notebook)', 'Spark (notebook)'), L('Azure Blob Storage', 'Azure Blob Storage'), L('Azure Functions / Logic Apps', 'Azure Functions / Logic Apps'), L('PDF + envío', 'PDF + delivery'), L('Gmail o WhatsApp', 'Gmail or WhatsApp')],
          text: L(
            'El notebook solo procesa datos; la función genera y envía el PDF. WhatsApp requiere una app en Meta con un número emisor; envío individual, no grupal.',
            'The notebook only processes data; the function builds and sends the PDF. WhatsApp needs a Meta app with a sender number; one-to-one, not group messages.',
          ),
        },
      ],
    },
    tech: ['SQL', 'ODBC', 'Excel', 'DAX', 'VBA'],
    github: '', live: '',
  },
  {
    id: 'kpi-query-library',
    name: L('KPIs en Consultas Listas', 'KPIs as Ready-made Queries'),
    category: L('Datos e Inteligencia de Negocios', 'Data & Business Intelligence'),
    status: 'implemented',
    build: 'self',
    disciplines: ['data'],
    description: L(
      'Las KPIs comerciales guardadas como consultas listas para actualizar, usadas para comparables de promociones y de listado foco.',
      'Commercial KPIs kept as ready-to-refresh queries, used for promotion and focus-list comparisons.',
    ),
    before: {
      big: L('Desde cero', 'From scratch'),
      text: L('Cada comparable de promociones o de listado foco del mes se armaba de nuevo.', 'Every promotion or monthly focus-list comparison was built again.'),
    },
    after: {
      big: L('Cambiar el combo', 'Swap the combo'),
      text: L('Las KPIs viven en consultas listas: se cambia lo que se quiere analizar y el resultado sale rápido.', 'KPIs live in ready-made queries: change what you want to analyse and the result comes out fast.'),
    },
    problem: L(
      'Cada vez que se quería analizar una promoción o el listado foco del mes, había que armar el comparable desde cero.',
      'Every time a promotion or the monthly focus list needed analysis, the comparison had to be built from scratch.',
    ),
    solution: L(
      'Cada KPI queda en una consulta lista. Para un análisis nuevo solo se cambia el combo o la lista que se quiere revisar y se actualiza.',
      'Each KPI lives in a ready-made query. For a new analysis, just change the combo or list to review and refresh.',
    ),
    howItWorks: [
      L('Una consulta por KPI, ya probada.', 'One tested query per KPI.'),
      L('Se cambia el combo o el listado a analizar.', 'Change the combo or list to analyse.'),
      L('Se actualiza y sale el comparable.', 'Refresh and the comparison is ready.'),
    ],
    role: L('Diseñé y escribí las consultas.', 'I designed and wrote the queries.'),
    tech: ['SQL', 'Databricks'],
    github: '', live: '',
  },
  {
    id: 'daily-opportunity',
    name: L('Hoja de Ruta de Oportunidad del Día', 'Daily Opportunity Route Sheet'),
    category: L('Datos e Inteligencia de Negocios', 'Data & Business Intelligence'),
    status: 'retired',
    build: 'self',
    disciplines: ['data'],
    description: L(
      'Una consulta de oportunidad del día para varias KPIs, entregada en un PDF que sirve de hoja de ruta al vendedor.',
      'A daily opportunity query across several KPIs, delivered as a PDF that works as the seller’s route sheet.',
    ),
    before: {
      big: L('¿A quién visito?', 'Who do I visit?'),
      text: L('El vendedor no veía qué clientes ya cumplían cada KPI y cuáles no.', 'Sellers could not see which customers already met each KPI and which did not.'),
    },
    after: {
      big: L('1 PDF', '1 PDF'),
      text: L('Una hoja de ruta del día con varias KPIs: qué clientes ya cumplieron y cuáles faltan.', 'A daily route sheet across several KPIs: which customers are done and which are pending.'),
    },
    problem: L(
      'El vendedor salía a ruta sin saber qué clientes ya habían cumplido cada KPI y en cuáles todavía había oportunidad.',
      'Sellers went on their route without knowing which customers had already met each KPI and where there was still opportunity.',
    ),
    solution: L(
      'Una consulta que cruza varias KPIs por cliente y las lleva a un PDF: quién ya cumplió y quién falta, para enfocar la visita.',
      'A query that crosses several KPIs per customer and puts them in a PDF: who is done and who is pending, to focus each visit.',
    ),
    role: L('Diseñé la consulta y el formato del PDF.', 'I designed the query and the PDF format.'),
    retiredReason: L(
      'Se dejó de lado al perder el acceso a notebooks. Para mantenerlo hacía falta además Azure Functions, de modo que el PDF no se generara consumiendo minutos de Databricks. Es una versión anterior: la idea sigue viva en una versión mejor.',
      'It was set aside when notebook access was lost. Keeping it would also have needed Azure Functions, so the PDF was not generated on Databricks minutes. It is an earlier version: the idea lives on in a better one.',
    ),
    tech: ['SQL', 'Databricks'],
    github: '', live: '',
  },
  {
    id: 'telegram-reports',
    name: L('Reporte Automático por Telegram', 'Automatic Report via Telegram'),
    category: L('Automatización de Negocios', 'Business Automation'),
    status: 'retired',
    build: 'self',
    disciplines: ['automation', 'data'],
    description: L(
      'Un reporte automatizado al 100 %: genera las imágenes y las envía por Telegram cada cierto número de horas.',
      'A 100% automated report: it renders the images and sends them via Telegram every few hours.',
    ),
    before: {
      big: L('A pedido', 'On request'),
      text: L('Los avances se armaban y se enviaban a mano.', 'Progress updates were put together and sent by hand.'),
    },
    after: {
      big: L('Cada X horas', 'Every X hours'),
      text: L('El reporte se generaba solo, como imágenes, y llegaba por Telegram con los avances al día.', 'The report built itself as images and arrived on Telegram with up-to-date progress.'),
    },
    problem: L('Tener los avances actualizados dependía de que alguien armara y enviara el reporte.', 'Having up-to-date progress depended on someone building and sending the report.'),
    solution: L(
      'Un flujo que consulta los datos, genera el reporte como imágenes y lo envía por Telegram cada X horas, sin intervención.',
      'A flow that queries the data, renders the report as images and sends it via Telegram every X hours, hands-off.',
    ),
    howItWorks: [
      L('Consulta los datos actualizados.', 'Queries the latest data.'),
      L('Genera el reporte como imágenes.', 'Renders the report as images.'),
      L('Lo envía por Telegram cada X horas.', 'Sends it via Telegram every X hours.'),
    ],
    role: L('Diseñé y construí el flujo completo.', 'I designed and built the whole flow.'),
    retiredReason: L(
      'Funcionó al 100 %, pero se dejó de usar porque Telegram no era un canal empresarial. Lo que aprendí: confirmar el canal aprobado antes de construir. La siguiente versión va por correo o Teams.',
      'It worked 100%, but was dropped because Telegram was not an approved business channel. Lesson: confirm the approved channel before building. The next version goes through email or Teams.',
    ),
    tech: ['SQL', 'Databricks', 'Telegram'],
    github: '', live: '',
  },
  {
    id: 'ecommerce-automation',
    name: L('Automatización de E-commerce', 'E-commerce Automation'),
    category: L('Automatización y Software', 'Automation & Software'),
    status: 'implemented',
    build: 'ai-led',
    disciplines: ['automation', 'software', 'data', 'ai'],
    description: L(
      'Un ecosistema de automatización diseñado para conectar las operaciones de e-commerce, el procesamiento de datos, los reportes y los flujos operativos.',
      'An automation ecosystem designed to connect e-commerce operations, data processing, reporting and operational workflows.',
    ),
    before: {
      big: L('A mano', 'By hand'),
      text: L(
        'Pedidos, envíos y reportes en herramientas distintas. Mover los datos a mano entre ellas retrasa el despacho.',
        'Orders, shipping and reports in different tools. Moving data between them by hand slows down fulfilment.',
      ),
    },
    after: {
      big: L('7 soluciones', '7 solutions'),
      text: L('conectadas en un mismo sistema, para que cada pedido avance sin volver a digitarlo.', 'connected in one system, so each order moves forward without retyping.'),
    },
    problem: L(
      'Los pedidos, los envíos y los reportes ocurren en herramientas distintas, y mover los datos a mano entre ellas retrasa el despacho.',
      'Orders, shipping and reporting each happen in a different tool, and moving data between them by hand slows down fulfilment.',
    ),
    solution: L(
      'Flujos y servicios en Python conectan la tienda, el chat de ventas, el registro de pedidos y la capa de reportes, para que cada pedido avance sin volver a digitarlo.',
      'Python workflows and services connect the store, the sales chat, the order records and the reporting layer, so each order moves forward without retyping.',
    ),
    fronts: [
      {
        name: L('Venta', 'Sales'),
        text: L('Lo que pasa en el chat, desde el primer mensaje hasta el pedido confirmado.', 'What happens in the chat, from the first message to the confirmed order.'),
        solutions: [
          {
            id: 'whatsapp-sales-bot', name: L('Bot vendedor por WhatsApp', 'WhatsApp sales bot'),
            disciplines: ['ai'], status: 'implemented', build: 'ai-led',
            before: L('Cada consulta dependía de que alguien estuviera libre para responder.', 'Every question depended on someone being free to answer.'),
            after: L('La IA resuelve dudas y cierra el pedido en el mismo chat.', 'AI answers questions and closes the order in the same chat.'),
          },
          {
            id: 'message-ab-lab', name: L('Laboratorio A/B de mensajes', 'Message A/B lab'),
            disciplines: ['data'], status: 'implemented', build: 'ai-led',
            before: L('La bienvenida y el seguimiento se elegían a ojo.', 'Welcome and follow-up messages were picked by gut feeling.'),
            after: L('Duelos de mensajes con panel de rendimiento y ganador declarado.', 'Message duels with a performance panel and a declared winner.'),
          },
        ],
      },
      {
        name: L('Operación', 'Operations'),
        text: L('Lo que pasa después del sí: registrar, despachar y facturar.', 'What happens after the yes: record, ship and invoice.'),
        solutions: [
          {
            id: 'multi-business-orders', name: L('Panel de pedidos multi-negocio', 'Multi-business order panel'),
            disciplines: ['software'], status: 'implemented', build: 'ai-led',
            before: L('Pedidos repartidos entre hojas de cálculo y chats.', 'Orders scattered across spreadsheets and chats.'),
            after: L('Un solo panel web, con los datos de cada negocio aislados.', 'One web panel, with each business’s data kept separate.'),
          },
          {
            id: 'batch-receipts', name: L('Emisión de boletas en lote', 'Batch receipt issuing'),
            disciplines: ['automation'], status: 'implemented', build: 'ai-led',
            before: L('Una boleta a la vez, a mano, en el portal de SUNAT.', 'One receipt at a time, by hand, on the tax authority (SUNAT) portal.'),
            after: L('103 boletas por corrida, leídas de un Excel de pedidos.', '103 receipts per run, read from an orders spreadsheet.'),
          },
        ],
      },
      {
        name: L('Inteligencia', 'Intelligence'),
        text: L('Lo que permite saber qué funciona y por qué.', 'What tells you what works and why.'),
        solutions: [
          {
            id: 'sales-attribution', name: L('Atribución de ventas', 'Sales attribution'),
            disciplines: ['data'], status: 'building', build: 'ai-led',
            before: L('No se sabía de qué anuncio venía cada pedido.', 'Nobody knew which ad each order came from.'),
            after: L('Cadena campaña → anuncio → chat → pedido, sellada al crear el pedido.', 'Campaign → ad → chat → order chain, stamped when the order is created.'),
          },
          {
            id: 'ai-traces', name: L('Trazas de la IA', 'AI traces'),
            disciplines: ['ai', 'data'], status: 'implemented', build: 'ai-led',
            before: L('Tres bugs críticos del bot que nadie veía.', 'Three critical bot bugs nobody could see.'),
            after: L('65 conversaciones reales trazadas paso a paso; los tres, corregidos.', '65 real conversations traced step by step; all three fixed.'),
          },
          {
            id: 'business-chat-query', name: L('Consulta del negocio por chat', 'Ask the business by chat'),
            disciplines: ['ai', 'software'], status: 'implemented', build: 'ai-led',
            before: L('Abrir el panel y buscar cada número.', 'Open the panel and look up every number.'),
            after: L('Se le pregunta al negocio desde un asistente de IA, vía MCP.', 'You ask the business from an AI assistant, through MCP.'),
          },
        ],
      },
    ],
    role: L(
      'Definí el problema y la solución de cada pieza, diseñé la arquitectura y el modelo de datos, dirigí a los agentes de IA que escribieron el código y revisé y probé el resultado antes de llevarlo a producción.',
      'I defined the problem and the solution for each piece, designed the architecture and the data model, directed the AI agents that wrote the code, and reviewed and tested the result before it went to production.',
    ),
    tech: ['Python', 'Django', 'n8n', 'APIs', 'LLMs', 'Excel', 'WooCommerce'],
    github: '', live: '',
  },
  {
    id: 'ai-copilot',
    name: L('Copiloto de KPIs sobre Databricks', 'KPI Copilot on Databricks'),
    category: L('Inteligencia Artificial y Datos', 'Artificial Intelligence & Data'),
    status: 'prototype',
    build: 'self',
    disciplines: ['ai', 'data'],
    description: L(
      'Un agente al que se le pide un reporte por chat: genera la consulta, la ejecuta sobre las tablas de Databricks y entrega el resultado.',
      'An agent you ask for a report by chat: it writes the query, runs it on the Databricks tables and returns the result.',
    ),
    before: {
      big: L('Escribir la consulta', 'Write the query'),
      text: L(
        'Para saber una cobertura o un volumen había que escribir la consulta a mano, conociendo las tablas y cómo se calcula cada KPI.',
        'To get a coverage or volume figure you had to write the query by hand, knowing the tables and how each KPI is calculated.',
      ),
    },
    after: {
      big: L('Preguntar', 'Just ask'),
      text: L('El agente arma la consulta desde cero, la ejecuta en Databricks y devuelve el resultado en una tabla.', 'The agent writes the query from scratch, runs it on Databricks and returns the result as a table.'),
    },
    problem: L(
      'Para saber una cobertura o un volumen había que escribir la consulta a mano, conociendo las tablas y cómo se calcula cada KPI.',
      'To get a coverage or volume figure you had to write the query by hand, knowing the tables and how each KPI is calculated.',
    ),
    solution: L(
      'Un agente con el contexto de cómo se calcula cada KPI y una herramienta de consulta a Databricks. Se le pide el reporte por chat, genera la consulta y entrega el resultado en tabla.',
      'An agent with the context of how each KPI is calculated and a Databricks query tool. You ask for the report by chat; it writes the query and returns the result as a table.',
    ),
    howItWorks: [
      L('Le doy al agente la definición de cada KPI.', 'I give the agent the definition of each KPI.'),
      L('El agente tiene una herramienta para consultar Databricks.', 'The agent has a tool to query Databricks.'),
      L('Pido por chat un reporte de coberturas o de volumen.', 'I ask by chat for a coverage or volume report.'),
      L('Genera la consulta desde cero y la ejecuta.', 'It writes the query from scratch and runs it.'),
      L('Devuelve el resultado en una tabla.', 'It returns the result as a table.'),
    ],
    role: L(
      'Diseñé el agente, escribí el contexto de las KPIs y conecté la herramienta de consulta. Lo armé en una cuenta de prueba, por eso hoy no hay demo en vivo.',
      'I designed the agent, wrote the KPI context and connected the query tool. I built it on a trial account, which is why there is no live demo today.',
    ),
    nextStep: {
      intro: L('En un entorno empresarial se le suman agentes que cambian el formato y envían el resultado.', 'In a business environment, more agents would change the format and send the result.'),
      options: [
        {
          title: L('Del chat al envío', 'From chat to delivery'),
          flow: [L('Pregunta en el chat', 'Question in the chat'), L('Consulta a Databricks', 'Databricks query'), L('Formato: tabla o PDF', 'Format: table or PDF'), L('Correo o Teams', 'Email or Teams')],
          text: L('Pendiente de una cuenta empresarial para montarlo.', 'Waiting for a business account to set it up.'),
        },
      ],
    },
    tech: ['Microsoft Copilot', 'Databricks', 'SQL', 'AI Agents'],
    github: '', live: '',
  },
  {
    id: 'management-platform',
    name: L('Plataforma de Gestión de Negocios', 'Business Management Platform'),
    category: L('Desarrollo de Software', 'Software Development'),
    status: 'concept',
    build: 'self',
    disciplines: ['software'],
    description: L(
      'Un concepto de plataforma web diseñado para centralizar las operaciones del negocio, gestionar la información y automatizar flujos administrativos repetitivos.',
      'A web-based platform concept designed to centralize business operations, manage information and automate repetitive administrative workflows.',
    ),
    before: {
      big: L('Digitar varias veces', 'Typing it twice'),
      text: L('Hojas de cálculo, chats y herramientas desconectadas. Nadie ve el panorama completo.', 'Spreadsheets, chats and disconnected tools. Nobody sees the whole picture.'),
    },
    after: {
      big: L('Un dueño por dato', 'One owner per record'),
      text: L('Aplicación web modular donde cada dato tiene un único dueño.', 'A modular web app where each piece of data has a single owner.'),
    },
    problem: L(
      'Las operaciones pequeñas funcionan con hojas de cálculo, chats y herramientas desconectadas: la misma información se digita varias veces y nadie ve el panorama completo.',
      'Small operations run on spreadsheets, chat threads and disconnected tools, so the same information is typed several times and nobody sees the whole picture.',
    ),
    solution: L(
      'Una aplicación web modular con núcleo en Django, servicios en FastAPI para integraciones y una base de datos SQL, donde cada dato tiene un único dueño.',
      'A modular web application with a Django core, FastAPI services for integrations and a SQL database, where each piece of data has a single owner.',
    ),
    tech: ['Python', 'Django', 'FastAPI', 'SQL'],
    github: '', live: '',
  },
];

/* ---------- Helpers: every number on the page comes from here. ---------- */

export const isSystem = (p: Project): boolean => !!p.fronts && p.fronts.length > 0;

export type SolutionRef = Solution & { front: Localized; parent: Project };
export const allSolutions = (list: Project[] = projects): SolutionRef[] =>
  list.flatMap((p) => (p.fronts ?? []).flatMap((f) => f.solutions.map((s) => ({ ...s, front: f.name, parent: p }))));

export const countSolutions = (p: Project) => (p.fronts ?? []).reduce((n, f) => n + f.solutions.length, 0);

export const matches = (
  item: { disciplines: Discipline[]; build: BuildMode },
  discipline: Discipline | 'all',
  build: BuildMode | 'all',
): boolean =>
  (discipline === 'all' || item.disciplines.includes(discipline)) && (build === 'all' || item.build === build);

export const allDisciplines: Discipline[] = ['automation', 'data', 'software', 'ai'];
