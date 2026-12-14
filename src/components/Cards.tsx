import { ArrowRight } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import { isSystem, type Project, type SolutionRef, type Solution } from '../data/projects';
import { BuildChip, CountUp, DiscChips, StatusChip, Struck, num } from './ui';

/** Long words get a smaller size, and the "before" loses its strike line. */
const isLong = (s: string, max: number) => s.length > max;

/** The Before / After pair. Used on the index card and at the top of each case. */
export function BeforeAfter({ p, onOpen, inSystem = false }: { p: Project; onOpen?: () => void; inSystem?: boolean }) {
  const { t, l } = useLang();
  const before = l(p.before.big);
  const after = l(p.after.big);
  const longBefore = isLong(before, 8);
  const longAfter = isLong(after, 6);
  return (
    <div className="grid gap-2.5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)]">
      <div className={`flex min-h-[clamp(190px,24vw,300px)] flex-col justify-between gap-6 rounded-pane p-5 sm:p-8 ${inSystem ? 'bg-on-navy/10' : 'bg-soft'}`}>
        <span className={`self-start rounded-full px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] ${inSystem ? 'bg-on-navy/15 text-on-navy' : 'bg-paper text-ink'}`}>{t.projects.before}</span>
        <p className={`display break-words ${inSystem ? 'text-on-navy-muted' : 'text-ghost'} ${longBefore ? 'text-[clamp(28px,3.6vw,46px)] leading-none' : 'text-[clamp(40px,6.4vw,84px)] leading-[0.92] tracking-[-0.04em]'}`}>
          <Struck text={before} strike={!longBefore} />
        </p>
        <p className={`text-base leading-snug ${inSystem ? 'text-on-navy-muted' : 'text-muted'}`}>{l(p.before.text)}</p>
      </div>
      <div className="flex min-h-[clamp(190px,24vw,300px)] flex-col justify-between gap-6 rounded-pane bg-deep p-5 text-on-navy dark:ring-1 dark:ring-accent/25 sm:p-8">
        <span className="self-start rounded-full bg-accent px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#0E1B3A]">{t.projects.after}</span>
        <p className={`display break-words text-accent ${longAfter ? 'text-[clamp(36px,5.4vw,72px)] leading-[0.98]' : 'text-[clamp(64px,11vw,150px)] leading-[0.9] tracking-[-0.04em]'}`}>
          <CountUp text={after} />
        </p>
        <div className="flex flex-wrap items-end justify-between gap-x-5 gap-y-4">
          <p className="max-w-[38ch] text-base leading-snug text-on-navy-muted">{l(p.after.text)}</p>
          {onOpen && (
            <button onClick={onOpen} className="btn shrink-0 bg-on-navy text-sm text-[#0E1B3A] hover:bg-accent">
              {isSystem(p) ? t.projects.openSystem : t.projects.open}<ArrowRight size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export function ProjectCard({ p, index, onOpen }: { p: Project; index: number; onOpen: () => void }) {
  const { t, l } = useLang();
  const sys = isSystem(p);
  return (
    <article className={`flex flex-col gap-2.5 rounded-card border p-2 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_22px_48px_rgba(14,27,58,0.12)] sm:p-3 ${sys ? 'border-navy2 bg-navy2 text-on-navy' : 'border-line bg-paper'}`}>
      <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-2 pb-1 pt-3 sm:px-4">
        <h3 className="font-display text-[clamp(21px,2.6vw,30px)] font-bold leading-[1.1] tracking-[-0.02em]">
          <span className={`mr-2.5 font-mono text-[13px] font-normal tracking-normal ${sys ? 'text-accent' : 'text-ghost'}`}>{num(index)}</span>{l(p.name)}
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {sys && <span className="chip border-transparent bg-accent text-[#0E1B3A]">{t.projects.system}</span>}
          <StatusChip status={p.status} onDark={sys} />
          <BuildChip build={p.build} onDark={sys} />
          <DiscChips list={p.disciplines} onDark={sys} />
        </div>
      </header>
      <BeforeAfter p={p} onOpen={onOpen} inSystem={sys} />
      {(sys || p.demo) && (
        <div className="flex flex-wrap items-center gap-1.5 px-2 pb-2 sm:px-4">
          {sys && p.fronts!.map((f) => <span key={f.name.en} className="chip border-transparent bg-on-navy/10 text-on-navy">{l(f.name)} · {f.solutions.length}</span>)}
          {p.demo && (
            <button type="button" onClick={onOpen}
              className={`ml-auto inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline ${sys ? 'text-accent' : 'text-ink'}`}>
              {t.case.demoCard}<ArrowRight size={16} />
            </button>
          )}
        </div>
      )}
    </article>
  );
}

/** Small card for a solution inside a system. With a parent, it links back to its system. */
export function SolutionCard({ s, parent, onOpenParent }: { s: Solution | SolutionRef; parent?: string; onOpenParent?: () => void }) {
  const { t, l } = useLang();
  return (
    <div className="flex flex-col gap-3.5 rounded-pane border border-line bg-paper p-5">
      <h4 className="font-display text-[21px] font-bold leading-[1.1] tracking-[-0.02em]">{l(s.name)}</h4>
      <div className="flex flex-col gap-1.5 text-[15px] leading-snug">
        <s className="text-muted decoration-ghost">{l(s.before)}</s>
        <p className="font-semibold"><span className="font-extrabold text-accent" aria-hidden="true">→ </span>{l(s.after)}</p>
      </div>
      <div className="mt-auto flex flex-wrap gap-1.5">
        <DiscChips list={s.disciplines} /><StatusChip status={s.status} /><BuildChip build={s.build} short />
      </div>
      {parent && onOpenParent && (
        <button onClick={onOpenParent} className="inline-flex min-h-[44px] items-center gap-1.5 self-start font-mono text-xs text-muted underline-offset-4 hover:text-ink hover:underline">
          {t.projects.partOf}: {parent}<ArrowRight size={13} />
        </button>
      )}
    </div>
  );
}
