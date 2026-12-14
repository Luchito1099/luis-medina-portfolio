import { ArrowDown } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import { site } from '../data/site';
import { allDisciplines, allSolutions, projects } from '../data/projects';
import { CountUp } from './ui';

export function Hero() {
  const { t, l } = useLang();
  // Every figure is calculated from the data.
  const stats = [
    [projects.length, t.intro.stats.projects],
    [allSolutions().length, t.intro.stats.solutions],
    [allDisciplines.filter((d) => projects.some((p) => p.disciplines.includes(d))).length, t.intro.stats.disciplines],
    [projects.filter((p) => p.status === 'implemented').length, t.intro.stats.live],
  ] as const;

  return (
    <section id="top" className="wrap pb-12 pt-4 sm:pb-20 sm:pt-6">
      <div className="flex flex-col gap-6 rounded-card bg-deep px-5 pb-6 pt-7 text-on-navy sm:gap-8 sm:px-12 sm:pb-10 sm:pt-14 lg:px-16 lg:pt-20">
        <p className="inline-flex items-center gap-2.5 self-start rounded-full border border-on-navy/25 px-3.5 py-2 font-mono text-[13px] tracking-[0.04em] text-on-navy-muted">
          <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />{site.name} · {l(site.location)}
        </p>
        <h1 className="display max-w-[14ch] text-[clamp(40px,8.4vw,112px)] leading-[1.02] tracking-[-0.03em]">
          {t.intro.titleA}<span className="text-accent">{t.intro.titleB}</span>
        </h1>
        <p className="max-w-[60ch] text-lg leading-relaxed text-on-navy-muted sm:text-xl">{t.intro.body}</p>
        <div className="flex flex-wrap gap-2.5">
          <a href="#projects" className="btn-gold">{t.intro.seeProjects}<ArrowDown size={16} /></a>
          <a href="#contact" className="btn border border-on-navy/50 text-on-navy hover:bg-on-navy hover:text-[#0E1B3A]">{t.intro.contact}</a>
        </div>
        <dl className="mt-2 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-on-navy/15 pt-6 sm:mt-4 sm:grid-cols-4 sm:pt-8">
          {stats.map(([n, label]) => (
            <div key={label}>
              <dt className="sr-only">{label}</dt>
              <dd className="display text-[clamp(32px,4vw,48px)] leading-none"><CountUp text={String(n)} /></dd>
              <dd className="mt-1.5 text-sm leading-snug text-on-navy-muted" aria-hidden="true">{label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
