import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Code2, Sparkles, X } from 'lucide-react';
import type { ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLang } from '../i18n/LanguageContext';
import { projects, type BuildMode, type Discipline, type Project, type ProjectStatus } from '../data/projects';
import { services } from '../data/services';
import { ProjectMockup } from './ProjectMockup';

const num = (i: number) => String(i + 1).padStart(2, '0');

function Status({ status }: { status: ProjectStatus }) {
  const { t } = useLang();
  const dot = { implemented: 'bg-ink', prototype: 'bg-accent', concept: 'border border-muted bg-bg' }[status];
  return <span className="label inline-flex items-center gap-2 text-ink"><span className={`h-2 w-2 rounded-full ${dot}`} />{t.projects.status[status]}</span>;
}

/** How the project was built: by me, or led by me and built with AI agents. */
function Build({ build, long = false }: { build: BuildMode; long?: boolean }) {
  const { t } = useLang();
  const Icon = build === 'ai-led' ? Sparkles : Code2;
  return (
    <span className={`label inline-flex items-center gap-1.5 ${build === 'ai-led' ? 'text-accent' : 'text-ink'}`}>
      <Icon size={13} aria-hidden="true" />{long ? t.projects.build[build] : t.projects.buildShort[build]}
    </span>
  );
}

function Links({ p }: { p: Project }) {
  const { t } = useLang();
  if (!p.github && !p.live) return null;
  return (
    <div className="flex flex-wrap gap-2">
      {p.github && <a className="btn-line" href={p.github} target="_blank" rel="noreferrer">{t.projects.github}<ArrowUpRight size={16} /></a>}
      {p.live && <a className="btn-line" href={p.live} target="_blank" rel="noreferrer">{t.projects.live}<ArrowUpRight size={16} /></a>}
    </div>
  );
}

