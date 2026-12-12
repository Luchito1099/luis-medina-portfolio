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
  const { t } = useLang();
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
  const field = 'mt-2 w-full rounded-[4px] border border-white/25 bg-transparent px-4 py-3 text-base text-white placeholder:text-white/40 focus:border-white focus:outline-none';
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => { setForm({ ...form, [k]: e.target.value }); setState('idle'); };
  const links = [{ href: site.linkedin, label: 'LinkedIn' }, { href: site.github, label: 'GitHub' }].filter((x) => x.href);

  return (
    <section id="contact" className="bg-[#17191D] text-white dark:border-t dark:border-line">
      <div className="wrap grid gap-12 py-16 sm:py-24 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="label text-white/60"><span className="mr-3 text-[#8FB4FF]">06</span>{t.contact.label}</p>
          <h2 className="mt-6 text-4xl font-medium tracking-tight sm:text-6xl sm:leading-[1.02]" style={{ textWrap: 'balance' }}>{t.contact.title}</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-white/70">{t.contact.body}</p>
          <ul className="mt-10 border-t border-white/15">
            {site.email && (
              <li className="border-b border-white/15"><a href={`mailto:${site.email}`} className="flex min-h-[56px] items-center justify-between gap-4 hover:text-[#8FB4FF]">
                <span className="label text-white/60">{t.contact.emailLabel}</span><span className="min-w-0 break-all text-right font-medium">{site.email}</span></a></li>
            )}
            {links.map((x) => (
              <li key={x.label} className="border-b border-white/15"><a href={x.href} target="_blank" rel="noreferrer" className="flex min-h-[56px] items-center justify-between gap-4 hover:text-[#8FB4FF]">
                <span className="font-medium">{x.label}</span><ArrowUpRight size={18} /></a></li>
            ))}
            {!site.email && links.length === 0 && <li className="py-4 text-sm text-white/60">{t.contact.pending}</li>}
          </ul>
        </div>
        <form onSubmit={onSubmit} noValidate>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="text-sm font-medium">{t.contact.name}<input className={field} value={form.name} onChange={set('name')} autoComplete="name" required /></label>
            <label className="text-sm font-medium">{t.contact.email}<input className={field} type="email" value={form.email} onChange={set('email')} autoComplete="email" required /></label>
          </div>
          <label className="mt-5 block text-sm font-medium">{t.contact.message}
            <textarea className={`${field} min-h-[160px] resize-y`} value={form.message} onChange={set('message')} placeholder={t.contact.placeholderMsg} required />
          </label>
          <button type="submit" className="btn mt-6 w-full bg-white text-[#17191D] hover:bg-[#2869E8] hover:text-white sm:w-auto">{t.contact.submit}<ArrowUpRight size={16} /></button>
          <div aria-live="polite">
            {state === 'error' && <p className="mt-4 text-sm font-medium text-[#FFB4AB]">{t.contact.required}</p>}
            {state === 'ready' && (
              <div className="mt-5 border border-white/20 p-4">
                <p className="text-sm font-medium">{t.contact.ready}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {mailto && <a href={mailto} className="btn border border-white/40 text-white hover:bg-white hover:text-[#17191D]"><Mail size={16} />{t.contact.open}</a>}
                  <button type="button" onClick={copy} className="btn border border-white/40 text-white hover:bg-white hover:text-[#17191D]">{copied ? <Check size={16} /> : <Copy size={16} />}{copied ? t.contact.copied : t.contact.copy}</button>
                </div>
                {site.email && <p className="mt-3 text-sm text-white/70">{t.contact.emailLabel}: {site.email}</p>}
              </div>
            )}
          </div>
        </form>
      </div>
      <footer className="border-t border-white/15">
        <div className="wrap flex flex-col gap-3 py-7 pb-24 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p><span className="text-white"><Logo /></span><span className="ml-4">{t.intro.tagline}</span></p>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-2"><span>© {new Date().getFullYear()} {site.name}. {t.footer.rights}</span><a href="#top" className="inline-flex min-h-[44px] items-center text-white hover:text-[#8FB4FF]">{t.footer.top} ↑</a></p>
        </div>
      </footer>
    </section>
  );
}
