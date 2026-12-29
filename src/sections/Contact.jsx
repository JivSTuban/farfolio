/* eslint-disable react/prop-types */
import { lazy, useEffect, useRef, useState } from 'react';
import LazyScene from '../components/LazyScene.jsx';
import { firstSceneReady } from '../components/firstScene.js';
import { person } from '../data/profile.js';

const loadPikachu = () => import('../components/scenes/PikachuScene.jsx');
const PikachuScene = lazy(loadPikachu);

const DRAFT = 'contact-draft';
const store = (fn) => { try { return fn(window.sessionStorage); } catch { return null; } }; // storage can be blocked

// The error sits between the label and the box, as GOV.UK does it, so a phone keyboard never covers it.
const Field = ({ label, name, error, as: Tag = 'input', className = '', children, ...rest }) => (
  <div className="flex flex-col gap-2">
    <label htmlFor={`contact-${name}`} className="field-label">{label}</label>
    {error && <p id={`${name}-error`} className="text-base font-medium text-red-400">{error}</p>}
    <span className="relative block">
      <Tag id={`contact-${name}`} name={name} required aria-invalid={error ? true : undefined} aria-describedby={error ? `${name}-error` : undefined} className={`field-input block ${error ? 'border-red-400' : ''} ${className}`} {...rest} />
      {children}
    </span>
  </div>
);

const HINTS = { name: 'Enter your name', email: 'Enter an email address like name@company.com', message: 'Enter your message' };

// What they typed goes along, so nobody writes it twice.
const mailto = (text = '') => `mailto:${person.email}${text ? `?body=${encodeURIComponent(text.slice(0, 1500))}` : ''}`;

const Contact = () => {
  const formRef = useRef(null);
  const draftId = useRef(null); // the same draft sent twice is mailed once
  const [status, setStatus] = useState('idle'); // idle | sending | sent | failed
  const [errors, setErrors] = useState({});
  const [hasMessage, setHasMessage] = useState(false);

  const read = () => Object.fromEntries(new FormData(formRef.current));

  useEffect(() => {
    const draft = store((s) => JSON.parse(s.getItem(DRAFT)));
    for (const name of Object.keys(HINTS)) {
      const box = formRef.current.elements[name];
      if (draft?.[name] && !box.value) box.value = draft[name];
    }
    setHasMessage(Boolean(formRef.current.elements.message.value));
  }, []);

  // Fetched once the page itself is loaded, so Pikachu is ready before anyone reaches the form.
  useEffect(() => {
    const fetchSoon = () => firstSceneReady.then(() => loadPikachu().catch(() => {}));
    if (document.readyState === 'complete') fetchSoon();
    else window.addEventListener('load', fetchSoon, { once: true });
    return () => window.removeEventListener('load', fetchSoon);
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

  const handleInput = ({ target: { name, value } }) => {
    draftId.current = null;
    if (name === 'message') setHasMessage(Boolean(value));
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
      setHasMessage(false);
      draftId.current = null;
      store((s) => s.removeItem(DRAFT));
      setStatus('sent');
    } catch (error) {
      console.error(error);
      setStatus('failed'); // the text they typed stays in the form
    }
  };

  const field = (name) => ({ name, error: errors[name], onInvalid: handleInvalid, readOnly: status === 'sending' });

  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="flex items-center gap-1.5 rounded-t-lg bg-zinc-800 p-3" aria-hidden="true">
        <div className="h-3 w-3 rounded-full bg-red-500" />
        <div className="h-3 w-3 rounded-full bg-yellow-500" />
        <div className="h-3 w-3 rounded-full bg-green-500" />
      </div>
      <div className="rounded-b-lg border border-t-0 border-zinc-700 bg-black-200 p-3">
        <div className="contact-container">
          <h2 className="head-text text-center">Let&apos;s talk</h2>
          <p className="mt-3 text-center text-lg text-white-600">Tell me what you want built or automated, and I&apos;ll reply by email.</p>

          <form ref={formRef} action="/api/contact" method="post" onSubmit={handleSubmit} onInput={handleInput} className="mt-8 flex flex-col gap-6">
            <Field label="Your name" type="text" autoComplete="name" maxLength={100} {...field('name')} />
            <Field label="Email address" type="email" autoComplete="email" maxLength={254} {...field('email')} />
            <Field label="Your message" as="textarea" rows={5} maxLength={5000} className="resize-none" {...field('message')}>
              {/* Pikachu steps aside once there is text to read. */}
              <LazyScene scene={PikachuScene} margin="1200px" className={`pointer-events-none absolute inset-0 transition-opacity ${hasMessage ? 'opacity-0' : ''}`} />
            </Field>
            <div className="fixed -left-[999rem]" aria-hidden="true"><label>Leave this empty<input type="text" name="leave_empty" tabIndex={-1} autoComplete="off" /></label></div>
            <button className="field-btn" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending...' : 'Send message'}
            </button>
            <p role="status" className="text-center text-base text-white empty:hidden">
              {status === 'sent' && 'Sent. Thanks, I’ll reply to your email.'}
              {status === 'failed' && <>That didn’t send. Email me at <a className="underline" href={mailto(formRef.current?.elements.message.value)}>{person.email}</a>.</>}
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
