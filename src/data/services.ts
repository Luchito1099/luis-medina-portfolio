import type { Localized } from '../i18n/LanguageContext';

import type { Discipline } from './projects';

export interface Service { id: Discipline; title: Localized; description: Localized; tech: string[]; }

export const services: Service[] = [
  {
    id: 'automation',
    title: { en: 'Business Automation', es: 'Automatización de Negocios' },
    description: {
      en: 'Designing automated workflows, integrating platforms and optimizing repetitive business processes.',
      es: 'Diseño de flujos automatizados, integración de plataformas y optimización de procesos repetitivos.',
    },
    tech: ['Python', 'n8n', 'APIs', 'RPA'],
  },
  {
    id: 'data',
    title: { en: 'Data Engineering & Analytics', es: 'Ingeniería de Datos y Analítica' },
    description: {
      en: 'Building data pipelines, transforming information, processing large datasets and developing business intelligence solutions.',
      es: 'Construcción de pipelines de datos, transformación de información, procesamiento de grandes volúmenes y soluciones de inteligencia de negocios.',
    },
    tech: ['SQL', 'Python', 'PySpark', 'Databricks', 'Power BI'],
  },
  {
    id: 'software',
    title: { en: 'Software Development', es: 'Desarrollo de Software' },
    description: {
      en: 'Developing internal tools, business applications, APIs, management systems and web-based solutions.',
      es: 'Desarrollo de herramientas internas, aplicaciones de negocio, APIs, sistemas de gestión y soluciones web.',
    },
    tech: ['Python', 'Django', 'FastAPI', 'Streamlit', 'JavaScript'],
  },
  {
    id: 'ai',
    title: { en: 'Artificial Intelligence', es: 'Inteligencia Artificial' },
    description: {
      en: 'Building AI-powered assistants, intelligent search systems, RAG architectures and automated business solutions.',
      es: 'Creación de asistentes con IA, sistemas de búsqueda inteligente, arquitecturas RAG y soluciones de negocio automatizadas.',
    },
    tech: ['Azure OpenAI', 'AI Search', 'LLMs', 'AI Agents'],
  },
];
