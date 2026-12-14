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
    id: 'ecommerce-automation',
    name: L('Plataforma de Ventas con IA para E-commerce', 'AI Sales Platform for E-commerce'),
    category: L('Automatización, IA y Software', 'Automation, AI & Software'),
    status: 'implemented',
    build: 'ai-led',
    disciplines: ['automation', 'software', 'data', 'ai'],
    description: L(
      'La plataforma de mi tienda online: la IA responde y vende por WhatsApp, los pagos y la cobertura se ven al crear el pedido, los pedidos se validan en masa y las guías llegan solas a cada cliente.',
      'The platform behind my online store: AI answers and sells on WhatsApp, payments and delivery coverage show up while creating the order, orders are validated in bulk and shipping slips reach each customer on their own.',
    ),
    before: {
      big: L('+2.800 chats', '2,800+ chats'),
      text: L('nuevos al mes. La vendedora no alcanzaba a responder ni a hacer seguimiento a todos.', 'new chats a month. The sales rep could not answer or follow up on all of them.'),
    },
    after: {
      big: L('91 %', '91%'),
      text: L('de los mensajes los envía la IA. Una persona interviene solo en 1 de cada 10 chats.', 'of messages are sent by AI. A person steps in on only 1 in 10 chats.'),
    },
    problem: L(
      'Llegaban más mensajes de los que la vendedora podía responder y seguir. Además, confirmar pagos, revisar coberturas, validar pedidos, hacer rótulos, mandar guías y medir la publicidad se hacía a mano.',
      'More messages came in than the sales rep could answer and follow up. On top of that, checking payments and coverage, validating orders, making labels, sending shipping slips and measuring ads were done by hand.',
    ),
    challenges: [
      L('No todos los chats se respondían ni tenían seguimiento: se perdían ventas y tiempo.', 'Not every chat got an answer or a follow-up: sales and time were lost.'),
      L('Para saber si llegó un pago, la vendedora tenía que llamar o escribir a preguntar.', 'To know whether a payment had arrived, the sales rep had to call or text and ask.'),
      L('Había varios couriers, pero no se sabía si la dirección estaba en su cobertura: se anulaban pedidos por estar fuera.', 'There were several couriers, but nobody knew whether an address was inside their coverage: orders got cancelled for being outside it.'),
      L('Con más pedidos, validarlos uno por uno en un chat ya no alcanzaba.', 'With more orders, validating them one by one in a chat was no longer enough.'),
      L('Los rótulos de envío se escribían a mano, y cada guía era una captura que se mandaba cliente por cliente.', 'Shipping labels were handwritten, and each slip was a screenshot sent customer by customer.'),
      L('Los pedidos web necesitan llamada, y llamar desde la plataforma exige un permiso que muchos clientes no dan.', 'Web orders need a call, and calling from the platform requires a permission many customers refuse.'),
      L('Saber si la publicidad era rentable obligaba a cruzar pedidos y gasto a mano. Se reaccionaba tarde.', 'Knowing whether ads paid off meant matching orders and spend by hand. Reactions came late.'),
      L('No se sabía si cada mejora al bot ayudaba o empeoraba las ventas.', 'Nobody knew whether each bot change helped or hurt sales.'),
      L('Cada mejora trajo subproblemas: encontrar qué fallaba y en qué orden debían pasar las cosas.', 'Every improvement brought sub-problems: finding what was failing and in what order things had to happen.'),
    ],
    solution: L(
      'Una plataforma propia que conecta WhatsApp, la tienda web, los pagos, los couriers, la publicidad de Meta y el almacén. La IA atiende los chats y la vendedora solo entra en las preguntas complejas.',
      'An in-house platform that connects WhatsApp, the web store, payments, couriers, Meta ads and the warehouse. AI handles the chats and the sales rep only steps in on complex questions.',
    ),
    fronts: [
      {
        name: L('Venta', 'Sales'),
        text: L('Del primer mensaje al pago.', 'From the first message to the payment.'),
        solutions: [
          {
            id: 'whatsapp-sales-bot', name: L('IA que responde y vende por WhatsApp', 'AI that answers and sells on WhatsApp'),
            disciplines: ['ai', 'automation'], status: 'implemented', build: 'ai-led',
            before: L('Más de 2.800 chats al mes, y no todos se respondían ni tenían seguimiento.', 'Over 2,800 chats a month, and not all of them got an answer or a follow-up.'),
            after: L('La IA envía el 91 % de los mensajes y participa en el 86 % de los cierres, también a las 4 a. m.', 'AI sends 91% of messages and takes part in 86% of closed sales, even at 4 a.m.'),
          },
          {
            id: 'web-order-extension', name: L('Extensión para confirmar pedidos web', 'Web order confirmation extension'),
            disciplines: ['software', 'automation'], status: 'implemented', build: 'ai-led',
            before: L('Cada pedido web: escribir el mensaje, pasar los datos, llamar y registrar el pedido a mano.', 'Each web order: write the message, copy the details, call and record the order by hand.'),
            after: L('Dentro de WhatsApp Web, con un clic se envía el mensaje y los datos del cliente, se llama y se crea el pedido.', 'Inside WhatsApp Web, one click sends the message and the customer details, places the call and creates the order.'),
          },
          {
            id: 'payment-alerts', name: L('App de pagos recibidos', 'Payments received app'),
            disciplines: ['software', 'automation'], status: 'implemented', build: 'ai-led',
            before: L('Para saber si llegó un pago había que llamar o escribir a preguntar.', 'To know whether a payment arrived you had to call or text and ask.'),
            after: L('Una app lee los pagos que llegan al celular y los avisa en la plataforma a todo el equipo.', 'An app reads the payments that reach the phone and announces them on the platform to the whole team.'),
          },
        ],
      },
      {
        name: L('Envíos', 'Shipping'),
        text: L('Del pedido a la guía en manos del cliente.', 'From the order to the slip in the customer’s hands.'),
        solutions: [
          {
            id: 'delivery-coverage', name: L('Cobertura de entrega en el mapa', 'Delivery coverage on the map'),
            disciplines: ['software', 'data'], status: 'implemented', build: 'ai-led',
            before: L('No se sabía si la dirección estaba en la cobertura del courier: se anulaban pedidos.', 'Nobody knew whether an address was inside the courier’s coverage: orders got cancelled.'),
            after: L('Al crear el pedido dice si hay cobertura y elige el courier más barato. Un mapa muestra zonas y agencias cercanas.', 'When an order is created it says whether there is coverage and picks the cheapest courier. A map shows zones and nearby agencies.'),
          },
          {
            id: 'order-validation', name: L('Mesa de validación de pedidos', 'Order validation desk'),
            disciplines: ['software'], status: 'implemented', build: 'ai-led',
            before: L('Con más pedidos, validarlos uno por uno en un chat no alcanzaba.', 'With more orders, validating them one by one in a chat was not enough.'),
            after: L('Un espacio para revisar cientos de pedidos a la vez, con lo que falta marcado, y exportarlos por courier.', 'A space to review hundreds of orders at once, with what is missing flagged, and export them per courier.'),
          },
          {
            id: 'shipping-labels', name: L('Rótulos en PDF', 'PDF shipping labels'),
            disciplines: ['automation'], status: 'implemented', build: 'ai-led',
            before: L('Los datos de cada envío se escribían a mano.', 'Each shipment’s details were handwritten.'),
            after: L('Un botón genera el PDF de cada cliente en varios tamaños, para la impresora térmica o la normal.', 'One button generates each customer’s PDF in several sizes, for the thermal or the regular printer.'),
          },
          {
            id: 'courier-tracking', name: L('Rastreo y guías de envío en un clic', 'One-click tracking and shipping slips'),
            disciplines: ['automation'], status: 'implemented', build: 'ai-led',
            before: L('Capturar cada guía, subirla y mandarla cliente por cliente, y seguir quién faltaba pagar.', 'Screenshot each slip, upload it and send it customer by customer, while tracking who still owed money.'),
            after: L('Un scraper trae cada envío con su guía y su clave, y un botón manda todas las guías a sus clientes.', 'A scraper brings in every shipment with its slip and pickup code, and one button sends every slip to its customer.'),
          },
        ],
      },
      {
        name: L('Control', 'Control'),
        text: L('Saber qué funciona, cuánto se gana y con qué se cuenta.', 'Knowing what works, what you earn and what you have.'),
        solutions: [
          {
            id: 'ab-versus', name: L('Versus: comparar antes de cambiar', 'Versus: compare before you change'),
            disciplines: ['data', 'ai'], status: 'implemented', build: 'ai-led',
            before: L('No se sabía si una mejora al bot ayudaba o empeoraba.', 'Nobody knew whether a bot change helped or hurt.'),
            after: L('Duelos entre mensajes de bienvenida y entre configuraciones de la IA (reglas y catálogo), medidos con ventas reales.', 'Duels between welcome messages and between AI configurations (rules and catalog), measured with real sales.'),
          },
          {
            id: 'ad-profitability', name: L('Rentabilidad de la publicidad en el día', 'Same-day ad profitability'),
            disciplines: ['data'], status: 'implemented', build: 'ai-led',
            before: L('Contar pedidos y cruzarlos con el gasto a mano. Se reaccionaba tarde.', 'Count orders and match them with spend by hand. Reactions came late.'),
            after: L('El gasto de Meta llega cada 15 minutos, se compara con las ventas reales y avisa si el costo por pedido pasa la meta.', 'Meta spend arrives every 15 minutes, is compared with real sales, and an alert fires when cost per order goes over target.'),
          },
          {
            id: 'warehouse-stock', name: L('Almacén y stock', 'Warehouse and stock'),
            disciplines: ['software'], status: 'implemented', build: 'ai-led',
            before: L('No se sabía cuánto stock había.', 'Nobody knew how much stock there was.'),
            after: L('Una sección de almacén donde el stock se valida.', 'A warehouse section where stock is checked.'),
          },
        ],
      },
    ],
    howItWorks: [
      L('Llega un mensaje → la IA responde, hace seguimiento y registra el pedido. Si la pregunta es compleja, pasa a la vendedora.', 'A message arrives → AI answers, follows up and records the order. Complex questions go to the sales rep.'),
      L('La IA responde con un listado de reglas y el catálogo de productos que le damos.', 'AI answers using a list of rules and the product catalog we give it.'),
      L('Pago al celular → la app lo lee y lo avisa en la plataforma a todo el equipo.', 'Payment to the phone → the app reads it and announces it on the platform to the whole team.'),
      L('Pedido web → en WhatsApp Web, la extensión envía el mensaje, llama y crea el pedido con un clic. Se llama desde WhatsApp normal porque llamar desde la plataforma exige un permiso que muchos clientes no dan, y el trato es más humano.', 'Web order → in WhatsApp Web, the extension sends the message, calls and creates the order in one click. Calls go through regular WhatsApp because calling from the platform needs a permission many customers refuse, and it feels more human.'),
      L('Dirección → la plataforma revisa la cobertura de cada courier y pone por defecto el más barato.', 'Address → the platform checks each courier’s coverage and defaults to the cheapest one.'),
      L('Mesa de validación → se revisan los pedidos en masa → rótulos en PDF y Excel por courier.', 'Validation desk → orders are reviewed in bulk → PDF labels and an Excel file per courier.'),
      L('Scraper → lee la plataforma de la agencia de envíos: pedidos nuevos y antiguos, guía y clave de entrega. Cada envío se vincula a su chat y un botón manda todas las guías.', 'Scraper → reads the shipping agency’s platform: new and old orders, slip and pickup code. Each shipment is linked to its chat and one button sends every slip.'),
      L('El rastreo tiene dos versiones: 100 % en línea, que usa un proxy nacional y por eso tiene costo, y una app de PC, que no lo tiene.', 'Tracking comes in two versions: fully online, which uses a local proxy and therefore costs money, and a desktop app, which does not.'),
      L('API de Meta cada 15 min → gasto contra ventas reales → métricas por anuncio y aviso si el costo por pedido pasa la meta.', 'Meta API every 15 min → spend vs real sales → metrics per ad and an alert when cost per order goes over target.'),
      L('Versus → cada cambio de bienvenida o de configuración de la IA se compara contra el anterior antes de quedarse.', 'Versus → every change to the welcome message or AI configuration is compared against the previous one before it stays.'),
    ],
    role: L(
      'Definí el problema y la solución de cada pieza, diseñé la arquitectura y el modelo de datos, dirigí a los agentes de IA que escribieron el código y revisé y probé el resultado antes de usarlo en la tienda.',
      'I defined the problem and the solution for each piece, designed the architecture and the data model, directed the AI agents that wrote the code, and reviewed and tested the result before using it in the store.',
    ),
    results: [
      L('En un mes: más de 2.800 chats nuevos, respondidos casi en su totalidad.', 'In one month: over 2,800 new chats, almost all of them answered.'),
      L('La IA envió el 91 % de los mensajes; una persona intervino en el 10 % de los chats.', 'AI sent 91% of messages; a person stepped in on 10% of chats.'),
      L('La IA participó en el 86 % de los cierres. Cerró sola el 16 %, y este mes ya va en 20 %.', 'AI took part in 86% of closed sales. It closed 16% on its own, and this month it is already at 20%.'),
      L('Este mes se proyecta un 20 % más de chats sin sumar vendedores.', 'This month is projected to bring 20% more chats with no extra sales staff.'),
      L('La IA vende también de madrugada: entran pedidos a las 4 a. m.', 'AI sells at night too: orders come in at 4 a.m.'),
      L('Las guías llegan a todos los clientes con un botón, sin capturas.', 'Slips reach every customer with one button, no screenshots.'),
    ],
    nextStep: {
      intro: L('La próxima integración reemplaza el scraping por una conexión directa.', 'The next integration replaces scraping with a direct connection.'),
      options: [
        {
          title: L('Courier por API', 'Courier via API'),
          flow: [L('Pedido validado', 'Validated order'), L('API del courier', 'Courier API'), L('Estado en vivo', 'Live status'), L('Aviso al cliente', 'Customer notice')],
          text: L('Seguimiento en vivo de cada pedido, sin depender de leer la web del courier.', 'Live tracking of every order, without relying on reading the courier’s website.'),
        },
      ],
    },
    tech: ['Python', 'Django', 'WhatsApp Cloud API', 'Meta Marketing API', 'LLMs', 'Playwright', 'Chrome Extension', 'Android', 'Electron', 'Leaflet'],
    github: '', live: '',
  },
  {
    id: 'bulk-receipts',
    name: L('Emisión Masiva de Boletas Electrónicas', 'Bulk Electronic Receipt Issuing'),
    category: L('Automatización y RPA', 'Automation & RPA'),
    status: 'implemented',
    build: 'ai-led',
    disciplines: ['automation', 'software'],
    description: L(
      'Un robot que emite boletas en el portal de SUNAT a partir de un Excel. Lo construí grabando mis propios pasos: hice dos boletas a mano y el script guardó cada clic y cada elemento.',
      'A robot that issues receipts on the tax authority (SUNAT) portal from a spreadsheet. I built it by recording my own steps: I issued two receipts by hand and the script saved every click and every element.',
    ),
    before: {
      big: L('Una a una', 'One by one'),
      text: L('Cada boleta se llenaba a mano en el portal. A más ventas, más boletas.', 'Each receipt was filled in by hand on the portal. More sales meant more receipts.'),
    },
    after: {
      big: L('103 boletas', '103 receipts'),
      text: L('en una sola corrida, solo cargando un Excel.', 'in a single run, just by loading a spreadsheet.'),
    },
    problem: L(
      'Cada boleta se emitía a mano en el portal de SUNAT. Con más ventas, el tiempo para hacer boletas crecía al mismo ritmo.',
      'Each receipt was issued by hand on the SUNAT portal. As sales grew, the time spent on receipts grew at the same pace.',
    ),
    challenges: [
      L('El portal no tiene una opción para emitir boletas en lote.', 'The portal has no option to issue receipts in bulk.'),
      L('Un robot que busca los botones por su posición se rompe con cualquier cambio de la página.', 'A robot that finds buttons by their position breaks with any change to the page.'),
      L('Si una boleta falla, hay que saber cuál y por qué, sin repetir las que ya salieron.', 'If a receipt fails, you need to know which one and why, without repeating the ones already issued.'),
    ],
    solution: L(
      'Un script que graba mis pasos mientras emito boletas a mano: cada clic, cada campo y lo que hay debajo de cada elemento, como su id o su nombre. Con esa grabación el robot repite el proceso con los datos de cada fila del Excel.',
      'A script that records my steps while I issue receipts by hand: every click, every field and what sits under each element, such as its id or name. With that recording, the robot repeats the process using the data in each spreadsheet row.',
    ),
    howItWorks: [
      L('Grabación → emito 2 boletas a mano y el script guarda cada paso y los datos de cada elemento (id, nombre).', 'Recording → I issue 2 receipts by hand and the script saves each step and each element’s data (id, name).'),
      L('Con esa grabación se arma el robot: encuentra cada elemento por sus datos, no por su posición, y por eso es más robusto.', 'That recording becomes the robot: it finds each element by its data, not its position, which makes it sturdier.'),
      L('Plantilla de Excel → una fila por boleta.', 'Spreadsheet template → one row per receipt.'),
      L('Se carga el Excel en la app de escritorio y se elige la velocidad, de «lento y seguro» a «rápido», ajustable en plena corrida.', 'Load the spreadsheet in the desktop app and pick the speed, from “slow and safe” to “fast”, adjustable mid-run.'),
      L('El robot emite cada boleta y lleva la cuenta de emitidas, fallidas y monto acumulado.', 'The robot issues each receipt and tracks issued, failed and running total.'),
      L('Guarda capturas y el detalle técnico de cada paso para revisar las que fallan. Se puede detener en cualquier momento.', 'It keeps screenshots and the technical detail of each step to review failures. It can be stopped at any time.'),
    ],
    role: L(
      'Tuve la idea de grabar mis propios pasos para construir el robot, diseñé el proceso y la app, dirigí a la IA que escribió el código y lo probé con boletas reales.',
      'I came up with recording my own steps to build the robot, designed the process and the app, directed the AI that wrote the code and tested it with real receipts.',
    ),
    results: [
      L('103 boletas en una sola corrida, a partir de un Excel.', '103 receipts in a single run, from one spreadsheet.'),
      L('Unos 59 segundos por boleta a velocidad máxima, sin nadie frente a la pantalla.', 'About 59 seconds per receipt at top speed, with nobody at the screen.'),
      L('Cada falla queda con su captura y su detalle, lista para revisar.', 'Every failure is saved with its screenshot and detail, ready to review.'),
    ],
    tech: ['Python', 'RPA', 'Web scraping', 'Excel'],
    github: '', live: '',
  },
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
