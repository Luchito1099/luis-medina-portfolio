import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import type { Lang } from '../i18n/translations';

export function Logo() {
  return <a href="#top" className="text-lg font-semibold tracking-tight" aria-label="Luis Medina">LM<span className="text-accent">.</span></a>;
}

/** Day / night switch. The initial theme is set in index.html before the page paints. */
function ThemeToggle() {
  const { t } = useLang();
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));
  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next ? '#0E1013' : '#FFFFFF');
    try { localStorage.setItem('lm.theme', next ? 'dark' : 'light'); } catch { /* ignore */ }
  };
  return (
    <button onClick={toggle} aria-label={dark ? t.nav.toLight : t.nav.toDark} title={dark ? t.nav.toLight : t.nav.toDark}
      className="ml-1 flex h-11 w-11 items-center justify-center rounded-[4px] text-muted transition-colors hover:bg-soft hover:text-ink">
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}

export function Header() {
  const { t, lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const links = [['projects', t.nav.projects], ['profile', t.nav.profile], ['method', t.nav.method], ['contact', t.nav.contact]] as const;

  // Close the mobile menu with Escape or when the screen grows past the breakpoint.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const mq = matchMedia('(min-width: 768px)');
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener('keydown', onKey); mq.addEventListener('change', onMq);
    return () => { window.removeEventListener('keydown', onKey); mq.removeEventListener('change', onMq); };
  }, [open]);

  const langSwitch = (
    <div className="flex items-center font-mono text-xs" role="group" aria-label={t.nav.language}>
      {(['es', 'en'] as Lang[]).map((code, i) => (
        <span key={code} className="flex items-center">
          {i > 0 && <span className="text-line">/</span>}
          <button onClick={() => setLang(code)} aria-pressed={lang === code}
            className={`min-h-[44px] px-2 font-medium uppercase ${lang === code ? 'text-ink underline decoration-accent decoration-2 underline-offset-4' : 'text-muted hover:text-ink'}`}>
            {code}
          </button>
        </span>
      ))}
    </div>
  );

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg/90 backdrop-blur">
      <div className="wrap flex h-[60px] items-center justify-between gap-4">
        <Logo />
        <nav className="flex items-center gap-1 sm:gap-2" aria-label="Principal">
          <div className="hidden items-center md:flex">
            {links.map(([id, text]) => (
              <a key={id} href={`#${id}`} className="px-3 py-3 text-sm font-medium text-muted transition-colors hover:text-ink">{text}</a>
            ))}
          </div>
          <div className="ml-1 md:ml-2">{langSwitch}</div>
          <ThemeToggle />
          <button onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            className="flex h-11 w-11 items-center justify-center rounded-[4px] text-ink hover:bg-soft md:hidden">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </div>
      {open && (
        <div id="mobile-menu" className="border-t border-line bg-bg md:hidden">
          <ul className="wrap py-2">
            {links.map(([id, text], i) => (
              <li key={id} className="border-b border-line last:border-b-0">
                <a href={`#${id}`} onClick={() => setOpen(false)} className="flex min-h-[56px] items-center gap-4 text-lg font-medium">
                  <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, '0')}</span>{text}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
