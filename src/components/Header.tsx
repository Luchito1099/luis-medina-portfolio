import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import type { Lang } from '../i18n/translations';

/** Full name in the menu; "LM." stays for the favicon and the footer. */
export function Logo({ short = false }: { short?: boolean }) {
  return (
    <a href="#top" className="inline-flex min-h-[44px] items-center whitespace-nowrap font-display text-base font-extrabold tracking-[-0.02em] xs:text-lg" aria-label="Luis Medina">
      {short ? 'LM' : 'Luis Medina'}<span className="text-accent">.</span>
    </a>
  );
}

/** Day / night switch. The initial theme is set in index.html before the page paints. */
function ThemeToggle() {
  const { t } = useLang();
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));
  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next ? '#0A1226' : '#F5EFE3');
    try { localStorage.setItem('lm.theme', next ? 'dark' : 'light'); } catch { /* ignore */ }
  };
  return (
    <button onClick={toggle} aria-label={dark ? t.nav.toLight : t.nav.toDark} title={dark ? t.nav.toLight : t.nav.toDark}
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-ink transition-colors hover:bg-soft">
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}

export function Header() {
  const { t, lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const links = [['projects', t.nav.projects], ['what', t.nav.what], ['method', t.nav.method], ['stack', t.nav.stack], ['experience', t.nav.experience]] as const;

  // Close the mobile menu with Escape or when the screen grows past the breakpoint.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const mq = matchMedia('(min-width: 860px)');
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener('keydown', onKey); mq.addEventListener('change', onMq);
    return () => { window.removeEventListener('keydown', onKey); mq.removeEventListener('change', onMq); };
  }, [open]);

  const langSwitch = (
    <div className="flex items-center font-mono text-xs" role="group" aria-label={t.nav.language}>
      {(['es', 'en'] as Lang[]).map((code) => (
        <button key={code} onClick={() => setLang(code)} aria-pressed={lang === code}
          className={`min-h-[44px] min-w-[36px] px-1.5 font-medium uppercase ${lang === code ? 'text-ink underline decoration-accent decoration-2 underline-offset-4' : 'text-muted hover:text-ink'}`}>
          {code}
        </button>
      ))}
    </div>
  );

  return (
    <header className="sticky top-0 z-30 pt-2.5 sm:pt-3">
      <div className="wrap">
        <div className="rounded-full border border-line bg-paper/90 shadow-[0_1px_0_rgb(var(--c-line))] backdrop-blur">
          <div className="flex h-[58px] items-center justify-between gap-2 pl-5 pr-1.5 sm:pl-6">
            <Logo />
            <nav className="flex items-center gap-0.5" aria-label={t.nav.main}>
              <div className="hidden items-center nav:flex">
                {links.map(([id, text]) => (
                  <a key={id} href={`#${id}`} className="rounded-full px-3 py-3 text-[15px] font-medium text-ink transition-colors hover:bg-soft">{text}</a>
                ))}
              </div>
              {langSwitch}
              <ThemeToggle />
              <a href="#contact" className="btn-ink hidden min-h-[44px] px-4 text-sm nav:inline-flex">{t.nav.contact}</a>
              <button onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu"
                className="btn-ink min-h-[44px] px-4 text-sm nav:hidden">
                {open ? t.nav.close : t.nav.menu}
              </button>
            </nav>
          </div>
        </div>
        {open && (
          <div id="mobile-menu" className="card mt-2 overflow-hidden nav:hidden">
            <ul className="px-5 py-2">
              {[...links, ['contact', t.nav.contact] as const].map(([id, text], i) => (
                <li key={id} className="border-b border-line last:border-b-0">
                  <a href={`#${id}`} onClick={() => setOpen(false)} className="flex min-h-[54px] items-center gap-4 font-display text-xl font-bold">
                    <span className="font-mono text-xs font-normal text-muted">{String(i + 1).padStart(2, '0')}</span>{text}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
