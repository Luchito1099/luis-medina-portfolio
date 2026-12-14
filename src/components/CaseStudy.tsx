import { useEffect, useRef, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLang } from '../i18n/LanguageContext';
import { countSolutions, isSystem, projects } from '../data/projects';
import type { Localized } from '../i18n/LanguageContext';
import { BeforeAfter, SolutionCard } from './Cards';
import { DemoBox } from './Demo';
import { BuildChip, DiscChips, StatusChip } from './ui';

const pad = (n: number) => String(n).padStart(2, '0');

/** A numbered block: title on the left, content on the right (one column on small screens). */
function Block({ n, title, children, dark = false }: { n: number; title: string; children: ReactNode; dark?: boolean }) {
  return (
    <section className={`grid gap-4 rounded-card p-6 sm:p-10 min-[820px]:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)] min-[820px]:gap-10 ${dark ? 'bg-deep text-on-navy' : 'border border-line bg-paper'}`}>
      <div>
        <p className={`font-mono text-xs ${dark ? 'text-accent' : 'text-ghost'}`}>{pad(n)}</p>
        <h3 className="mt-1 font-display text-[clamp(26px,3vw,36px)] font-bold leading-[1.05] tracking-[-0.03em]">{title}</h3>
      </div>
      <div className={`text-[17px] leading-relaxed ${dark ? 'text-on-navy-muted' : 'text-muted'}`}>{children}</div>
    </section>
  );
}

function Steps({ items }: { items: Localized[] }) {
  const { l } = useLang();
  return (
    <ol className="flex flex-col gap-2">
      {items.map((x, i) => (
        <li key={i} className="grid grid-cols-[2rem_1fr] gap-2 rounded-[14px] bg-soft px-4 py-3 text-ink">
          <span className="pt-0.5 font-mono text-xs text-ghost">{pad(i + 1)}</span>{l(x)}
        </li>
      ))}
    </ol>
  );
}

function Dots({ items, onDark = false }: { items: string[]; onDark?: boolean }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {items.map((x, i) => (
        <li key={i} className={`grid grid-cols-[14px_1fr] gap-2.5 ${onDark ? 'text-on-navy' : 'text-ink'}`}>
          <span className="mt-[0.55em] h-2 w-2 rounded-full bg-accent" aria-hidden="true" />{x}
        </li>
      ))}
    </ul>
  );
}

