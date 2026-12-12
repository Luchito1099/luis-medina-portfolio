import type { Localized } from '../i18n/LanguageContext';

export const process: { title: Localized; summary: Localized; detail: Localized }[] = [
  {
    title: { en: 'Discover', es: 'Descubrir' },
    summary: { en: 'Understand the business problem.', es: 'Entender el problema de negocio.' },
    detail: {
      en: 'I start with the people who live the process: what they do, where it hurts and what a good outcome looks like for them.',
      es: 'Empiezo con las personas que viven el proceso: qué hacen, dónde duele y cómo se ve un buen resultado para ellas.',
    },
  },
  {
    title: { en: 'Analyze', es: 'Analizar' },
    summary: { en: 'Identify inefficiencies, data requirements and opportunities.', es: 'Identificar ineficiencias, necesidades de datos y oportunidades.' },
    detail: {
      en: 'I map the current flow, find the manual steps and check what data exists, how reliable it is and what is missing.',
      es: 'Mapeo el flujo actual, encuentro los pasos manuales y reviso qué datos existen, qué tan confiables son y qué falta.',
    },
  },
  {
    title: { en: 'Design', es: 'Diseñar' },
    summary: { en: 'Define the architecture and solution strategy.', es: 'Definir la arquitectura y la estrategia de solución.' },
    detail: {
      en: 'I choose the simplest architecture that solves the problem and agree on scope before any code is written.',
      es: 'Elijo la arquitectura más simple que resuelve el problema y acuerdo el alcance antes de escribir código.',
    },
  },
  {
    title: { en: 'Develop', es: 'Desarrollar' },
    summary: { en: 'Build, integrate, automate and validate.', es: 'Construir, integrar, automatizar y validar.' },
    detail: {
      en: 'I build in small deliverables, connect the systems involved and validate the results against real cases.',
      es: 'Construyo en entregas pequeñas, conecto los sistemas involucrados y valido los resultados con casos reales.',
    },
  },
  {
    title: { en: 'Optimize', es: 'Optimizar' },
    summary: { en: 'Measure impact and continuously improve.', es: 'Medir el impacto y mejorar de forma continua.' },
    detail: {
      en: 'Once it is in use, I measure what changed and keep adjusting the solution as the business evolves.',
      es: 'Cuando ya está en uso, mido qué cambió y sigo ajustando la solución a medida que el negocio evoluciona.',
    },
  },
];
