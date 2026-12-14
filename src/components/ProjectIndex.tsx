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

      <AnimatePresence>{openIdx !== null && <CaseStudy index={openIdx} onClose={close} onGo={go} />}</AnimatePresence>
    </>
  );
}