/** Full-screen case study with previous / next, so every project is one step away. */
function CaseStudy({ index, onClose, onGo }: { index: number; onClose: () => void; onGo: (i: number) => void }) {
  const { t, l } = useLang();
  const p = projects[index];
  const total = projects.length;
  const prev = (index - 1 + total) % total;
  const next = (index + 1) % total;
  const scroller = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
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

  const Block = ({ n, title, children }: { n: string; title: string; children: ReactNode }) => (
    <div className="grid gap-3 border-t border-line py-7 sm:grid-cols-[180px_1fr]">
      <h3 className="label"><span className="mr-3 text-accent">{n}</span>{title}</h3>
      <div className="max-w-2xl text-lg leading-relaxed">{children}</div>
    </div>
  );
  const Bullets = ({ items }: { items: { es: string; en: string }[] }) => (
    <ul className="space-y-3">
      {items.map((x, i) => <li key={i} className="grid grid-cols-[14px_1fr] gap-3"><span className="mt-[0.8em] h-px w-3.5 bg-accent" aria-hidden="true" />{l(x)}</li>)}
    </ul>
  );
  // Sections are lettered in order, skipping any the project leaves empty.
  const sections = [
    { title: t.projects.problem, body: <p>{l(p.problem)}</p> },
    p.challenges?.length ? { title: t.projects.challenges, body: <Bullets items={p.challenges} /> } : null,
    { title: t.projects.solution, body: <p>{l(p.solution)}</p> },
    p.howItWorks?.length ? { title: t.projects.howItWorks, body: (
      <ol className="space-y-4">
        {p.howItWorks.map((x, i) => (
          <li key={i} className="grid grid-cols-[2rem_1fr] gap-3">
            <span className="pt-1 font-mono text-sm text-accent">{String(i + 1).padStart(2, '0')}</span>{l(x)}
          </li>
        ))}
      </ol>) } : null,
    p.role || p.build === 'ai-led' ? { title: t.projects.role, body: (
      <div className="space-y-4">
        <Build build={p.build} long />
        {p.role && <p>{l(p.role)}</p>}
        {p.build === 'ai-led' && <p className="text-base text-muted">{t.projects.buildNote}</p>}
      </div>) } : null,
    p.results?.length ? { title: t.projects.results, body: <Bullets items={p.results} /> } : null,
    p.nextStep ? { title: t.projects.nextStep, body: (
      <div className="space-y-6">
        <span className="label inline-flex items-center gap-2 border border-dashed border-muted px-2 py-1">{t.projects.nextStepTag}</span>
        <p>{l(p.nextStep.intro)}</p>
        {p.nextStep.options.map((o, i) => (
          <div key={i} className="border border-line bg-soft p-5 sm:p-6">
            <h4 className="font-medium">{l(o.title)}</h4>
            <ol className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center" aria-label={l(o.title)}>
              {o.flow.map((f, j) => (
                <li key={j} className="flex flex-col items-start gap-2 sm:flex-row sm:items-center">
                  {j > 0 && <ArrowRight size={14} className="hidden shrink-0 text-accent sm:block" aria-hidden="true" />}
                  {j > 0 && <span className="pl-3 font-mono text-xs text-accent sm:hidden" aria-hidden="true">↓</span>}
                  <span className="rounded-[4px] border border-line bg-bg px-2.5 py-1.5 font-mono text-xs">{l(f)}</span>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-base leading-relaxed text-muted">{l(o.text)}</p>
          </div>
        ))}
      </div>) } : null,
  ].filter((x): x is { title: string; body: JSX.Element } => x !== null);
  return (
    <motion.div role="dialog" aria-modal="true" aria-labelledby="case-title" ref={scroller}
      className="fixed inset-0 z-50 overflow-y-auto bg-bg"
      initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 24 }} transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}>
      <div className="sticky top-0 z-10 border-b border-line bg-bg/95 backdrop-blur">
        <div className="wrap flex h-[60px] items-center justify-between gap-3">
          <button ref={closeRef} onClick={onClose} className="flex min-h-[44px] items-center gap-2 text-sm font-medium hover:text-accent">
            <X size={18} />{t.projects.back}
          </button>
          <div className="flex items-center gap-1">
            <span className="label mr-2 hidden sm:inline">{num(index)} {t.projects.of} {num(total - 1)}</span>
            <button onClick={() => onGo(prev)} aria-label={t.projects.prev} className="flex h-11 w-11 items-center justify-center rounded-[4px] border border-line hover:border-ink"><ArrowLeft size={18} /></button>
            <button onClick={() => onGo(next)} aria-label={t.projects.next} className="flex h-11 w-11 items-center justify-center rounded-[4px] border border-line hover:border-ink"><ArrowRight size={18} /></button>
          </div>
        </div>
      </div>
      <article className="wrap pb-24 pt-10 sm:pt-16">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <span className="label text-accent">LM—{num(index)}</span>
          <span className="label">{l(p.category)}</span>
          <Status status={p.status} />
          <Build build={p.build} long />
        </div>
        <h2 id="case-title" className="mt-5 max-w-4xl text-4xl font-medium tracking-tight sm:text-6xl sm:leading-[1.02]" style={{ textWrap: 'balance' }}>{l(p.name)}</h2>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted sm:text-xl">{l(p.description)}</p>
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.25fr_0.75fr]">
          <figure>
            <div className="border border-line bg-soft p-4 sm:p-10"><ProjectMockup kind={p.mockup} /></div>
            <figcaption className="label mt-3 normal-case tracking-normal">{t.projects.mockup}</figcaption>
          </figure>
          <aside className="space-y-8 lg:pt-2">
            <div>
              <h3 className="label">{t.projects.technologies}</h3>
              <ul className="mt-3 border-t border-line">
                {p.tech.map((x) => <li key={x} className="border-b border-line py-2.5 font-mono text-sm">{x}</li>)}
              </ul>
            </div>
            <Links p={p} />
          </aside>
        </div>
        <div className="mt-12 border-b border-line">
          {sections.map((x, i) => <Block key={x.title} n={String.fromCharCode(65 + i)} title={x.title}>{x.body}</Block>)}
        </div>
        <button onClick={() => onGo(next)} className="group mt-12 flex w-full items-center justify-between gap-6 border border-ink p-6 text-left transition-colors hover:bg-ink hover:text-bg sm:p-9">
          <span>
            <span className="label group-hover:text-bg/70">{t.projects.next} — LM—{num(next)}</span>
            <span className="mt-2 block text-2xl font-medium tracking-tight sm:text-4xl">{l(projects[next].name)}</span>
          </span>
          <ArrowRight size={28} className="shrink-0" />
        </button>
        <p className="label mt-6 hidden normal-case tracking-normal lg:block">{t.projects.hint}</p>
      </article>
    </motion.div>
  );
}

