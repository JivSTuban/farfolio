import { lazy, useState } from 'react';
import emailjs from '@emailjs/browser';
import LazyScene from '../components/LazyScene.jsx';
import { person } from '../data/profile.js';

const PikachuScene = lazy(() => import('../components/scenes/PikachuScene.jsx'));
const empty = { name: '', email: '', message: '' };

const Contact = () => {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | failed

  const handleChange = ({ target: { name, value } }) => {
    setForm((f) => ({ ...f, [name]: value }));
    setStatus('idle');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    try {
      await emailjs.send(
        import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
        { from_name: form.name, to_name: person.name, from_email: form.email, to_email: person.email, message: form.message },
        import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY,
      );
      setForm(empty);
      setStatus('sent');
    } catch (error) {
      console.error(error);
      setStatus('failed'); // the text they typed stays in the form
    }
  };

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

          <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-6">
            <label className="flex flex-col gap-2">
              <span className="field-label">Your name</span>
              <input type="text" name="name" autoComplete="name" value={form.name} onChange={handleChange} required className="field-input" />
            </label>
            <label className="flex flex-col gap-2">
              <span className="field-label">Email address</span>
              <input type="email" name="email" autoComplete="email" value={form.email} onChange={handleChange} required className="field-input" />
            </label>
            <label className="flex flex-col gap-2">
              <span className="field-label">Your message</span>
              <span className="relative block">
                <textarea name="message" value={form.message} onChange={handleChange} required rows={5} className="field-input block resize-none" />
                {/* Pikachu steps aside once there is text to read. */}
                <LazyScene scene={PikachuScene} className={`pointer-events-none absolute inset-0 transition-opacity ${form.message ? 'opacity-0' : ''}`} />
              </span>
            </label>
            <button className="field-btn" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending...' : 'Send message'}
            </button>
            <p role="status" className="text-center text-base text-white empty:hidden">
              {status === 'sent' && 'Sent. Thanks, I’ll reply to your email.'}
              {status === 'failed' && <>That didn’t send. Email me at <a className="underline" href={`mailto:${person.email}`}>{person.email}</a>.</>}
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
