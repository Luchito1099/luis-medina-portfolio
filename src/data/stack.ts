import type { Localized } from '../i18n/LanguageContext';

/**
 * Technology groups, with two honest levels:
 *   'write'  = I write it from scratch
 *   'assist' = I handle it with AI support (I understand, modify and debug the code; AI does the writing)
 */
export type StackLevel = 'write' | 'assist';

export const stack: { group: Localized; items: [string, StackLevel][] }[] = [
  { group: { en: 'Programming', es: 'Programación' }, items: [['Python', 'write'], ['SQL', 'write'], ['JavaScript', 'assist']] },
  { group: { en: 'Data Engineering', es: 'Ingeniería de Datos' }, items: [['PySpark', 'write'], ['Databricks', 'write'], ['Pandas', 'write']] },
  { group: { en: 'Business Intelligence', es: 'Inteligencia de Negocios' }, items: [['Power BI', 'write'], ['Excel', 'write']] },
  { group: { en: 'Automation', es: 'Automatización' }, items: [['n8n', 'write'], ['APIs', 'write'], ['RPA', 'write']] },
  { group: { en: 'Cloud', es: 'Nube' }, items: [['Microsoft Azure', 'write'], ['Azure OpenAI', 'write']] },
  { group: { en: 'Software', es: 'Software' }, items: [['Django', 'assist'], ['FastAPI', 'assist'], ['Streamlit', 'write']] },
  { group: { en: 'AI', es: 'IA' }, items: [['LLMs', 'write'], ['RAG', 'write'], ['AI Agents', 'write']] },
];
