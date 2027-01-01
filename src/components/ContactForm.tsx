'use client';

import { useEffect, useRef, useState, useTransition } from 'react';
import { useTranslations } from 'next-intl';
import { track } from '@vercel/analytics';
import { ArrowRight, Check } from 'lucide-react';
import { Link } from '@/navigation';
import { Button } from './ui/Button';
import { SITE } from '@/content/site';
import { sendContact, type ContactResult } from '@/app/actions/contact';
import { COMPANY_SIZES, CONTACT_FROM_KEY, TOPICS, type Topic } from '@/lib/contact-options';

// Fields are a tone inside the white card with a thin outline, so their edges
// stay visible to everyone; focus lifts them to the card colour and turns the
// outline accent.
const field =
  'mt-1.5 w-full rounded-xl border border-field bg-paper px-4 py-3 text-[15px] text-ink placeholder:text-muted transition-[background-color,border-color,box-shadow] duration-150 focus:border-accent focus:bg-card focus:outline-none';
const fieldErr = 'border-err! bg-card!';
const label = 'block text-sm font-medium text-ink';

type FieldName = 'name' | 'email' | 'message';
type Errors = Partial<Record<FieldName, string>>;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Choice pills for topic and company size: a tone, the chosen one in accent.
const pill = (on: boolean) =>
  `inline-flex cursor-pointer items-center rounded-full px-3.5 py-2 text-sm pointer-coarse:min-h-11 transition-colors duration-150 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent ${
    on ? 'bg-accent font-medium text-white' : 'bg-paper text-ink-2 hover:bg-accent-soft hover:text-ink'
  }`;

