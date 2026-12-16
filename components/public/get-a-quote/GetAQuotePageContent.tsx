'use client';

import { useRef, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowLeft, Check, Send } from 'lucide-react';
import { toast } from 'sonner';
import { PUBLISHED_SERVICES as SERVICES } from '@/data/services';
import { getGa4LeadAttribution } from '@/lib/ga4-client';
import PhoneCountryInput from '@/components/ui/PhoneCountryInput';
import { submitPublicForm } from '@/lib/form-submit';
import type { QuoteValues } from '@/types';

function createSubmissionId(): string {
  return (
    globalThis.crypto?.randomUUID?.() ||
    Date.now().toString(36) + '-' + Math.random().toString(36).slice(2)
  );
}

const BUDGETS = ['Under $500', '$500 – $1,500', '$1,500 – $5,000', '$5,000+'];
const TIMELINES = ['ASAP', 'Within 1 month', 'Within 3 months', 'Flexible'];

const quoteDefaults: QuoteValues = {
  fullName: '',
  businessName: '',
  email: '',
  phoneCountry: '+1',
  phone: '',
  website: '',
  services: [],
  budget: '',
  timeline: '',
  description: '',
  hp: '',
};

export default function GetAQuotePageContent() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const submissionIdRef = useRef('');
  const { register, handleSubmit, setValue, control } = useForm<QuoteValues>({ defaultValues: quoteDefaults });
  const watched = useWatch({ control });
  const form: QuoteValues = {
    ...quoteDefaults,
    ...watched,
    services: (watched.services ?? quoteDefaults.services).filter((s): s is string => typeof s === 'string'),
  };
  const toggleService = (svc: string) => {
    const services = form.services.includes(svc)
      ? form.services.filter((s) => s !== svc)
      : [...form.services, svc];
    setValue('services', services, { shouldDirty: true, shouldValidate: true });
  };

  const validateStep = (n: number): boolean => {
    if (n === 0) {
      const ok =
        form.fullName.trim() &&
        form.businessName.trim() &&
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) &&
        form.phone.trim();
      if (!ok) toast.error('Please fill required fields.');
      return !!ok;
    }
    if (n === 1) {
      const ok =
        form.services.length > 0 &&
        form.budget &&
        form.timeline &&
        form.description.trim();
      if (!ok) toast.error('Please complete your project details.');
      return !!ok;
    }
    return true;
  };

  const next = () => { if (validateStep(step)) setStep((s) => Math.min(2, s + 1)); };
  const back = () => setStep((s) => Math.max(0, s - 1));

  const onValid = async (values: QuoteValues) => {
    setIsLoading(true);
    try {
      if (!submissionIdRef.current) {
        submissionIdRef.current = createSubmissionId();
      }
      const analytics = await getGa4LeadAttribution();
      const formattedPhone = `${values.phoneCountry} ${values.phone}`.trim();
      await submitPublicForm({
        formName: 'quote',
        honeypot: values.hp,
        payload: {
          ...values,
          phone: formattedPhone,
          analytics,
          submissionId: submissionIdRef.current,
        },
        emailSubject: `Quote Request: ${values.businessName || values.fullName}`,
        emailFields: [
          { label: 'Form', value: 'Get a Quote' },
          { label: 'Name', value: values.fullName },
          { label: 'Business', value: values.businessName },
          { label: 'Email', value: values.email },
          { label: 'Phone', value: formattedPhone },
          { label: 'Website', value: values.website },
          { label: 'Services', value: values.services.join(', ') },
          { label: 'Budget', value: values.budget },
          { label: 'Timeline', value: values.timeline },
          { label: 'Description', value: values.description },
        ],
      });
      submissionIdRef.current = '';
      setSubmitted(true);
      toast.success('Quote request sent.');
    } catch (err) {
      const error = err as { data?: { error?: string }; message?: string };
      toast.error(error.data?.error || error.message || 'Failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="py-12 bg-[#0A0A0A] min-h-screen relative overflow-hidden">
      <div className="container-max max-w-3xl relative">
        <div className="text-center mb-10">
          <div className="inline-block px-3 py-1 rounded-full surface-card text-[11px] uppercase tracking-widest mb-5">
            Get a Quote
          </div>
          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl leading-[0.95]">
            Start Your E-commerce{' '}
            <span className="text-brand">Growth Project</span>
          </h1>
          <p className="mt-5 text-white/65 text-base max-w-xl mx-auto">
            Three quick steps. We&apos;ll reply with a free strategy plan + quote in 24h.
          </p>
        </div>

        <div className="flex items-center gap-2 mb-10">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex-1 flex items-center gap-2">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${step >= i ? 'bg-brand text-white' : 'bg-white/10 text-white/60'}`}
              >
                {submitted || step > i ? (
                  <Check size={14} strokeWidth={3} />
                ) : (
                  i + 1
                )}
              </div>
              {i < 2 && (
                <div
                  className={`flex-1 h-[2px] rounded-full transition-colors ${step > i ? 'bg-brand' : 'bg-white/10'}`}
                />
              )}
            </div>
          ))}
        </div>

        <div className="surface-card form-panel rounded-2xl p-7 sm:p-10 min-h-[420px]">
          {submitted ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 rounded-full bg-brand mx-auto mb-6 flex items-center justify-center">
                <Check size={42} className="text-white" strokeWidth={3} />
              </div>
              <h2 className="font-display text-3xl mb-3">Quote request received</h2>
              <p className="text-white/70 max-w-md mx-auto">
                Thanks {form.fullName.split(' ')[0]} — our team will review your project and reply within <strong>24 hours</strong> with a custom proposal.
              </p>
            </div>
          ) : (
            <AnimatePresence mode="wait">
              {step === 0 && (
                <motion.div key="s0" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.25 }} className="space-y-4">
                  <h2 className="font-display text-2xl mb-2">About You</h2>
                  <input type="hidden" name="form_name" value="quote" />
                  <input type="text" className="hidden" tabIndex={-1} autoComplete="off" {...register('hp')} />
                  <div className="grid sm:grid-cols-2 gap-4">
                    <input placeholder="Full Name *" className="field" {...register('fullName', { required: true })} />
                    <input placeholder="Business Name *" className="field" {...register('businessName', { required: true })} />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <input type="email" placeholder="Email *" className="field" {...register('email', { required: true, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ })} />
                    <PhoneCountryInput
                      countryCode={form.phoneCountry}
                      phone={form.phone}
                      onCountryChange={(value) => setValue('phoneCountry', value)}
                      onPhoneChange={(value) => setValue('phone', value, { shouldDirty: true, shouldValidate: true })}
                      phonePlaceholder="Phone *"
                      required
                    />
                  </div>
                  <input placeholder="Website URL (optional)" className="field" {...register('website')} />
                </motion.div>
              )}
              {step === 1 && (
                <motion.div key="s1" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.25 }} className="space-y-5">
                  <h2 className="font-display text-2xl">Project Details</h2>
                  <div>
                    <label className="text-sm text-white/70 mb-2 block">Services Needed *</label>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {SERVICES.map((s) => (
                        <label key={s.slug} className={`flex items-center gap-2.5 p-3 rounded-xl border cursor-pointer transition-colors ${form.services.includes(s.title) ? 'bg-brand/15 border-brand' : 'bg-white/[0.08] border-white/20 hover:bg-white/[0.12]'}`}>
                          <input type="checkbox" checked={form.services.includes(s.title)} onChange={() => toggleService(s.title)} className="accent-brand" />
                          <span className="text-sm">{s.title}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="text-sm text-white/70 mb-2 block">Monthly Budget *</label>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {BUDGETS.map((b) => (
                        <label key={b} className={`flex items-center gap-2 p-3 rounded-xl border cursor-pointer text-sm transition-colors ${form.budget === b ? 'bg-brand/15 border-brand' : 'bg-white/[0.08] border-white/20 hover:bg-white/[0.12]'}`}>
                          <input type="radio" name="budget" checked={form.budget === b} onChange={() => setValue('budget', b, { shouldDirty: true, shouldValidate: true })} className="accent-brand" />
                          {b}
                        </label>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="text-sm text-white/70 mb-2 block">Timeline *</label>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {TIMELINES.map((t) => (
                        <label key={t} className={`flex items-center gap-2 p-3 rounded-xl border cursor-pointer text-sm transition-colors ${form.timeline === t ? 'bg-brand/15 border-brand' : 'bg-white/[0.08] border-white/20 hover:bg-white/[0.12]'}`}>
                          <input type="radio" name="timeline" checked={form.timeline === t} onChange={() => setValue('timeline', t, { shouldDirty: true, shouldValidate: true })} className="accent-brand" />
                          {t}
                        </label>
                      ))}
                    </div>
                  </div>
                  <textarea rows={4} placeholder="Tell us about your project, goals, and any specifics... *" className="field resize-none" {...register('description', { required: true })} />
                </motion.div>
              )}
              {step === 2 && (
                <motion.div key="s2" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.25 }} className="space-y-4">
                  <h2 className="font-display text-2xl mb-1">Review & Submit</h2>
                  <p className="text-white/55 text-sm mb-4">Quick review before we get this in front of the team.</p>
                  <div className="space-y-2 text-sm">
                    {Object.entries({
                      Name: form.fullName,
                      Business: form.businessName,
                      Email: form.email,
                      Phone: `${form.phoneCountry} ${form.phone}`.trim(),
                      Website: form.website || ' ',
                      Services: form.services.join(', '),
                      Budget: form.budget,
                      Timeline: form.timeline,
                    }).map(([k, v]) => (
                      <div key={k} className="flex justify-between gap-4 py-2 border-b border-white/15">
                        <span className="text-white/55 uppercase text-[11px] tracking-widest font-semibold">{k}</span>
                        <span className="text-white text-right">{v}</span>
                      </div>
                    ))}
                    <div className="pt-2">
                      <span className="text-white/55 uppercase text-[11px] tracking-widest font-semibold">Description</span>
                      <p className="text-white text-sm mt-1">{form.description}</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          )}

          {!submitted && (
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/15">
              <button onClick={back} disabled={step === 0} className="btn btn-ghost disabled:opacity-30 disabled:cursor-not-allowed">
                <ArrowLeft size={14} /> Back
              </button>
              {step < 2 ? (
                <button onClick={next} className="btn btn-primary">
                  Next <ArrowRight size={14} />
                </button>
              ) : (
                <button onClick={() => void handleSubmit(onValid)()} disabled={isLoading} type="button" className="btn btn-primary disabled:opacity-50">
                  {isLoading ? 'Sending...' : (<>Submit Request <Send size={14} /></>)}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
