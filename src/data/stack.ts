import type { Localized } from '../i18n/LanguageContext';

/** Technology groups. No proficiency levels on purpose. */
export const stack: { group: Localized; items: string[] }[] = [
  { group: { en: 'Programming', es: 'Programación' }, items: ['Python', 'SQL', 'JavaScript'] },
  { group: { en: 'Data Engineering', es: 'Ingeniería de Datos' }, items: ['PySpark', 'Databricks', 'Pandas'] },
  { group: { en: 'Business Intelligence', es: 'Inteligencia de Negocios' }, items: ['Power BI', 'Excel'] },
  { group: { en: 'Automation', es: 'Automatización' }, items: ['n8n', 'APIs', 'RPA'] },
  { group: { en: 'Cloud', es: 'Nube' }, items: ['Microsoft Azure', 'Azure OpenAI'] },
  { group: { en: 'Software', es: 'Software' }, items: ['Django', 'FastAPI', 'Streamlit'] },
  { group: { en: 'AI', es: 'IA' }, items: ['LLMs', 'RAG', 'AI Agents'] },
];
