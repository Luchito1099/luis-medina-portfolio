import { useState } from 'react';
import { Moon, Sun } from 'lucide-react';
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
  const links = [['projects', t.nav.projects], ['profile', t.nav.profile], ['method', t.nav.method], ['contact', t.nav.contact]] as const;
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg/90 backdrop-blur">
      <div className="wrap flex h-[60px] items-center justify-between gap-4">
        <Logo />
        <nav className="flex items-center gap-1 sm:gap-2" aria-label="Principal">
          {links.map(([id, text], i) => (
            <a key={id} href={`#${id}`} className={`px-2 py-3 text-sm font-medium text-muted transition-colors hover:text-ink sm:px-3 ${i > 0 && i < 3 ? 'hidden md:block' : ''}`}>{text}</a>
          ))}
          <div className="ml-2 flex items-center font-mono text-xs" role="group" aria-label={t.nav.language}>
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
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