export function ContactForm({
  defaultTopic,
  termNames = {},
}: {
  /** Preselected topic. Left out, nothing is chosen for the visitor. */
  defaultTopic?: Topic;
  /** Glossary slug → term name (from termNames()), passed in so the glossary stays out of the bundle. */
  termNames?: Record<string, string>;
}) {
  const t = useTranslations('form');
  const [topic, setTopic] = useState<Topic | ''>(defaultTopic ?? '');
  const [size, setSize] = useState<string>(defaultTopic === 'startup' ? 'startup' : '');
  const [status, setStatus] = useState<'idle' | 'sent' | 'invalid' | 'error'>('idle');
  const [pending, startTransition] = useTransition();
  const isStartup = topic === 'startup';
  const [errors, setErrors] = useState<Errors>({});
  const messageRef = useRef<HTMLTextAreaElement>(null);
  // When the form appeared; the server drops submits that come too fast to be typed.
  const shownAt = useRef(0);
  useEffect(() => {
    shownAt.current = Date.now();
  }, []);

  // Prefill from where the visitor came from. Read after mount, so the page stays static.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    // Coming from a glossary prompt: the term waits in sessionStorage (read
    // once); ?tema=&pojem= in the URL works too.
    try {
      const from = JSON.parse(sessionStorage.getItem(CONTACT_FROM_KEY) ?? 'null') as Record<string, string> | null;
      sessionStorage.removeItem(CONTACT_FROM_KEY);
      for (const [k, v] of Object.entries(from ?? {})) if (v && !q.has(k)) q.set(k, v);
    } catch {
      // Storage blocked or malformed: no prefill.
    }
    const tema = TOPICS.find((x) => x === q.get('tema'));
    // eslint-disable-next-line react-hooks/set-state-in-effect -- URL and sessionStorage are read after hydration; the page stays static
    if (tema) setTopic(tema);
    const pojem = q.get('pojem') ?? '';
    const term = Object.hasOwn(termNames, pojem) ? termNames[pojem] : undefined;
    if (term && messageRef.current && !messageRef.current.value) {
      messageRef.current.value = `Přicházím ze slovníku (${term}). `;
    }
  }, [termNames]);

  // Our own checks instead of the browser's bubbles: the message sits under
  // the field in the site's type, and clears as soon as the field is edited.
  function validate(fd: FormData): Errors {
    const v = (k: FieldName) => String(fd.get(k) ?? '').trim();
    const out: Errors = {};
    if (!v('name')) out.name = t('required');
    if (!v('email')) out.email = t('required');
    else if (!EMAIL.test(v('email'))) out.email = t('emailInvalid');
    if (!v('message')) out.message = t('required');
    else if (v('message').length < 5) out.message = t('messageShort');
    return out;
  }

  function clear(name: FieldName) {
    if (errors[name]) setErrors((e) => ({ ...e, [name]: undefined }));
  }

  function fieldProps(name: FieldName) {
    const err = errors[name];
    return {
      name,
      'aria-invalid': err ? true : undefined,
      'aria-describedby': err ? `${name}-error` : undefined,
      onInput: () => clear(name),
    };
  }

  // A mistyped address is worth saying right away; an empty field is not.
  function checkEmail(e: React.FocusEvent<HTMLInputElement>) {
    const v = e.currentTarget.value.trim();
    if (v && !EMAIL.test(v)) setErrors((prev) => ({ ...prev, email: t('emailInvalid') }));
  }

  function errorText(name: FieldName) {
    return errors[name] ? (
      <span id={`${name}-error`} className="mt-1.5 block text-[13px] font-normal text-err">
        {errors[name]}
      </span>
    ) : null;
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const found = validate(fd);
    setErrors(found);
    const first = (['name', 'email', 'message'] as const).find((k) => found[k]);
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    const get = (k: string) => String(fd.get(k) ?? '');
    startTransition(async () => {
      // A failed request (offline, the bot check's script blocked) must not take
      // the page down: show the "write to us directly" message instead.
      const res = await sendContact({
        name: get('name'),
        email: get('email'),
        phone: get('phone'),
        company: get('company'),
        companySize: get('companySize'),
        topic,
        message: get('message'),
        website: get('website'),
        elapsed: shownAt.current ? Date.now() - shownAt.current : undefined,
      }).catch((err: unknown): ContactResult => {
        console.error('[ContactForm] send failed:', err);
        return { success: false, error: 'send' };
      });
      if (res.success) {
        track('contact_form_sent', { topic: topic || 'jine' });
        setStatus('sent');
      } else {
        setStatus(res.error === 'invalid' ? 'invalid' : 'error');
      }
    });
  }

  if (status === 'sent') {
    return (
      <div role="status" className="rounded-2xl bg-card p-8">
        <span className="inline-flex size-12 items-center justify-center rounded-full bg-accent-soft text-accent">
          <Check size={22} strokeWidth={2.25} aria-hidden />
        </span>
        <h3 className="mt-5 text-2xl text-ink">{t('successTitle')}</h3>
        <p className="mt-2 text-ink-2">{t('successBody')}</p>
        <Link href="/reference" className="group mt-6 inline-flex items-center gap-2 text-[15px] font-medium text-accent">
          {t('successNext')}
          <ArrowRight size={16} aria-hidden className="transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate data-cta-zone className="rounded-2xl bg-card p-6 sm:p-8">
      <fieldset>
        <legend className={label}>{t('topic')}</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {TOPICS.map((tp) => (
            <label
              key={tp}
              className={pill(topic === tp)}
            >
              <input
                type="radio"
                name="topic"
                value={tp}
                checked={topic === tp}
                onChange={() => {
                  setTopic(tp);
                  if (tp === 'startup') setSize('startup');
                  else if (size === 'startup') setSize('');
                }}
                className="sr-only"
              />
              {t(`topics.${tp}`)}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <label className={label}>
          {t('name')}
          <input {...fieldProps('name')} autoComplete="name" className={`${field} ${errors.name ? fieldErr : ''}`} />
          {errorText('name')}
        </label>
        <label className={label}>
          {t('email')}
          <input
            {...fieldProps('email')}
            onBlur={checkEmail}
            type="email"
            autoComplete="email"
            className={`${field} ${errors.email ? fieldErr : ''}`}
          />
          {errorText('email')}
        </label>
        <label className={`${label} sm:col-span-2`}>
          {t('company')}
          <input name="company" autoComplete="organization" className={field} />
        </label>
        <label className={`${label} sm:col-span-2`}>
          {t('phone')}
          <input name="phone" type="tel" autoComplete="tel" className={field} />
        </label>
        <fieldset className="sm:col-span-2">
          <legend className={label}>{t('companySize')}</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {COMPANY_SIZES.map((sz) => (
              <label key={sz} className={pill(size === sz)}>
                <input
                  type="radio"
                  name="companySize"
                  value={sz}
                  checked={size === sz}
                  onChange={() => setSize(sz)}
                  className="sr-only"
                />
                {t(`sizes.${sz}`)}
              </label>
            ))}
          </div>
        </fieldset>
        <label className={`${label} sm:col-span-2`}>
          {t('message')}
          <textarea
            {...fieldProps('message')}
            ref={messageRef}
            rows={5}
            placeholder={isStartup ? t('messagePlaceholderStartup') : t('messagePlaceholder')}
            className={`${field} resize-y ${errors.message ? fieldErr : ''}`}
          />
          {errorText('message')}
        </label>
        {/* Honeypot */}
        <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label>
            Web
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
      </div>

      {(status === 'invalid' || status === 'error') && (
        <p role="alert" className="mt-5 rounded-xl bg-err-soft px-4 py-3 text-sm text-err">
          {status === 'invalid'
            ? t('invalid')
            : t.rich('error', {
                mail: (chunks) => (
                  <a href={`mailto:${SITE.email}`} className="font-medium underline underline-offset-2">
                    {chunks}
                  </a>
                ),
              })}
        </p>
      )}

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-md text-pretty text-[13px] leading-relaxed text-muted">
          {t('consent')}{' '}
          <Link href="/ochrana-osobnich-udaju" className="whitespace-nowrap underline underline-offset-2 hover:text-ink">
            Zásady ochrany osobních údajů
          </Link>
          .
        </p>
        <Button type="submit" size="lg" arrow disabled={pending} className="shrink-0">
          {pending ? t('sending') : t('submit')}
        </Button>
      </div>
    </form>
  );
}
