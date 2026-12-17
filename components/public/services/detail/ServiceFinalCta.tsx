'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Calendar, CheckCircle2, AlertCircle } from 'lucide-react';
import { submitPublicForm } from '@/lib/form-submit';

interface ServiceFinalCtaProps {
  serviceName: string;
  serviceSlug: string;
}

export default function ServiceFinalCta({ serviceName, serviceSlug }: ServiceFinalCtaProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [hp, setHp] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim()) return;

    setSubmitting(true);
    setStatus('idle');
    setErrorMessage('');

    try {
      await submitPublicForm({
        formName: `service-review-${serviceSlug}`,
        payload: {
          fullName: name.trim(),
          email: email.trim(),
          website: website.trim(),
          service: serviceName,
          serviceSlug,
        },
        emailSubject: `Free 20-minute review request: ${serviceName}`,
        emailFields: [
          { label: 'Service', value: serviceName },
          { label: 'Name', value: name.trim() },
          { label: 'Email', value: email.trim() },
          { label: 'Website / Store URL', value: website.trim() },
        ],
        honeypot: hp,
      });

      setStatus('success');
      setName('');
      setEmail('');
      setWebsite('');
    } catch (err) {
      setStatus('error');
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to send your request. Please try again.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="final-cta" className="page-section scroll-mt-32">
      <div className="container-max">
        <div className="rounded-2xl border border-white/10 bg-[#121212] p-6 sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-xs uppercase tracking-widest text-brand mb-3">Next step</p>
              <h2 className="font-display text-3xl text-white sm:text-4xl">
                Book a free 20-minute review
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/70 sm:text-base">
                Share your store or website URL and we will review your current setup before we speak, then walk through practical priorities and scope options for {serviceName}.
              </p>
              <div className="mt-6">
                <Link
                  href="/book-a-call"
                  className="inline-flex items-center gap-2 text-sm text-brand hover:text-brand-hover hover:underline"
                >
                  <Calendar size={16} aria-hidden="true" />
                  <span>Prefer to pick a time directly? Go to Book a Call</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              {status === 'success' ? (
                <div
                  role="status"
                  className="rounded-xl border border-brand/40 bg-[#161616] p-6 text-white"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 size={20} className="text-brand mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <h3 className="font-display text-lg text-white">Review request received</h3>
                      <p className="mt-2 text-sm leading-relaxed text-white/70">
                        Thank you. Our team will inspect your site and follow up by email with available review times and initial notes.
                      </p>
                      <button
                        type="button"
                        onClick={() => setStatus('idle')}
                        className="mt-4 text-xs text-brand hover:underline"
                      >
                        Send another enquiry
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="rounded-xl border border-white/10 bg-[#161616] p-5 sm:p-6 space-y-4"
                >
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor={`hp-${serviceSlug}`}>Leave this field empty</label>
                    <input
                      id={`hp-${serviceSlug}`}
                      name="hp"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={hp}
                      onChange={(e) => setHp(e.target.value)}
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor={`name-${serviceSlug}`} className="block text-xs text-white/70 mb-1.5">
                        Your name
                      </label>
                      <input
                        id={`name-${serviceSlug}`}
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Morgan"
                        className="w-full rounded-lg border border-white/10 bg-[#0A0A0A] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-brand focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor={`email-${serviceSlug}`} className="block text-xs text-white/70 mb-1.5">
                        Work email
                      </label>
                      <input
                        id={`email-${serviceSlug}`}
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alex@company.com"
                        className="w-full rounded-lg border border-white/10 bg-[#0A0A0A] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-brand focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor={`url-${serviceSlug}`} className="block text-xs text-white/70 mb-1.5">
                      Website or store URL
                    </label>
                    <input
                      id={`url-${serviceSlug}`}
                      name="website"
                      type="url"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      placeholder="https://yourstore.com"
                      className="w-full rounded-lg border border-white/10 bg-[#0A0A0A] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-brand focus:outline-none"
                    />
                  </div>

                  {status === 'error' ? (
                    <div
                      role="alert"
                      className="flex items-start gap-2 rounded-lg border border-brand/40 bg-brand/10 px-3.5 py-2.5 text-xs text-white"
                    >
                      <AlertCircle size={15} className="text-brand mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{errorMessage}</span>
                    </div>
                  ) : null}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn btn-primary"
                    >
                      {submitting ? 'Sending request...' : 'Request free review'}
                      <ArrowRight size={15} aria-hidden="true" />
                    </button>
                    <span className="text-xs text-white/50">
                      No obligation. Quoted only after reviewing your scope.
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
