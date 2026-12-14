import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { useLang } from '../i18n/LanguageContext';
import { site } from '../data/site';
import { Logo } from './Header';

/**
 * The form has no server behind it: it prepares the message and lets the visitor
 * send it from their own email app or copy it. To send directly, connect a form
 * service (Formspree, Resend, your own API) inside onSubmit.
 */
export function Contact() {
  const { t, l } = useLang();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [state, setState] = useState<'idle' | 'error' | 'ready'>('idle');
  const [copied, setCopied] = useState(false);

  const text = `${form.message}\n\n— ${form.name} (${form.email})`;
  const mailto = site.email ? `mailto:${site.email}?subject=${encodeURIComponent(`Portfolio — ${form.name}`)}&body=${encodeURIComponent(text)}` : '';
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setState(form.name.trim() && /\S+@\S+\.\S+/.test(form.email) && form.message.trim() ? 'ready' : 'error');
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { /* clipboard unavailable */ }
  };
  const field = 'mt-2 w-full rounded-[12px] border border-on-navy/25 bg-transparent px-4 py-3 text-base text-on-navy placeholder:text-on-navy/40 focus:border-accent focus:outline-none';
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => { setForm({ ...form, [k]: e.target.value }); setState('idle'); };
  const links = [{ href: site.linkedin, label: 'LinkedIn' }, { href: site.github, label: 'GitHub' }].filter((x) => x.href);

  return (
    <section id="contact" className="wrap pb-10">
      <div className="grid gap-10 rounded-card bg-deep px-5 py-10 text-on-navy sm:px-12 sm:py-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16 lg:px-16">
        <div>
          <p className="label text-on-navy-muted">07 · {t.contact.label}</p>
          <h2 className="display mt-4 text-[clamp(36px,6.4vw,84px)] leading-[1.0]">{t.contact.titleA}<span className="text-accent">{t.contact.titleB}</span></h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-on-navy-muted">{t.contact.body}</p>
          <div className="mt-8 flex flex-wrap gap-2.5">
            {site.email && <a href={`mailto:${site.email}`} className="btn-gold"><Mail size={16} />{site.email}</a>}
            {links.map((x) => (
              <a key={x.label} href={x.href} target="_blank" rel="noreferrer" className="btn border border-on-navy/50 text-on-navy hover:bg-on-navy hover:text-[#0E1B3A]">{x.label}<ArrowUpRight size={16} /></a>
            ))}
            {!site.email && links.length === 0 && <p className="text-sm text-on-navy-muted">{t.contact.pending}</p>}
          </div>
        </div>
        {site.email && <form onSubmit={onSubmit} noValidate className="self-start rounded-pane bg-on-navy/5 p-5 ring-1 ring-on-navy/15 sm:p-7">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="text-sm font-medium">{t.contact.name}<input className={field} value={form.name} onChange={set('name')} autoComplete="name" required /></label>
            <label className="text-sm font-medium">{t.contact.email}<input className={field} type="email" value={form.email} onChange={set('email')} autoComplete="email" required /></label>
          </div>
          <label className="mt-5 block text-sm font-medium">{t.contact.message}
            <textarea className={`${field} min-h-[150px] resize-y`} value={form.message} onChange={set('message')} placeholder={t.contact.placeholderMsg} required />
          </label>
          <button type="submit" className="btn-gold mt-6 w-full sm:w-auto">{t.contact.submit}<ArrowUpRight size={16} /></button>
          <div aria-live="polite">
            {state === 'error' && <p className="mt-4 text-sm font-medium text-[#FFB4AB]">{t.contact.required}</p>}
            {state === 'ready' && (
              <div className="mt-5 rounded-[14px] border border-on-navy/20 p-4">
                <p className="text-sm font-medium">{t.contact.ready}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {mailto && <a href={mailto} className="btn border border-on-navy/40 text-on-navy hover:bg-on-navy hover:text-[#0E1B3A]"><Mail size={16} />{t.contact.open}</a>}
                  <button type="button" onClick={copy} className="btn border border-on-navy/40 text-on-navy hover:bg-on-navy hover:text-[#0E1B3A]">{copied ? <Check size={16} /> : <Copy size={16} />}{copied ? t.contact.copied : t.contact.copy}</button>
                </div>
                {site.email && <p className="mt-3 text-sm text-on-navy-muted">{t.contact.emailLabel}: {site.email}</p>}
              </div>
            )}
          </div>
        </form>}
      </div>
      <footer className="flex flex-col gap-3 pb-4 pt-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p><span className="text-ink"><Logo short /></span><span className="ml-2">{t.intro.tagline}</span></p>
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span>© {new Date().getFullYear()} {site.name} · {l(site.location)}</span>
          <a href="#top" className="inline-flex min-h-[44px] items-center font-medium text-ink hover:underline hover:underline-offset-4">{t.footer.top} ↑</a>
        </p>
      </footer>
    </section>
  );
}
