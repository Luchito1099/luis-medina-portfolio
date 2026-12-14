import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import type { Project } from '../data/projects';

function CopyField({ label, value }: { label: string; value: string }) {
  const { t } = useLang();
  const [done, setDone] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(value); setDone(true); setTimeout(() => setDone(false), 1600); } catch { /* clipboard unavailable */ }
  };
  return (
    <div className="flex items-center justify-between gap-3 rounded-[12px] border border-on-navy/20 py-1.5 pl-4 pr-1.5">
      <div className="min-w-0">
        <p className="label text-on-navy-muted">{label}</p>
        <p className="truncate font-mono text-sm text-on-navy">{value}</p>
      </div>
      <button type="button" onClick={copy} aria-label={`${t.case.copy}: ${label}`}
        className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full px-3 text-sm text-on-navy hover:bg-on-navy/10">
        {done ? <Check size={16} /> : <Copy size={16} />}<span className="hidden xs:inline">{done ? t.case.copied : t.case.copy}</span>
      </button>
    </div>
  );
}

/** Live demo with its login, shown at the top of a case. */
export function DemoBox({ demo }: { demo: NonNullable<Project['demo']> }) {
  const { t, l } = useLang();
  return (
    <section className="mt-2.5 grid gap-6 rounded-card bg-deep p-5 text-on-navy sm:p-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-10">
      <div>
        <p className="label text-accent">{t.case.live}</p>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em]">{t.case.demoTitle}</h2>
        <p className="mt-2 leading-relaxed text-on-navy-muted">{l(demo.note)}</p>
        <a href={demo.url} target="_blank" rel="noreferrer" className="btn-gold mt-5">{t.case.demoOpen}<ArrowUpRight size={16} /></a>
      </div>
      <div className="grid content-start gap-2.5">
        {demo.users.map((u) => <CopyField key={u.user} label={`${t.case.demoUser} · ${l(u.role)}`} value={u.user} />)}
        <CopyField label={t.case.demoPass} value={demo.password} />
      </div>
    </section>
  );
}
