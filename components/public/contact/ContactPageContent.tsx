'use client';

import { useRef, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { Mail, MapPin, Phone, Send, Check } from 'lucide-react';
import { Instagram, Linkedin, Facebook } from '@/components/shared/icons/BrandIcons';
import { SiTiktok, SiYoutube, SiReddit, SiX } from '@/components/shared/icons/BrandIcons';
import JsonLd from '@/components/seo/JsonLd';
import { SITE } from '@/constants/site';
import { PUBLISHED_SERVICES as SERVICES } from '@/data/services';
import { getGa4LeadAttribution } from '@/lib/ga4-client';
import { fadeInUp, viewportOnce } from '@/styles/motion';
import PhoneCountryInput from '@/components/ui/PhoneCountryInput';
import { submitPublicForm } from '@/lib/form-submit';
import { organizationSchema } from '@/lib/schema';
import type { ContactValues } from '@/types';

function createSubmissionId(): string {
  return (
    globalThis.crypto?.randomUUID?.() ||
    Date.now().toString(36) + '-' + Math.random().toString(36).slice(2)
  );
}

const contactDefaults: ContactValues = {
  fullName: '',
  email: '',
  phoneCountry: '+1',
  phone: '',
  service: '',
  source: '',
  message: '',
  hp: '',
};

export default function ContactPageContent() {
  const { register, handleSubmit, reset, setValue, control, formState: { errors } } = useForm<ContactValues>({ defaultValues: contactDefaults });
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const submissionIdRef = useRef('');
  const phoneCountry = useWatch({ control, name: 'phoneCountry' });
  const phone = useWatch({ control, name: 'phone' });

  const onValid = async (form: ContactValues) => {
    setIsLoading(true);
    try {
      if (!submissionIdRef.current) {
        submissionIdRef.current = createSubmissionId();
      }
      const analytics = await getGa4LeadAttribution();
      const formattedPhone = `${form.phoneCountry} ${form.phone}`.trim();
      await submitPublicForm({
        formName: 'contact',
        honeypot: form.hp,
        payload: {
          ...form,
          phone: formattedPhone,
          analytics,
          submissionId: submissionIdRef.current,
        },
        emailSubject: `Contact Inquiry: ${form.service || 'General'} - ${form.fullName}`,
        emailFields: [
          { label: 'Form', value: 'Contact' },
          { label: 'Name', value: form.fullName },
          { label: 'Email', value: form.email },
          { label: 'Phone', value: formattedPhone },
          { label: 'Service', value: form.service },
          { label: 'Source', value: form.source },
          { label: 'Message', value: form.message },
        ],
      });
      submissionIdRef.current = '';
      setSuccess(true);
      toast.success('Message sent. We will reply within 24 hours.');
      reset(contactDefaults);
      setTimeout(() => setSuccess(false), 8000);
    } catch (err) {
      const error = err as { data?: { error?: string }; message?: string };
      toast.error(error.data?.error || error.message || 'Failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <JsonLd schema={organizationSchema} />
      <section className="py-12 bg-[#0A0A0A] relative overflow-hidden">
        <div className="container-max relative text-center">
          <div className="inline-block px-3 py-1 rounded-full surface-card text-[11px] uppercase tracking-widest mb-5">Contact</div>
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl">Let&apos;s Scale Your <span className="text-brand">E-commerce Brand</span></h1>
        </div>
      </section>

      <section className="py-12">
        <div className="container-max grid lg:grid-cols-5 gap-8">
          <motion.aside variants={fadeInUp} initial="hidden" whileInView="visible" viewport={viewportOnce} className="lg:col-span-2 space-y-6">
            <p className="text-white/70 leading-relaxed">Whether you&apos;re launching, scaling, or stuck — send us a note. We respond within 24 hours with real next-step advice (free, no-strings).</p>
            <div className="space-y-4 mt-6">
              <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 text-white/80 hover:text-white">
                <span className="w-10 h-10 rounded-full surface-card flex items-center justify-center flex-shrink-0"><Mail size={16} /></span>
                <span suppressHydrationWarning>{SITE.email}</span>
              </a>
              <div className="flex items-start gap-3 text-white/80">
                <span className="w-10 h-10 rounded-full surface-card flex items-center justify-center flex-shrink-0 mt-1"><Phone size={16} /></span>
                <div>
                  <div className="text-[10px] text-white/60 uppercase tracking-widest font-semibold">UK & International</div>
                  <div className="text-sm font-semibold">{SITE.phoneUK}</div>
                  <div className="text-[10px] text-white/60 uppercase tracking-widest font-semibold mt-2">Pakistan</div>
                  <div className="text-sm font-semibold">{SITE.phonePK}</div>
                </div>
              </div>
              <div className="flex items-start gap-3 text-white/80">
                <span className="w-10 h-10 rounded-full surface-card flex items-center justify-center flex-shrink-0 mt-1"><MapPin size={16} /></span>
                <div>
                  <div className="text-[10px] text-white/60 uppercase tracking-widest font-semibold">UK Company Address</div>
                  <div className="text-sm font-semibold">{SITE.locationUK}</div>
                  <div className="text-[10px] text-white/60 uppercase tracking-widest font-semibold mt-2">Main Head Office</div>
                  <div className="text-sm font-semibold">{SITE.locationPK}</div>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 mt-6">
              <a href={SITE.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-10 h-10 rounded-full surface-card flex items-center justify-center text-white/70 hover:text-brand hover:border-brand/40 transition-colors">
                <Instagram size={15} />
              </a>
              <a href={SITE.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-10 h-10 rounded-full surface-card flex items-center justify-center text-white/70 hover:text-brand hover:border-brand/40 transition-colors">
                <Linkedin size={15} />
              </a>
              <a href={SITE.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-10 h-10 rounded-full surface-card flex items-center justify-center text-white/70 hover:text-brand hover:border-brand/40 transition-colors">
                <Facebook size={15} />
              </a>
              <a href={SITE.social.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="w-10 h-10 rounded-full surface-card flex items-center justify-center text-white/70 hover:text-brand hover:border-brand/40 transition-colors">
                <SiTiktok size={16} />
              </a>
              <a href={SITE.social.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="w-10 h-10 rounded-full surface-card flex items-center justify-center text-white/70 hover:text-brand hover:border-brand/40 transition-colors">
                <SiYoutube size={15} />
              </a>
              <a href={SITE.social.x} target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)" className="w-10 h-10 rounded-full surface-card flex items-center justify-center text-white/70 hover:text-brand hover:border-brand/40 transition-colors">
                <SiX size={15} />
              </a>
              <a href={SITE.social.reddit} target="_blank" rel="noopener noreferrer" aria-label="Reddit" className="w-10 h-10 rounded-full surface-card flex items-center justify-center text-white/70 hover:text-brand hover:border-brand/40 transition-colors">
                <SiReddit size={15} />
              </a>
            </div>
          </motion.aside>

          <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={viewportOnce} className="lg:col-span-3 surface-card form-panel rounded-2xl p-7 sm:p-9 relative overflow-hidden">
            {success && (
              <div className="absolute inset-0 z-10 bg-gradient-to-br from-brand/95 to-brand/95 flex flex-col items-center justify-center text-center p-8">
                <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center mb-5"><Check size={40} className="text-brand" strokeWidth={3} /></div>
                <h3 className="font-display text-3xl mb-2 text-white">Message received</h3>
                <p className="text-white/90">We&apos;ll reply within 24 hours.</p>
              </div>
            )}
            <form onSubmit={(e) => void handleSubmit(onValid)(e)} className="space-y-4">
              <input type="hidden" name="form_name" value="contact" />
              <input type="text" className="hidden" tabIndex={-1} autoComplete="off" {...register('hp')} />
              <div className="grid sm:grid-cols-2 gap-4">
                <input aria-label="Full Name" placeholder="Full Name *" className={`field ${errors.fullName ? 'field-error' : ''}`} {...register('fullName', { required: true })} />
                <input aria-label="Email" type="email" placeholder="Email *" className={`field ${errors.email ? 'field-error' : ''}`} {...register('email', { required: true, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ })} />
              </div>
              <PhoneCountryInput
                countryCode={phoneCountry}
                phone={phone}
                onCountryChange={(value) => setValue('phoneCountry', value)}
                onPhoneChange={(value) => setValue('phone', value)}
                phonePlaceholder="Phone"
              />
              <select aria-label="Service" className={`field ${errors.service ? 'field-error' : ''}`} {...register('service', { required: true })}>
                <option value="">Service interested in *</option>
                {SERVICES.map((s) => (<option key={s.slug} value={s.title}>{s.title}</option>))}
              </select>
              <select aria-label="Source" className="field" {...register('source')}>
                <option value="">How did you hear about us?</option>
                <option>Google</option><option>Instagram</option><option>LinkedIn</option><option>Referral</option><option>Other</option>
              </select>
              <textarea aria-label="Message" rows={5} placeholder="Tell us about your project... *" className={`field resize-none ${errors.message ? 'field-error' : ''}`} {...register('message', { required: true })} />
              <button type="submit" disabled={isLoading} className="btn btn-primary w-full justify-center disabled:opacity-50">{isLoading ? 'Sending...' : (<>Send Message <Send size={16} /></>)}</button>
            </form>
          </motion.div>
        </div>

        <div className="container-max mt-16">
          <div className="rounded-2xl overflow-hidden border border-white/10 aspect-[21/9] relative">
            <iframe
              src="https://www.google.com/maps?q=Office%20886%2C%2085%20Dunstall%20Hill%2C%20Wolverhampton%2C%20United%20Kingdom%2C%20WV6%200SR&output=embed"
              width="100%" height="100%" style={{ border: 0, filter: 'invert(0.92) hue-rotate(180deg)' }}
              allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Office 886, 85 Dunstall Hill, Wolverhampton, WV6 0SR"
            />
          </div>
        </div>
      </section>
    </>
  );
}
