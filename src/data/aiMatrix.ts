import type { Localized } from '../i18n/LanguageContext';
import type { Discipline } from './projects';

/**
 * "Where AI comes in": one row per discipline and one cell per method step,
 * in the same order as src/data/process.ts.
 * 'me' = I do it · 'mix' = me, with AI in parts · 'ai' = AI writes, I direct and review.
 */
export type StepOwner = 'me' | 'mix' | 'ai';

export interface AiMatrixRow {
  discipline: Discipline;
  name: Localized;
  summary: Localized;
  steps: [StepOwner, StepOwner, StepOwner, StepOwner, StepOwner];
}

export const aiMatrix: AiMatrixRow[] = [
  {
    discipline: 'data',
    name: { es: 'Datos y Analítica', en: 'Data & Analytics' },
    summary: { es: 'De punta a punta por mi cuenta: consultas, modelos y reportes.', en: 'End to end on my own: queries, models and reports.' },
    steps: ['me', 'me', 'me', 'me', 'me'],
  },
  {
    discipline: 'automation',
    name: { es: 'Automatización', en: 'Automation' },
    summary: { es: 'Armo los flujos yo; uso IA para piezas puntuales, como una macro.', en: 'I build the flows; I use AI for specific pieces, like a macro.' },
    steps: ['me', 'me', 'me', 'mix', 'me'],
  },
  {
    discipline: 'ai',
    name: { es: 'Inteligencia Artificial', en: 'Artificial Intelligence' },
    summary: { es: 'Diseño el asistente y sus reglas; el código es mixto.', en: 'I design the assistant and its rules; the code is mixed.' },
    steps: ['me', 'me', 'me', 'mix', 'me'],
  },
  {
    discipline: 'software',
    name: { es: 'Software', en: 'Software' },
    summary: { es: 'Defino arquitectura, datos y reglas. El código lo escribe la IA bajo mi dirección.', en: 'I define architecture, data and rules. AI writes the code under my direction.' },
    steps: ['me', 'me', 'me', 'ai', 'me'],
  },
];
