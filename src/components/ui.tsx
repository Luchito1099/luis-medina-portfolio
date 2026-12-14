import { useEffect, useRef, useState, type ReactNode } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'framer-motion';
import { useLang } from '../i18n/LanguageContext';
import type { BuildMode, Discipline, SolutionStatus } from '../data/projects';

export const num = (i: number) => String(i + 1).padStart(2, '0');

/** Section header: mono label with number, then a large display title. */
export function SectionHead({ n, label, title, onDark = false, children }: { n?: string; label: string; title: ReactNode; onDark?: boolean; children?: ReactNode }) {
  return (
    <div>
      <p className={`label ${onDark ? 'text-on-navy-muted' : ''}`}>{n && <>{n} · </>}{label}</p>
      <h2 className={`h2 mt-3 ${onDark ? 'text-on-navy' : ''}`}>{title}</h2>
      {children}
    </div>
  );
}

export function StatusChip({ status, onDark = false }: { status: SolutionStatus; onDark?: boolean }) {
  const { t } = useLang();
  return <span className={onDark ? 'chip border-transparent bg-on-navy/10 text-on-navy' : 'chip-fill'}>{t.status[status]}</span>;
}

/** Authorship: filled gold dot = own code, gold ring = directed by me, AI-written code. */
export function BuildChip({ build, onDark = false, short = false }: { build: BuildMode; onDark?: boolean; short?: boolean }) {
  const { t } = useLang();
  const dot = build === 'self' ? 'bg-accent' : 'border-2 border-accent';
  return (
    <span className={onDark ? 'chip border-transparent bg-on-navy/10 text-on-navy' : 'chip-fill'}>
      <span className={`h-2 w-2 rounded-full ${dot}`} aria-hidden="true" />{short ? t.buildShort[build] : t.build[build]}
    </span>
  );
}

export function DiscChips({ list, onDark = false }: { list: Discipline[]; onDark?: boolean }) {
  const { t } = useLang();
  return <>{list.map((d) => <span key={d} className={onDark ? 'chip border-on-navy/30 text-on-navy' : 'chip'}>{t.disc[d]}</span>)}</>;
}

/** Card reveal on scroll. Respects reduced motion through the app's MotionConfig. */
export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }} transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

/** "After" figure: if it starts with a number, it counts up once when it comes into view. */
export function CountUp({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -40px 0px' });
  const reduce = useReducedMotion();
  const m = text.match(/^(\D*?)(\d+)(.*)$/s);
  const target = m ? Number(m[2]) : 0;
  const [value, setValue] = useState(m && !reduce ? 0 : target);
  useEffect(() => {
    if (!m || reduce || !inView) return;
    const c = animate(0, target, { duration: Math.min(1.2, 0.4 + target / 120), ease: 'easeOut', onUpdate: (v) => setValue(Math.round(v)) });
    return () => c.stop();
  }, [inView]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!m) return <span ref={ref}>{text}</span>;
  return <span ref={ref} aria-label={text}><span aria-hidden="true">{m[1]}{value}{m[3]}</span></span>;
}

/** "Before" word: the strike line draws itself once when it comes into view. */
export function Struck({ text, strike }: { text: string; strike: boolean }) {
  if (!strike) return <>{text}</>;
  return (
    <span className="relative inline-block">
      {text}
      <motion.span aria-hidden="true" className="absolute left-0 right-0 top-[54%] block h-[0.06em] origin-left rounded-full bg-current"
        initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }} />
    </span>
  );
}
