import { ArrowRight, Download } from 'lucide-react';
import type { ReactNode } from 'react';
import { useLang } from '../i18n/LanguageContext';
import { services } from '../data/services';
import { process } from '../data/process';
import { stack } from '../data/stack';
import { experience } from '../data/experience';
import { site } from '../data/site';
import type { Discipline } from '../data/projects';

const num = (i: number) => String(i + 1).padStart(2, '0');

/** Shared section frame: heavy top rule, numbered label on the left, content on the right. */
function Sheet({ id, n, label, title, children }: { id: string; n: string; label: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="border-t border-rule">
      <div className="wrap grid gap-8 py-16 sm:py-24 lg:grid-cols-[220px_1fr] lg:gap-12">
        <p className="label text-ink"><span className="mr-3 text-accent">{n}</span>{label}</p>
        <div>
          <h2 className="h2 max-w-3xl">{title}</h2>
          {children}
        </div>
      </div>
    </section>
  );
}

export function Intro() {
  const { t, l } = useLang();
  return (
    <section id="top" className="wrap pb-12 pt-10 sm:pb-16 sm:pt-16">
      <div className="flex flex-wrap justify-between gap-x-8 gap-y-1">
        <p className="label text-ink">{site.name} — {l(site.location)}</p>
        <p className="label" style={{ textWrap: 'balance' }}>{t.intro.role}</p>
      </div>
      <h1 className="mt-8 max-w-5xl text-[2.5rem] font-medium leading-[1.02] tracking-tight sm:text-6xl md:text-7xl" style={{ textWrap: 'balance' }}>{t.intro.title}</h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{t.intro.body}</p>
    </section>
  );
}

export function Profile({ onFilter }: { onFilter: (d: Discipline) => void }) {
  const { t, l } = useLang();
  return (
    <Sheet id="profile" n="02" label={t.profile.label} title={t.profile.title}>
      <div className="mt-8 max-w-3xl space-y-4 text-lg leading-relaxed">
        <p>{t.profile.p1}</p><p className="text-muted">{t.profile.p2}</p><p className="text-muted">{t.profile.p3}</p>
      </div>
      <h3 className="label mt-14 text-ink">{t.profile.what}</h3>
      <div className="mt-4 border-t border-line">
        {services.map((s, i) => (
          <div key={s.id} className="grid gap-x-8 gap-y-2 border-b border-line py-6 md:grid-cols-[40px_240px_1fr]">
            <span className="font-mono text-sm text-accent">{num(i)}</span>
            <h4 className="text-xl font-medium tracking-tight">{l(s.title)}</h4>
            <div>
              <p className="leading-relaxed text-muted">{l(s.description)}</p>
              <p className="mt-3 font-mono text-xs">{s.tech.join(' / ')}</p>
              <a href="#projects" onClick={() => onFilter(s.id)} className="mt-3 inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-accent hover:text-ink">
                {t.profile.seeProjects}<ArrowRight size={15} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </Sheet>
  );
}

export function Method() {
  const { t, l } = useLang();
  return (
    <Sheet id="method" n="03" label={t.method.label} title={t.method.title}>
      <ol className="mt-10 grid gap-x-6 sm:grid-cols-2 xl:grid-cols-5">
        {process.map((s, i) => (
          <li key={s.title.en} className="relative border-t-2 border-ink py-5">
            <span className="font-mono text-sm text-accent">{num(i)}</span>
            <h3 className="mt-2 text-xl font-medium tracking-tight">{l(s.title)}</h3>
            <p className="mt-2 text-sm font-medium leading-snug">{l(s.summary)}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">{l(s.detail)}</p>
            {i < process.length - 1 && <ArrowRight size={16} className="absolute -top-[9px] right-0 hidden bg-bg pl-1 text-ink xl:block" aria-hidden="true" />}
          </li>
        ))}
      </ol>
    </Sheet>
  );
}

export function Stack() {
  const { t, l } = useLang();
  return (
    <Sheet id="stack" n="04" label={t.stack.label} title={t.stack.title}>
      <dl className="mt-10 border-t border-line">
        {stack.map((g) => (
          <div key={g.group.en} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[240px_1fr] sm:items-baseline">
            <dt className="text-base font-medium">{l(g.group)}</dt>
            <dd className="font-mono text-sm text-muted">{g.items.join('  /  ')}</dd>
          </div>
        ))}
      </dl>
    </Sheet>
  );
}

export function Experience() {
  const { t, l } = useLang();
  const List = ({ title, items }: { title: string; items: string[] }) => items.length === 0 ? null : (
    <div className="mt-6">
      <h4 className="label">{title}</h4>
      <ul className="mt-2 space-y-1.5">{items.map((x, k) => <li key={k} className="flex gap-3 leading-relaxed"><span className="font-mono text-accent">—</span>{x}</li>)}</ul>
    </div>
  );
  return (
    <Sheet id="experience" n="05" label={t.experience.label} title={t.experience.title}>
      <ol className="mt-10 border-t border-line">
        {experience.map((r, i) => (
          <li key={i} className="grid gap-4 border-b border-line py-7 md:grid-cols-[200px_1fr]">
            <div>
              <p className="font-mono text-sm">{r.start ? `${r.start} — ${r.end || t.experience.present}` : (r.end || t.experience.present)}</p>
              {r.company && <p className="mt-1 text-sm text-muted">{r.company}</p>}
            </div>
            <div>
              <h3 className="text-xl font-medium tracking-tight">{l(r.position)}</h3>
              <List title={t.experience.responsibilities} items={r.responsibilities.map(l)} />
              <List title={t.experience.achievements} items={r.achievements.map(l)} />
              {r.tech.length > 0 && <p className="mt-6 font-mono text-xs">{r.tech.join(' / ')}</p>}
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-8">
        {site.cvUrl
          ? <a className="btn-ink" href={site.cvUrl} target="_blank" rel="noreferrer"><Download size={16} />{t.experience.cv}</a>
          : <p className="label normal-case tracking-normal">{t.experience.cvSoon}</p>}
      </div>
    </Sheet>
  );
}