export function ProjectIndex({ filter, setFilter }: { filter: Discipline | 'all'; setFilter: (f: Discipline | 'all') => void }) {
  const { t, l } = useLang();
  const [hover, setHover] = useState(0);
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const [docked, setDocked] = useState(false);
  const [build, setBuild] = useState<BuildMode | 'all'>('all');
  const sectionRef = useRef<HTMLElement>(null);

  // Deep link: #<project-id> opens that case study.
  useEffect(() => {
    const sync = () => {
      const id = window.location.hash.slice(1);
      const i = projects.findIndex((p) => p.id === id);
      setOpenIdx(i >= 0 ? i : null);
    };
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);
  // Show the quick dock only after the index has scrolled out of view above (not before reaching it).
  useEffect(() => {
    const el = sectionRef.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => setDocked(!e.isIntersecting && e.boundingClientRect.top < 0), { threshold: 0 });
    io.observe(el); return () => io.disconnect();
  }, []);

  const go = (i: number) => { setOpenIdx(i); try { window.location.hash = projects[i].id; } catch { /* ignore */ } };
  const close = () => { setOpenIdx(null); try { history.replaceState(null, '', '#projects'); } catch { /* ignore */ } };

  const visible = projects.map((p, i) => ({ p, i })).filter(({ p }) => (filter === 'all' || p.disciplines.includes(filter)) && (build === 'all' || p.build === build));
  const shown = visible.find((v) => v.i === hover) ?? visible[0];
  const filters: { id: Discipline | 'all'; text: string; count: number }[] = [
    { id: 'all', text: t.projects.all, count: projects.length },
    ...services.map((s) => ({ id: s.id, text: l(s.title), count: projects.filter((p) => p.disciplines.includes(s.id)).length })),
  ];

  return (
    <>
      <section id="projects" ref={sectionRef} className="border-t border-rule">
        <div className="wrap">
          <div className="flex flex-col gap-4 py-5 lg:flex-row lg:items-center lg:justify-between">
            <h2 className="label shrink-0 whitespace-nowrap text-ink">{t.projects.title} <span className="text-muted">({String(projects.length).padStart(2, '0')})</span></h2>
            <div className="relative -mx-5 sm:mx-0">
            <div className="flex gap-2 overflow-x-auto px-5 pr-12 [scrollbar-width:none] sm:flex-wrap sm:px-0 sm:pr-0 [&::-webkit-scrollbar]:hidden" role="group" aria-label={t.projects.title}>
              {filters.map((f) => (
                <button key={f.id} onClick={() => setFilter(f.id)} aria-pressed={filter === f.id}
                  className={`min-h-[40px] shrink-0 rounded-[4px] border px-3 text-sm font-medium transition-colors ${filter === f.id ? 'border-ink bg-ink text-bg' : 'border-line text-muted hover:border-ink hover:text-ink'}`}>
                  {f.text} <span className="font-mono text-xs opacity-70">{f.count}</span>
                </button>
              ))}
            </div>
            <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-bg to-transparent sm:hidden" aria-hidden="true" />
            </div>
          </div>
          {/* Only offered once there are projects of both kinds. */}
          {projects.some((p) => p.build === 'ai-led') && projects.some((p) => p.build === 'self') && (
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 pb-5" role="group" aria-label={t.projects.buildFilter}>
            <span className="label">{t.projects.buildFilter}</span>
            <div className="flex rounded-[4px] border border-line p-0.5">
              {(['all', 'self', 'ai-led'] as const).map((b) => {
                const count = b === 'all' ? projects.length : projects.filter((p) => p.build === b).length;
                return (
                  <button key={b} onClick={() => setBuild(b)} aria-pressed={build === b}
                    className={`min-h-[36px] rounded-[3px] px-3 text-sm font-medium transition-colors ${build === b ? 'bg-soft text-ink' : 'text-muted hover:text-ink'}`}>
                    {b === 'all' ? t.projects.all : t.projects.buildShort[b]} <span className="font-mono text-xs opacity-70">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>
          )}
          <div className="grid border-t border-line lg:grid-cols-[1.15fr_0.85fr]">
            <ol>
              {visible.map(({ p, i }) => {
                const on = shown?.i === i;
                return (
                  <li key={p.id} className="border-b border-line">
                    <button onClick={() => go(i)} onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)}
                      className="group grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 py-6 text-left sm:gap-7 sm:py-8 lg:pr-8">
                      <span className={`font-mono text-sm tabular-nums ${on ? 'text-accent' : 'text-muted'}`}>{num(i)}</span>
                      <span>
                        <span className="block text-2xl font-medium tracking-tight text-ink transition-colors sm:text-[2.1rem] sm:leading-tight lg:text-[1.85rem] xl:text-[2.1rem]" style={{ textWrap: 'balance' }}>{l(p.name).replace(/-/g, '\u2011')}</span>
                        <span className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1">
                          <span className="label">{l(p.category)}</span><Status status={p.status} /><Build build={p.build} />
                        </span>
                      </span>
                      <ArrowUpRight size={24} className={`transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${on ? 'text-accent' : 'text-muted'}`} />
                    </button>
                  </li>
                );
              })}
              {visible.length === 0 && <li className="py-10 text-muted">{t.projects.empty}</li>}
            </ol>
            {shown && (
              <aside className="hidden border-l border-line lg:block">
                <div className="sticky top-[76px] p-8">
                  <AnimatePresence mode="wait">
                    <motion.div key={shown.p.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
                      <div className="border border-line bg-soft p-5"><ProjectMockup kind={shown.p.mockup} /></div>
                      <p className="mt-5 leading-relaxed text-muted">{l(shown.p.description)}</p>
                      <p className="mt-4 font-mono text-xs text-ink">{shown.p.tech.join(' / ')}</p>
                      <button onClick={() => go(shown.i)} className="btn-ink mt-6">{t.projects.open}<ArrowRight size={16} /></button>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </aside>
            )}
          </div>
        </div>
      </section>

      {/* Quick dock: every project one tap away from anywhere on the page. */}
      <AnimatePresence>
        {docked && openIdx === null && (
          <motion.nav aria-label={t.projects.jump} initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 80, opacity: 0 }}
            className="fixed inset-x-0 bottom-4 z-30 mx-auto flex w-max max-w-[calc(100vw-24px)] items-center gap-1 rounded-[6px] bg-ink p-1.5 text-bg shadow-xl ring-1 ring-white/20 dark:ring-bg/40">
            <a href="#projects" className="flex min-h-[44px] items-center px-3 text-sm font-medium">{t.projects.title}</a>
            <span className="h-5 w-px bg-bg/20" />
            {projects.map((p, i) => (
              <button key={p.id} onClick={() => go(i)} title={l(p.name)} aria-label={l(p.name)}
                className="flex h-11 w-11 items-center justify-center rounded-[4px] font-mono text-sm text-bg/80 transition-colors hover:bg-accent hover:text-bg">{num(i)}</button>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>

      <AnimatePresence>{openIdx !== null && <CaseStudy index={openIdx} onClose={close} onGo={go} />}</AnimatePresence>
    </>
  );
}