/** Full-screen case study with previous / next, so every project is one step away. */
export function CaseStudy({ index, onClose, onGo }: { index: number; onClose: () => void; onGo: (i: number) => void }) {
  const { t, l } = useLang();
  const p = projects[index];
  const total = projects.length;
  const prev = (index - 1 + total) % total;
  const next = (index + 1) % total;
  const scroller = useRef<HTMLDivElement>(null);
  const backRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    backRef.current?.focus();
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; before?.focus(); };
  }, []);
  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onGo(next);
      if (e.key === 'ArrowLeft') onGo(prev);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, next, prev, onClose, onGo]);

  const sys = isSystem(p);
  const sysDisciplines = sys ? new Set(p.fronts!.flatMap((f) => f.solutions.flatMap((s) => s.disciplines))).size : 0;

  // Sections without content are skipped and the numbering is recalculated.
  let n = 0;
  const k = () => ++n;

  return (
    <motion.div role="dialog" aria-modal="true" aria-labelledby="case-title" ref={scroller}
      className="fixed inset-0 z-50 overflow-y-auto bg-bg"
      initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 24 }} transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}>
      <div className="sticky top-0 z-10 pt-2.5 sm:pt-3">
        <div className="wrap">
          <div className="flex h-[58px] items-center justify-between gap-2 rounded-full border border-line bg-paper/90 pl-3 pr-1.5 backdrop-blur sm:pl-4">
            <button ref={backRef} onClick={onClose} className="flex min-h-[44px] items-center gap-2 rounded-full px-2 text-sm font-semibold hover:bg-soft">
              <ArrowLeft size={16} />{t.case.back}
            </button>
            <div className="flex items-center gap-1">
              <span className="mr-2 hidden font-mono text-xs text-muted sm:inline">{pad(index + 1)} / {pad(total)}</span>
              <button onClick={() => onGo(prev)} aria-label={t.case.prev} className="flex h-11 w-11 items-center justify-center rounded-full border border-line hover:border-ink"><ArrowLeft size={18} /></button>
              <button onClick={() => onGo(next)} aria-label={t.case.next} className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-bg hover:bg-navy2 dark:hover:bg-on-navy-muted"><ArrowRight size={18} /></button>
            </div>
          </div>
        </div>
      </div>

      <article className="wrap pb-16 pt-10 sm:pt-14">
        <div className="flex flex-wrap gap-1.5">
          {sys && <span className="chip border-transparent bg-gold-soft">{t.projects.system}</span>}
          <StatusChip status={p.status} /><BuildChip build={p.build} /><DiscChips list={p.disciplines} />
        </div>
        <h2 id="case-title" className="display mt-5 max-w-[16ch] text-[clamp(40px,7vw,88px)] leading-[0.98]">{l(p.name)}</h2>
        <p className="mt-5 max-w-[62ch] text-lg leading-relaxed text-muted sm:text-xl">{l(p.description)}</p>

        <div className="mt-8 rounded-card border border-line bg-paper p-2 sm:mt-10 sm:p-3"><BeforeAfter p={p} /></div>
        {p.demo && <DemoBox demo={p.demo} />}

        <div className="mt-6 flex flex-col gap-4 sm:gap-6">
          <Block n={k()} title={t.case.problem}><p>{l(p.problem)}</p></Block>
          {p.challenges?.length ? <Block n={k()} title={t.case.challenges}><Dots items={p.challenges.map(l)} /></Block> : null}
          <Block n={k()} title={t.case.solution}><p>{l(p.solution)}</p></Block>

          {sys && (
            <>
              <div className="grid gap-2.5 sm:grid-cols-3">
                {([[p.fronts!.length, t.case.fronts], [countSolutions(p), t.case.solutions], [sysDisciplines, t.case.disciplines]] as const).map(([v, label]) => (
                  <div key={label} className="card flex items-baseline gap-3 px-6 py-5">
                    <span className="display text-5xl leading-none">{v}</span><span className="text-sm text-muted">{label}</span>
                  </div>
                ))}
              </div>
              <section className="pt-6">
                <p className="label">{pad(k())} · {t.case.mapLabel}</p>
                <h3 className="h2 mt-3">{t.case.mapTitle}</h3>
                <div className="mt-6 grid gap-2.5 min-[980px]:grid-cols-3">
                  {p.fronts!.map((f) => (
                    <div key={f.name.en} className="flex flex-col gap-2.5 rounded-card bg-soft p-2.5 sm:p-3">
                      <header className="px-3 pb-2 pt-3">
                        <p className="label">{t.case.frontCount(f.solutions.length)}</p>
                        <h4 className="mt-1 font-display text-[28px] font-bold tracking-[-0.03em]">{l(f.name)}</h4>
                        <p className="mt-1 text-[15px] leading-snug text-muted">{l(f.text)}</p>
                      </header>
                      {f.solutions.map((s) => <SolutionCard key={s.id} s={s} />)}
                    </div>
                  ))}
                </div>
              </section>
            </>
          )}

          {p.howItWorks?.length ? <Block n={k()} title={t.case.howItWorks}><Steps items={p.howItWorks} /></Block> : null}

          {(p.role || p.build === 'ai-led') && (
            <Block n={k()} title={t.case.role}>
              {p.role && <p>{l(p.role)}</p>}
              {p.build === 'ai-led' && (
                <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  <div className="rounded-pane bg-deep p-5 text-on-navy"><h4 className="font-display text-lg font-bold">{t.case.meTitle}</h4><div className="mt-3 text-[15px]"><Dots items={t.case.me} onDark /></div></div>
                  <div className="rounded-pane bg-soft p-5 text-ink"><h4 className="font-display text-lg font-bold">{t.case.aiTitle}</h4><div className="mt-3 text-[15px]"><Dots items={t.case.ai} /></div></div>
                </div>
              )}
            </Block>
          )}

          {p.results?.length ? <Block n={k()} title={t.case.results} dark><Dots items={p.results.map(l)} onDark /></Block> : null}
          {p.status === 'retired' && p.retiredReason && <Block n={k()} title={t.case.retired}><p>{l(p.retiredReason)}</p></Block>}

          {p.nextStep && (
            <Block n={k()} title={t.case.nextStep}>
              <span className="label inline-flex rounded-full border border-dashed border-ghost px-3 py-1.5">{t.case.nextStepTag}</span>
              <p className="mt-4">{l(p.nextStep.intro)}</p>
              <div className="mt-5 flex flex-col gap-2.5">
                {p.nextStep.options.map((o, i) => (
                  <div key={i} className="rounded-pane bg-soft p-5">
                    <h4 className="font-display text-lg font-bold text-ink">{l(o.title)}</h4>
                    <ol className="mt-3 flex flex-col items-start gap-1.5 sm:flex-row sm:flex-wrap sm:items-center" aria-label={l(o.title)}>
                      {o.flow.map((f, j) => (
                        <li key={j} className="flex flex-col items-start gap-1.5 sm:flex-row sm:items-center">
                          {j > 0 && <span className="pl-3 font-bold text-ink sm:pl-0" aria-hidden="true"><span className="sm:hidden">↓</span><span className="hidden sm:inline">→</span></span>}
                          <span className="rounded-full bg-paper px-3 py-1.5 font-mono text-xs text-ink">{l(f)}</span>
                        </li>
                      ))}
                    </ol>
                    <p className="mt-3 text-[15px] leading-relaxed">{l(o.text)}</p>
                  </div>
                ))}
              </div>
            </Block>
          )}

          {p.video && (
            <Block n={k()} title={t.case.video}>
              <video className="w-full rounded-pane" src={p.video} controls preload="metadata" />
            </Block>
          )}

          <Block n={k()} title={t.case.tech}>
            <div className="flex flex-wrap gap-1.5">{p.tech.map((x) => <span key={x} className="chip-fill">{x}</span>)}</div>
            {(p.github || p.live) && (
              <div className="mt-5 flex flex-wrap gap-2">
                {p.github && <a className="btn-line" href={p.github} target="_blank" rel="noreferrer">{t.case.github}<ArrowUpRight size={16} /></a>}
                {p.live && <a className="btn-line" href={p.live} target="_blank" rel="noreferrer">{t.case.live}<ArrowUpRight size={16} /></a>}
              </div>
            )}
          </Block>

          <button onClick={() => onGo(next)} className="group mt-2 flex flex-col gap-5 rounded-card bg-deep px-6 py-10 text-left text-on-navy sm:flex-row sm:items-end sm:justify-between sm:px-14 sm:py-16">
            <span>
              <span className="label text-on-navy-muted">{t.case.nextLabel}</span>
              <span className="display mt-3 block text-[clamp(32px,5vw,64px)] leading-[1.02]">{l(projects[next].name)}</span>
              <span className="mt-4 block max-w-[52ch] text-on-navy-muted">{l(projects[next].after.big)} — {l(projects[next].after.text)}</span>
            </span>
            <span className="btn-gold shrink-0 self-start sm:self-auto">{t.case.go}<ArrowRight size={16} /></span>
          </button>
          <p className="label hidden normal-case tracking-normal lg:block">{t.case.hint}</p>
        </div>
      </article>
    </motion.div>
  );
}
