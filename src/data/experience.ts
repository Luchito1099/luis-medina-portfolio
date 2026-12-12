import type { Localized } from '../i18n/LanguageContext';

/**
 * Professional experience. Replace the placeholders with real data.
 * Fields left empty ('' or []) are not shown. end: '' means "Present".
 */
export interface Role {
  position: Localized;
  company: string;
  start: string;   // e.g. '2023'
  end: string;     // e.g. '2025' or '' for present
  responsibilities: Localized[];
  achievements: Localized[];
  tech: string[];
}

export const experience: Role[] = [
  {
    position: { en: 'Commercial Analytics · Business Intelligence · Automation', es: 'Analítica Comercial · Inteligencia de Negocios · Automatización' },
    company: '',
    start: '',
    end: '',
    responsibilities: [
      { en: 'Commercial KPI reporting and analysis for sales teams.', es: 'Reportes y análisis de KPIs comerciales para equipos de ventas.' },
      { en: 'Data preparation and transformation for business intelligence.', es: 'Preparación y transformación de datos para inteligencia de negocios.' },
      { en: 'Automation of recurring reporting workflows.', es: 'Automatización de flujos de reportes recurrentes.' },
    ],
    achievements: [],
    tech: ['SQL', 'Python', 'PySpark', 'Databricks', 'Power BI', 'Excel'],
  },
];
