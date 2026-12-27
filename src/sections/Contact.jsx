import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { person } from '../data/profile.js';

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
    <section id="contact" className="bg-sun">
      <div className="wrap grid gap-12 py-20 lg:grid-cols-2 lg:items-center lg:gap-20 lg:py-32">
        <div>
          <h2 className="display text-[clamp(3rem,7vw,6.75rem)]">What’s eating your team’s day?</h2>
          <p className="mt-6 max-w-[30rem] text-xl font-medium leading-snug sm:text-2xl">Tell me what you want built or automated, and I’ll reply by email.</p>
        </div>

        <div className="overflow-hidden rounded-xl bg-[#1D1B17] text-white shadow-[18px_28px_56px_-12px_rgb(60_38_0/0.55)]">
          <div className="flex gap-2 bg-[#35322C] p-3.5" aria-hidden="true">
            <div className="h-3 w-3 rounded-full bg-[#FF5F57]" />
            <div className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
            <div className="h-3 w-3 rounded-full bg-[#28C840]" />
          </div>
          <form onSubmit={handleSubmit} className="flex flex-col gap-5 p-5 sm:p-8">
            <label className="flex flex-col gap-2 text-lg">
              Your name
              <input type="text" name="name" autoComplete="name" value={form.name} onChange={handleChange} required className="field-input" />
            </label>
            <label className="flex flex-col gap-2 text-lg">
              Email address
              <input type="email" name="email" autoComplete="email" value={form.email} onChange={handleChange} required className="field-input" />
            </label>
            <label className="flex flex-col gap-2 text-lg">
              Your message
              <textarea name="message" value={form.message} onChange={handleChange} required rows={5} className="field-input resize-none" />
            </label>
            <button className="btn bg-sun text-lg text-ink disabled:opacity-60" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending...' : 'Send message'}
            </button>
            <p role="status" className="text-center text-base empty:hidden">
              {status === 'sent' && 'Sent. Thanks, I’ll reply to your email.'}
              {status === 'failed' && <>That didn’t send. Email me at <a className="underline" href={`mailto:${person.email}`}>{person.email}</a>.</>}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
