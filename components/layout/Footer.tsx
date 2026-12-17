import Link from 'next/link';
import Image from 'next/image';
import { Mail, MapPin } from 'lucide-react';
import { Instagram, Facebook, Linkedin } from '@/components/shared/icons/BrandIcons';
import { SiTiktok, SiYoutube, SiReddit, SiX } from '@/components/shared/icons/BrandIcons';
import { SITE, FOOTER_COMPANY, FOOTER_LEGAL } from '@/constants/site';
import { SITE_STATS } from '@/constants/stats';
import { SERVICES } from '@/data/services';
import NewsletterForm from '@/components/ui/NewsletterForm';

export default function Footer() {
  return (
    <footer className="relative py-12 mt-10 border-t border-white/10">
      <div className="container-max grid md:grid-cols-4 gap-10 mb-12">
        <div>
          <Link href="/" className="flex items-center mb-3">
            <Image
              src="/brand/hungers-marketing-dark.svg"
              alt="Hungers Marketing"
              width={438}
              height={125}
              unoptimized
              className="h-12 w-auto object-contain"
            />
          </Link>
          <p className="text-white/60 text-sm leading-relaxed mb-5">{SITE.tagline}. Shopify Partner agency with {SITE_STATS.brands.display} brands worked with across the UK, USA and UAE.</p>
          <div className="flex flex-wrap gap-2.5">
            <a href={SITE.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:text-brand hover:border-brand/40 transition-colors"><Instagram size={14} /></a>
            <a href={SITE.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:text-brand hover:border-brand/40 transition-colors"><Linkedin size={14} /></a>
            <a href={SITE.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:text-brand hover:border-brand/40 transition-colors"><Facebook size={14} /></a>
            <a href={SITE.social.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:text-brand hover:border-brand/40 transition-colors"><SiTiktok size={14} /></a>
            <a href={SITE.social.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:text-brand hover:border-brand/40 transition-colors"><SiYoutube size={14} /></a>
            <a href={SITE.social.x} target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:text-brand hover:border-brand/40 transition-colors"><SiX size={14} /></a>
            <a href={SITE.social.reddit} target="_blank" rel="noopener noreferrer" aria-label="Reddit" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:text-brand hover:border-brand/40 transition-colors"><SiReddit size={14} /></a>
          </div>
        </div>

        <div>
          <h4 className="font-display text-base mb-4">Services</h4>
          <ul className="space-y-2.5">
            {SERVICES.slice(0, 6).map((s) => (
              <li key={s.slug}><Link href={`/services/${s.slug}`} className="text-white/60 hover:text-white text-sm transition">{s.shortTitle}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-base mb-4">Company</h4>
          <ul className="space-y-2.5">
            {FOOTER_COMPANY.map((l) => (
              <li key={l.href}><Link href={l.href} className="text-white/60 hover:text-white text-sm transition">{l.label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-base mb-4">Stay in the loop</h4>
          <p className="text-white/60 text-sm mb-3">Weekly playbooks. No spam.</p>
          <NewsletterForm />
          <div className="mt-5 space-y-2 text-white/55 text-xs">
            <div className="flex items-center gap-2"><Mail size={12} className="text-brand" /> <span suppressHydrationWarning>{SITE.email}</span></div>
            <div className="flex items-start gap-2">
              <MapPin size={12} className="text-brand mt-0.5 flex-shrink-0" />
              <div>
                <div><strong>UK Office:</strong> {SITE.locationUK}</div>
                <div className="mt-1"><strong>Main Head Office:</strong> {SITE.locationPK}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container-max flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 border-t border-white/10">
        <p className="text-white/60 text-xs">© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
        <div className="flex gap-5">
          {FOOTER_LEGAL.map((l) => (
            <Link key={l.href} href={l.href} className="text-white/60 hover:text-white text-xs transition">{l.label}</Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
