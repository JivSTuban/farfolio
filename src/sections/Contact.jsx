/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from 'react';
import useSeen from '../hooks/useSeen.js';
import { person } from '../data/profile.js';

const DRAFT = 'contact-draft';
const store = (fn) => { try { return fn(window.sessionStorage); } catch { return null; } }; // storage can be blocked

// The error sits between the label and the box, as GOV.UK does it, so a phone keyboard never covers it.
const Field = ({ label, name, error, as: Tag = 'input', ...rest }) => (
  <div className="flex flex-col gap-2 text-lg">
    <label htmlFor={`contact-${name}`}>{label}</label>
    {error && <p id={`${name}-error`} className="text-base font-medium text-[#FF9A85]">{error}</p>}
    <Tag id={`contact-${name}`} name={name} required aria-invalid={error ? true : undefined} aria-describedby={error ? `${name}-error` : undefined} className={`field-input ${error ? 'border-[#FF9A85]' : ''}`} {...rest} />
  </div>
);

const HINTS = { name: 'Enter your name', email: 'Enter an email address like name@company.com', message: 'Enter your message' };

// What they typed goes along, so nobody writes it twice.
const mailto = (text = '') => `mailto:${person.email}${text ? `?body=${encodeURIComponent(text.slice(0, 1500))}` : ''}`;

const Contact = () => {
  const formRef = useRef(null);
  const draftId = useRef(null); // the same draft sent twice is mailed once
  const [monster, near] = useSeen(0.5);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | failed
  const [errors, setErrors] = useState({});

  const read = () => Object.fromEntries(new FormData(formRef.current));

  useEffect(() => {
    const draft = store((s) => JSON.parse(s.getItem(DRAFT)));
    for (const name of Object.keys(HINTS)) {
      const box = formRef.current.elements[name];
      if (draft?.[name] && !box.value) box.value = draft[name];
    }
  }, []);

  const showErrors = (found) => {
    setErrors(found);
    formRef.current.elements[Object.keys(HINTS).find((n) => found[n])]?.focus();
  };

  // The browser does the checking; only the message is ours.
  const handleInvalid = (e) => {
    e.preventDefault();
    showErrors(Object.fromEntries(Object.keys(HINTS).filter((n) => !formRef.current.elements[n].validity.valid).map((n) => [n, HINTS[n]])));
  };

  const handleInput = ({ target: { name } }) => {
    draftId.current = null;
    if (status !== 'sending') setStatus('idle');
    if (errors[name]) setErrors(({ [name]: _, ...rest }) => rest); // eslint-disable-line no-unused-vars
    store((s) => s.setItem(DRAFT, JSON.stringify(read())));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    setErrors({});
    setStatus('sending');
    draftId.current ??= crypto.randomUUID();
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ ...read(), id: draftId.current }),
        signal: AbortSignal.timeout(25_000),
      });
      if (res.status === 422) {
        setStatus('idle');
        return showErrors((await res.json()).errors);
      }
      if (!res.ok) throw new Error(`contact ${res.status}`);
      formRef.current.reset();
      draftId.current = null;
      store((s) => s.removeItem(DRAFT));
      setStatus('sent');
    } catch (error) {
      console.error(error);
      setStatus('failed'); // the text they typed stays in the form
    }
  };

  return (
    <section id="contact" className="bg-sun">
      <div className="wrap grid pt-20 lg:grid-cols-2 lg:gap-x-20 lg:pt-32">
        <h2 className="display text-[clamp(3.25rem,9.6vw,9.5rem)] lg:col-span-2">What’s eating your team’s day?</h2>
        <div className="flex min-w-0 flex-col lg:mt-12">
          <p className="mt-6 max-w-[30rem] text-xl font-medium leading-snug sm:text-2xl lg:mt-0">Tell me what you want built or automated, and I’ll reply by email.</p>
          <img
            ref={monster}
            src="/art/paper-monster.webp"
            srcSet="/art/paper-monster-s.webp 640w, /art/paper-monster.webp 1120w"
            sizes="(min-width: 1024px) 42vw, 88vw"
            width="1120"
            height="1120"
            loading="lazy"
            alt="Illustration: a shaggy monster made of receipts and folders, eating a desk calendar"
            className={`mx-auto -mb-6 mt-8 w-full max-w-[24rem] sm:max-w-[30rem] lg:mb-0 lg:mt-auto lg:max-w-[38rem] lg:pt-8 ${near ? 'munch' : ''}`}
          />
        </div>

        <div className="relative mb-20 self-start overflow-hidden rounded-xl bg-[#1D1B17] lg:mb-32 lg:mt-12 text-white shadow-[18px_28px_56px_-12px_rgb(60_38_0/0.55)]">
          <div className="flex gap-2 bg-[#35322C] p-3.5" aria-hidden="true">
            <div className="h-3 w-3 rounded-full bg-[#FF5F57]" />
            <div className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
            <div className="h-3 w-3 rounded-full bg-[#28C840]" />
          </div>
          <form ref={formRef} action="/api/contact" method="post" onSubmit={handleSubmit} onInput={handleInput} className="flex flex-col gap-5 p-5 sm:p-8">
            <Field label="Your name" name="name" type="text" autoComplete="name" maxLength={100} error={errors.name} onInvalid={handleInvalid} readOnly={status === 'sending'} />
            <Field label="Email address" name="email" type="email" autoComplete="email" maxLength={254} error={errors.email} onInvalid={handleInvalid} readOnly={status === 'sending'} />
            <Field label="Your message" name="message" as="textarea" rows={5} maxLength={5000} error={errors.message} onInvalid={handleInvalid} readOnly={status === 'sending'} style={{ resize: 'none' }} />
            <div className="absolute -left-[999rem]" aria-hidden="true"><label>Leave this empty<input type="text" name="leave_empty" tabIndex={-1} autoComplete="off" /></label></div>
            <button className="btn bg-sun text-lg text-ink disabled:opacity-60" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending...' : 'Send message'}
            </button>
            <p role="status" className="text-center text-base empty:hidden">
              {status === 'sent' && 'Sent. Thanks, I’ll reply to your email.'}
              {status === 'failed' && <>That didn’t send. Email me at <a className="underline" href={mailto(formRef.current?.elements.message.value)}>{person.email}</a>.</>}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
