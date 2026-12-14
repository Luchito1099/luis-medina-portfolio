import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useLang } from '../i18n/LanguageContext';
import { allDisciplines, allSolutions, matches, projects, type BuildMode, type Discipline } from '../data/projects';
import { ProjectCard, SolutionCard } from './Cards';
import { CaseStudy } from './CaseStudy';
import { Reveal, SectionHead } from './ui';

function FilterPill({ on, onClick, text, count }: { on: boolean; onClick: () => void; text: string; count: number }) {
  return (
    <button onClick={onClick} aria-pressed={on}
      className={`pill ${on ? 'border-ink bg-ink text-bg' : 'border-line bg-paper text-ink hover:border-ink'}`}>
      {text} <span className={`font-mono text-xs font-normal ${on ? 'opacity-70' : 'text-muted'}`}>{count}</span>
    </button>
  );
}

export function ProjectIndex({ filter, setFilter }: { filter: Discipline | 'all'; setFilter: (f: Discipline | 'all') => void }) {
  const { t, l } = useLang();
  const [build, setBuild] = useState<BuildMode | 'all'>('all');
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  // Deep link: #<project-id> opens that case study.
  useEffect(() => {
    const sync = () => {
      const i = projects.findIndex((p) => p.id === window.location.hash.slice(1));
      setOpenIdx(i >= 0 ? i : null);
    };
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  const go = (i: number) => { setOpenIdx(i); try { window.location.hash = projects[i].id; } catch { /* ignore */ } };
  const close = () => { setOpenIdx(null); try { history.replaceState(null, '', '#projects'); } catch { /* ignore */ } };

  const visible = projects.map((p, i) => ({ p, i })).filter(({ p }) => matches(p, filter, build));
  const solutions = filter === 'all' && build === 'all' ? [] : allSolutions().filter((s) => matches(s, filter, build));
  const count = (d: Discipline | 'all', b: BuildMode | 'all') => projects.filter((p) => matches(p, d, b)).length;

  return (
    <>
      <section id="projects" className="wrap pb-16 sm:pb-24">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead n="01" label={t.projects.label} title={t.projects.title} />
          <div className="flex flex-col gap-2 lg:max-w-[560px] lg:items-end">
            <div className="flex flex-wrap gap-1.5 lg:justify-end" role="group" aria-label={t.projects.disciplineFilter}>
              <FilterPill on={filter === 'all'} onClick={() => setFilter('all')} text={t.projects.all} count={count('all', build)} />
              {allDisciplines.map((d) => <FilterPill key={d} on={filter === d} onClick={() => setFilter(d)} text={t.disc[d]} count={count(d, build)} />)}
            </div>
            <div className="flex flex-wrap gap-1.5 lg:justify-end" role="group" aria-label={t.projects.buildFilter}>
              <FilterPill on={build === 'all'} onClick={() => setBuild('all')} text={t.projects.anyBuild} count={count(filter, 'all')} />
              {(['self', 'ai-led'] as const).map((b) => <FilterPill key={b} on={build === b} onClick={() => setBuild(b)} text={t.buildShort[b]} count={count(filter, b)} />)}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:mt-10 sm:gap-6">
          {visible.map(({ p, i }) => (
            <Reveal key={p.id}><ProjectCard p={p} index={i} onOpen={() => go(i)} /></Reveal>
          ))}
          {visible.length === 0 && solutions.length === 0 && <p className="card p-8 text-lg text-muted">{t.projects.empty}</p>}
        </div>

        {solutions.length > 0 && (
          <div className="mt-12">
            <h3 className="font-display text-2xl font-bold tracking-[-0.02em] sm:text-3xl">{t.projects.inSystems}</h3>
            <p className="mt-2 text-muted">{t.projects.inSystemsBody}</p>
            <div className="mt-5 grid gap-2.5 [grid-template-columns:repeat(auto-fill,minmax(min(100%,270px),1fr))]">
              {solutions.map((s) => (
                <SolutionCard key={s.id} s={s} parent={l(s.parent.name)} onOpenParent={() => go(projects.indexOf(s.parent))} />
              ))}
            </div>
          </div>
        )}
      </section>

      <Levels />

      <AnimatePresence>{openIdx !== null && <CaseStudy index={openIdx} onClose={close} onGo={go} />}</AnimatePresence>
    </>
  );
}

/** "How it is organised": the three levels. */
function Levels() {
  const { t } = useLang();
  return (
    <section className="wrap pb-16 sm:pb-24" aria-labelledby="levels-title">
      <div className="rounded-card bg-deep px-5 py-10 text-on-navy sm:px-12 sm:py-14 lg:px-16">
        <p className="label text-on-navy-muted">{t.levels.label}</p>
        <h2 id="levels-title" className="h2 mt-3">{t.levels.title}</h2>
        <div className="mt-8 grid gap-2.5 md:grid-cols-3">
          {t.levels.items.map((x, i) => (
            <div key={x.name} className="rounded-pane border border-on-navy/15 bg-on-navy/5 p-5 sm:p-6">
              <p className="label text-accent">{t.levels.level} {i + 1}</p>
              <h3 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em]">{x.name}</h3>
              <p className="mt-2 leading-relaxed text-on-navy-muted">{x.text}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {i === 0 && allDisciplines.map((d) => <span key={d} className="chip border-transparent bg-on-navy/10 text-on-navy">{t.disc[d]}</span>)}
                {i === 1 && <span className="chip border-transparent bg-on-navy/10 text-on-navy">{t.levels.projectTag}</span>}
                {i === 2 && <span className="chip border-transparent bg-on-navy/10 text-on-navy">{t.levels.solutionTag}</span>}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-2.5 grid gap-2.5 md:grid-cols-2">
          <div className="rounded-pane bg-accent p-5 text-[#0E1B3A] sm:p-6">
            <h3 className="font-display text-xl font-bold">{t.levels.whenTitle}</h3>
            <p className="mt-1.5 leading-relaxed">{t.levels.whenText}</p>
          </div>
          <div className="rounded-pane bg-on-navy p-5 text-[#0E1B3A] sm:p-6">
            <h3 className="font-display text-xl font-bold">{t.levels.filterTitle}</h3>
            <p className="mt-1.5 leading-relaxed">{t.levels.filterText}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
