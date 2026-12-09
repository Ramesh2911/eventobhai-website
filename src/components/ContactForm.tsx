'use client';

import { useState } from 'react';
import { CheckCircleIcon, ArrowRightIcon, XIcon } from '@/components/icons';

const TOPICS = ['Order Issue', 'Bulk / Event Booking', 'Vendor Onboarding', 'Refund & Payment', 'Other'];

export default function ContactForm() {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const phone = String(data.get('phone') || '').trim();
    const message = String(data.get('message') || '').trim();

    if (!name || !phone || !message) {
      setError('Please fill in name, phone and message.');
      return;
    }
    if (!/^[+\d][\d\s-]{7,15}$/.test(phone)) {
      setError('Please enter a valid phone number.');
      return;
    }

    setError('');
    setSent(true);
    form.reset();
    setTopic(TOPICS[0]);
  };

  if (sent) {
    return (
      <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-10 text-center shadow-sm">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <CheckCircleIcon className="h-9 w-9" />
        </div>
        <h3 className="text-xl font-black text-emerald-900">Message sent!</h3>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-emerald-700">
          Thanks for reaching out. Our team usually replies within 2 business hours on WhatsApp
          or call.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-6 rounded-xl bg-emerald-700 px-6 py-3 text-sm font-black text-white transition hover:bg-emerald-800"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-3xl border border-line bg-surface p-6 shadow-[0_18px_45px_-18px_rgba(13,61,20,0.25)] sm:p-8"
    >
      <div className="mb-5">
        <h2 className="text-2xl font-black tracking-tight text-ink">Send us a message</h2>
        <p className="mt-1.5 text-sm text-muted">Fill the form — we&apos;ll get back on WhatsApp or call.</p>
      </div>

      {/* topic pills */}
      <div className="mb-5">
        <label className="mb-2.5 block text-xs font-black uppercase tracking-wider text-muted">
          What&apos;s this about?
        </label>
        <div className="flex flex-wrap gap-2">
          {TOPICS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTopic(t)}
              className={`rounded-full px-4 py-2 text-xs font-black transition ${
                topic === t
                  ? 'bg-primary text-white shadow-md shadow-green-700/30'
                  : 'border-2 border-line bg-bg text-muted hover:border-primary hover:text-primary'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-xs font-black uppercase tracking-wider text-muted">
            Full name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Ramesh Kumar"
            className="h-12 w-full rounded-xl border-2 border-line bg-bg px-4 text-sm font-semibold outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
          />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-xs font-black uppercase tracking-wider text-muted">
            Phone / WhatsApp *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 98765 43210"
            className="h-12 w-full rounded-xl border-2 border-line bg-bg px-4 text-sm font-semibold outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
          />
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="email" className="mb-1.5 block text-xs font-black uppercase tracking-wider text-muted">
          Email (optional)
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          className="h-12 w-full rounded-xl border-2 border-line bg-bg px-4 text-sm font-semibold outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
        />
      </div>

      <div className="mt-4">
        <label htmlFor="message" className="mb-1.5 block text-xs font-black uppercase tracking-wider text-muted">
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="Tell us about your order, event or question…"
          className="w-full resize-y rounded-xl border-2 border-line bg-bg px-4 py-3 text-sm font-semibold outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
        />
      </div>

      <input type="hidden" name="topic" value={topic} />

      {error ? (
        <p role="alert" className="mt-4 rounded-xl border-2 border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-600">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        className="group mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-primary to-emerald-700 px-8 py-4 text-sm font-black text-white shadow-lg shadow-green-700/30 transition hover:-translate-y-0.5 hover:shadow-xl sm:w-auto"
      >
        Send Message
        <ArrowRightIcon className="h-4 w-4 arrow-slide" />
      </button>

      <p className="mt-3 text-xs text-muted">
        By sending, you agree to be contacted about your query. No spam, ever.
      </p>
    </form>
  );
}
