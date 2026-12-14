import { ArrowRight, Download } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import { services } from '../data/services';
import { process } from '../data/process';
import { stack } from '../data/stack';
import { experience } from '../data/experience';
import { aiMatrix, type StepOwner } from '../data/aiMatrix';
import { site } from '../data/site';
import { allSolutions, projects, type Discipline } from '../data/projects';
import { Reveal, SectionHead, num } from './ui';

export function WhatIDo({ onFilter }: { onFilter: (d: Discipline) => void }) {
  const { t, l } = useLang();
  return (
    <section id="what" className="wrap pb-16 sm:pb-24">
      <SectionHead n="02" label={t.what.label} title={t.what.title} />
      <div className="mt-8 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s, i) => {
          const np = projects.filter((p) => p.disciplines.includes(s.id)).length;
          const ns = allSolutions().filter((x) => x.disciplines.includes(s.id)).length;
          return (
            <Reveal key={s.id} delay={i * 0.05} className="card flex flex-col gap-3 p-6">
              <span className="font-mono text-xs text-ghost">{num(i)}</span>
              <h3 className="font-display text-2xl font-bold leading-[1.1] tracking-[-0.02em]">{l(s.title)}</h3>
              <p className="leading-relaxed text-muted">{l(s.description)}</p>
              <div className="flex flex-wrap gap-1.5">{s.tech.map((x) => <span key={x} className="chip-fill">{x}</span>)}</div>
              <a href="#projects" onClick={() => onFilter(s.id)} className="mt-auto inline-flex min-h-[44px] items-center gap-2 pt-3 text-[15px] font-semibold hover:underline hover:underline-offset-4">
                {t.what.see(np, ns)}<ArrowRight size={16} className="shrink-0" />
              </a>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

const cell: Record<StepOwner, string> = {
  me: 'bg-deep text-on-navy',
  mix: 'bg-[linear-gradient(135deg,rgb(var(--c-deep))_50%,rgb(var(--c-accent))_50%)] text-on-navy',
  ai: 'bg-accent text-[#0E1B3A]',
};

export function Method() {
  const { t, l } = useLang();
  return (
    <section id="method" className="wrap pb-16 sm:pb-24">
      <SectionHead n="03" label={t.method.label} title={t.method.title} />
      <ol className="mt-8 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {process.map((s, i) => {
          const last = i === process.length - 1;
          return (
            <li key={s.title.en} className={`flex flex-col gap-2 rounded-card p-6 ${last ? 'bg-deep text-on-navy' : 'card'}`}>
              <span className={`font-mono text-xs ${last ? 'text-accent' : 'text-ghost'}`}>{num(i)}</span>
              <h3 className="font-display text-2xl font-bold tracking-[-0.02em]">{l(s.title)}</h3>
              <p className={`text-[15px] font-semibold leading-snug ${last ? 'text-on-navy' : 'text-ink'}`}>{l(s.summary)}</p>
              <p className={`text-[15px] leading-relaxed ${last ? 'text-on-navy-muted' : 'text-muted'}`}>{l(s.detail)}</p>
            </li>
          );
        })}
      </ol>

      <div className="card mt-2.5 grid gap-6 p-6 sm:p-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]">
        <div>
          <p className="label">{t.method.criteriaLabel}</p>
          <h3 className="mt-2 font-display text-[clamp(26px,3vw,36px)] font-bold leading-[1.05] tracking-[-0.03em]">{t.method.criteriaTitle}</h3>
        </div>
        <div>
          <ol className="flex flex-col gap-2">
            {t.method.criteria.map((x, i) => (
              <li key={i} className="grid grid-cols-[2rem_1fr] gap-2 rounded-[14px] bg-soft px-4 py-3 leading-relaxed">
                <span className="pt-0.5 font-mono text-xs text-ghost">{num(i)}</span>{x}
              </li>
            ))}
          </ol>
          <p className="mt-3 text-muted">{t.method.criteriaClose}</p>
        </div>
      </div>

      {/* Where AI comes in: one row per discipline, one cell per method step. */}
      <div className="mt-16 sm:mt-20">
        <SectionHead label={t.ai.label} title={t.ai.title}>
          <p className="mt-4 max-w-[62ch] text-lg leading-relaxed text-muted sm:text-xl">{t.ai.body}</p>
        </SectionHead>
        <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted" aria-label={t.ai.label}>
          {(['me', 'mix', 'ai'] as const).map((o) => (
            <li key={o} className="flex items-center gap-2"><span className={`h-3.5 w-6 rounded ${cell[o]}`} aria-hidden="true" />{t.ai.legend[o]}</li>
          ))}
        </ul>
        {/* On phones the cells only fit the step number, so the names are listed once here. */}
        <ol className="mt-4 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-muted sm:hidden">
          {process.map((s, i) => <li key={s.title.en}>{num(i)} {l(s.title)}</li>)}
        </ol>
        <div className="mt-5 flex flex-col gap-2.5">
          {aiMatrix.map((row) => (
            <div key={row.discipline} className="card grid gap-4 p-5 sm:p-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:items-center">
              <div>
                <h3 className="font-display text-2xl font-bold tracking-[-0.02em]">{l(row.name)}</h3>
                <p className="mt-1 text-[15px] leading-snug text-muted">{l(row.summary)}</p>
              </div>
              <ol className="grid grid-cols-5 gap-1.5">
                {row.steps.map((o, i) => (
                  <li key={i} className={`flex min-h-[64px] flex-col justify-between rounded-[10px] p-2 ${cell[o]}`} title={t.ai.legend[o]}>
                    <span className="font-mono text-[10px] opacity-80">{num(i)}</span>
                    <span className={`hidden truncate text-[13px] font-medium sm:block ${o === 'mix' ? 'self-start rounded bg-deep px-1' : ''}`}>{l(process[i].title)}</span>
                    <span className="sr-only">: {t.ai.legend[o]}</span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Profile() {
  const { t } = useLang();
  return (
    <section id="profile" className="wrap pb-16 sm:pb-24">
      <div className="card grid gap-8 p-6 sm:p-12 lg:grid-cols-2 lg:gap-16">
        <SectionHead n="04" label={t.profile.label} title={t.profile.title} />
        <div className="space-y-4 text-lg leading-relaxed text-muted">
          <p className="text-ink">{t.profile.p1}</p><p>{t.profile.p2}</p><p>{t.profile.p3}</p>
        </div>
      </div>
    </section>
  );
}

export function Stack() {
  const { t, l } = useLang();
  const mark = (lvl: 'write' | 'assist') => <span className={`h-2 w-2 shrink-0 rounded-full ${lvl === 'write' ? 'bg-ink' : 'border-2 border-ink'}`} aria-hidden="true" />;
  return (
    <section id="stack" className="wrap pb-16 sm:pb-24">
      <SectionHead n="05" label={t.stack.label} title={t.stack.title} />
      <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
        <li className="flex items-center gap-2">{mark('write')}{t.stack.legend.write}</li>
        <li className="flex items-center gap-2">{mark('assist')}{t.stack.legend.assist}</li>
      </ul>
      <div className="mt-5 grid grid-cols-2 gap-x-2.5 border-t border-line lg:grid-cols-5">
        {stack.map((g) => (
          <div key={g.group.en} className="border-b border-line px-1 py-5">
            <h3 className="font-semibold">{l(g.group)}</h3>
            <ul className="mt-3 space-y-1.5">
              {g.items.map(([name, lvl]) => (
                <li key={name} className="flex items-center gap-2.5 font-mono text-sm text-muted">
                  {mark(lvl)}{name}<span className="sr-only"> — {t.stack.legend[lvl]}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Experience() {
  const { t, l } = useLang();
  return (
    <section id="experience" className="wrap pb-16 sm:pb-24">
      {experience.map((r, i) => (
        <div key={i} className="card grid gap-8 p-6 sm:p-12 lg:grid-cols-2 lg:gap-16">
          <SectionHead n="06" label={t.experience.label} title={t.experience.title} />
          <div>
            <span className="chip border-transparent bg-gold-soft">{r.start ? `${r.start} — ${r.end || t.experience.present}` : (r.end || t.experience.present)}{r.company && ` · ${r.company}`}</span>
            <h3 className="mt-4 font-display text-xl font-bold tracking-[-0.02em]">{l(r.position)}</h3>
            <ul className="mt-4 border-t border-line">
              {[...r.responsibilities, ...r.achievements].map((x, k) => <li key={k} className="border-b border-line py-3.5 leading-relaxed text-muted">{l(x)}</li>)}
            </ul>
            {r.tech.length > 0 && <div className="mt-5 flex flex-wrap gap-1.5">{r.tech.map((x) => <span key={x} className="chip-fill">{x}</span>)}</div>}
            <div className="mt-6">
              {site.cvUrl
                ? <a className="btn-ink" href={site.cvUrl} target="_blank" rel="noreferrer"><Download size={16} />{t.experience.cv}</a>
                : <p className="font-mono text-xs text-muted">{t.experience.cvSoon}</p>}
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
