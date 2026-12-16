import Link from 'next/link';
import { SITE } from '@/constants/site';

export default function DataDeletionContent() {
  const lastUpdated = 'November 4, 2026';
  const effectiveDate = 'January 1, 2026';

  const sections = [
    { id: 'overview', title: '1. Overview & Regulatory Commitment' },
    { id: 'data-covered', title: '2. Personal & Platform Data Covered' },
    { id: 'method-facebook', title: '3. Method 1: Remove App from Facebook / Instagram (Instant)' },
    { id: 'method-direct', title: '4. Method 2: Direct Server-Side Deletion Request' },
    { id: 'sla-timeline', title: '5. SLA Processing Timelines & Confirmation Code' },
    { id: 'retention-exceptions', title: '6. Retention Exceptions (Statutory Tax & Accounting)' },
    { id: 'contact', title: '7. Data Protection Officer Contact' },
  ];

  return (
    <article className="py-16 sm:py-24 bg-[#0A0A0A] text-white">
      <div className="container-max max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header Section */}
        <header className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-brand/30 bg-brand/10 text-white/90 text-xs font-semibold uppercase tracking-wider mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
            Meta Platform &amp; GDPR Right to Erasure
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-5">
            User Data <span className="text-brand">Deletion Instructions</span>
          </h1>

          <p className="text-white/70 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Transparent instructions for revoking Meta (Facebook &amp; Instagram) app permissions and requesting
            the permanent erasure of your personal data from Hungers Marketing databases.
          </p>

          {/* Centered Quick Info Bar */}
          <div className="mt-8 mx-auto max-w-2xl p-4 rounded-2xl surface-card border border-white/10 flex flex-wrap items-center justify-around gap-4 text-xs text-white/75">
            <div><span className="text-white/60 block uppercase tracking-wider text-[10px]">Effective Date</span>{effectiveDate}</div>
            <div className="h-6 w-px bg-white/10 hidden sm:block" />
            <div><span className="text-white/60 block uppercase tracking-wider text-[10px]">Last Updated</span>{lastUpdated}</div>
            <div className="h-6 w-px bg-white/10 hidden sm:block" />
            <div><span className="text-white/60 block uppercase tracking-wider text-[10px]">Standard</span>Meta Terms &bull; GDPR Art. 17</div>
            <div className="h-6 w-px bg-white/10 hidden sm:block" />
            <div><span className="text-white/60 block uppercase tracking-wider text-[10px]">Turnaround</span>48 &ndash; 72 Hours</div>
          </div>
        </header>

        {/* Centered Quick Action Card */}
        <div className="mx-auto max-w-2xl p-6 rounded-2xl border border-brand/40 bg-brand/10 mb-12 text-center shadow-xl shadow-brand/5">
          <h2 className="text-base sm:text-lg font-bold text-white mb-2">Request Immediate Server-Side Data Erasure</h2>
          <p className="text-xs sm:text-sm text-white/80 mb-4 max-w-xl mx-auto leading-relaxed">
            Send an email to our Data Protection Officer with your account or inquiry details. We will acknowledge within 24 hours and purge all records within 48 to 72 hours.
          </p>
          <a
            href={`mailto:${SITE.email}?subject=User%20Data%20Deletion%20Request`}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-brand hover:bg-[#FF5301] text-white text-xs sm:text-sm font-semibold transition shadow-lg shadow-brand/25"
          >
            Email: {SITE.email}
          </a>
        </div>

        {/* Quick-Jump Table of Contents */}
        <nav aria-label="Table of contents" className="mb-14 p-6 rounded-2xl surface-card border border-white/10">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white/90 mb-4 text-center">
            Table of Contents
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            {sections.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="text-white/70 hover:text-brand hover:bg-white/5 px-2.5 py-1.5 rounded-lg transition"
              >
                {sec.title}
              </a>
            ))}
          </div>
        </nav>

        {/* Centered Body Content */}
        <div className="prose-blog space-y-10 text-white/80 text-sm sm:text-base leading-relaxed">
          <section id="overview" className="scroll-mt-24">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">1. Overview &amp; Regulatory Commitment</h2>
            <p>
              In full compliance with the <strong>Facebook Platform Data Policy</strong>, <strong>Meta Platform Terms</strong>,
              and global data privacy frameworks including the <strong>UK General Data Protection Regulation (UK GDPR)</strong>,
              <strong>EU GDPR (Article 17 &ndash; Right to Erasure)</strong>, and <strong>California Consumer Privacy Act (CCPA)</strong>,
              Hungers Marketing provides this transparent protocol enabling users, clients, and visitors to request complete
              erasure of personal data.
            </p>
          </section>

          <section id="data-covered" className="scroll-mt-24">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">2. Personal &amp; Platform Data Covered</h2>
            <p>A data deletion request submitted to Hungers Marketing covers:</p>
            <ul className="list-disc pl-5 space-y-1.5 mt-2">
              <li><strong>Connected Meta Assets:</strong> User Facebook IDs, Instagram Business IDs, Page IDs, and encrypted OAuth access tokens.</li>
              <li><strong>Inquiry &amp; Lead Information:</strong> Contact forms, consultation bookings, quotes, phone numbers, company names, and project briefs.</li>
              <li><strong>Analytics Identifiers:</strong> Associated IP logs, device user-agent strings, and tracking attribution records.</li>
              <li><strong>Client Profile Records:</strong> Database user profiles, client tags, and connected application credentials.</li>
            </ul>
          </section>

          <section id="method-facebook" className="scroll-mt-24">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">3. Method 1: Remove App from Facebook / Instagram (Instant)</h2>
            <p>
              If you authorized Hungers Marketing through Facebook Login or Meta Graph API and wish to instantly revoke all platform permissions:
            </p>
            <ol className="list-decimal pl-5 space-y-2 mt-2">
              <li>Log in to your Facebook profile on a desktop or mobile browser.</li>
              <li>Click your profile picture in the top-right corner, select <strong>Settings &amp; privacy</strong>, and click <strong>Settings</strong>.</li>
              <li>In the left menu, select <strong>Apps and Websites</strong> (or visit <a href="https://www.facebook.com/settings?tab=applications" target="_blank" rel="noopener noreferrer" className="text-brand underline">facebook.com/settings?tab=applications</a>).</li>
              <li>Locate <strong>Hungers Marketing</strong> in the active applications list.</li>
              <li>Click <strong>Remove</strong> next to the application name.</li>
              <li>Check the prompt if you wish Meta to notify our endpoint, and confirm by clicking <strong>Remove</strong>.</li>
            </ol>
            <p className="mt-2 text-xs text-white/60">
              Upon removal, Meta immediately revokes all tokens. Hungers Marketing systems cannot access any further profile or page details.
            </p>
          </section>

          <section id="method-direct" className="scroll-mt-24">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">4. Method 2: Direct Server-Side Deletion Request</h2>
            <p>
              To request permanent erasure of all personal data, submission history, or customer records across our entire infrastructure:
            </p>
            <div className="p-4 rounded-xl surface-card border border-white/10 text-xs sm:text-sm space-y-2 mt-2">
              <p>Send an email to: <a href={`mailto:${SITE.email}`} className="text-brand underline font-semibold">{SITE.email}</a></p>
              <p>Subject line: <code className="bg-black/40 px-2 py-0.5 rounded text-brand">User Data Deletion Request</code></p>
              <p className="text-white/70">Please specify:</p>
              <ul className="list-disc pl-5 space-y-0.5 text-white/60">
                <li>Your full name and company name.</li>
                <li>The email address or phone number used in your interactions.</li>
                <li>Your Facebook User ID, Page ID, or Instagram handle (if requesting social data deletion).</li>
              </ul>
            </div>
          </section>

          <section id="sla-timeline" className="scroll-mt-24">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">5. SLA Processing Timelines &amp; Confirmation Code</h2>
            <p>Hungers Marketing adheres to strict service level agreements for all erasure requests:</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-3 text-xs text-center">
              <div className="p-4 rounded-xl surface-card border border-white/10"><span className="text-brand font-bold block text-lg mb-1">&le; 24 Hours</span>Receipt &amp; verification acknowledgment</div>
              <div className="p-4 rounded-xl surface-card border border-white/10"><span className="text-brand font-bold block text-lg mb-1">48 &ndash; 72 Hours</span>Primary database &amp; token purge completed</div>
              <div className="p-4 rounded-xl surface-card border border-white/10"><span className="text-brand font-bold block text-lg mb-1">&le; 30 Days</span>Max statutory legal window (UK GDPR)</div>
            </div>
            <p className="mt-3">
              Upon successful erasure, you will receive an official confirmation email containing a unique <strong>Deletion Confirmation Code</strong> (e.g., <code className="bg-black/30 px-1.5 py-0.5 rounded text-white/80">HM-DEL-XXXXXX</code>) verifying the purge.
            </p>
          </section>

          <section id="retention-exceptions" className="scroll-mt-24">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">6. Retention Exceptions (Statutory Tax &amp; Accounting)</h2>
            <p>
              Once erased, personal data cannot be recovered. However, as permitted under Article 17(3)(b) of the GDPR:
            </p>
            <p className="text-xs text-white/70 mt-1">
              Statutory accounting records, paid VAT/tax invoices, and executed contracts required under UK HMRC and corporate regulations will be securely archived in an isolated environment solely for legal audit purposes for up to 6 years, and will never be used for operational marketing.
            </p>
          </section>

          <section id="contact" className="scroll-mt-24">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">7. Data Protection Officer Contact</h2>
            <div className="p-5 rounded-2xl surface-card border border-white/10 text-xs sm:text-sm space-y-1.5">
              <p><strong>Agency:</strong> Hungers Marketing</p>
              <p><strong>Data Officer Email:</strong> <a href={`mailto:${SITE.email}`} className="text-brand underline">{SITE.email}</a></p>
              <p><strong>UK Headquarters:</strong> {SITE.locationUK}</p>
              <p><strong>Operations Office:</strong> {SITE.locationPK}</p>
              <p><strong>UK Phone:</strong> <a href={`tel:${SITE.phoneUK}`} className="hover:text-white transition">{SITE.phoneUK}</a></p>
              <p><strong>PK Phone:</strong> <a href={`tel:${SITE.phonePK}`} className="hover:text-white transition">{SITE.phonePK}</a></p>
            </div>
          </section>
        </div>

        {/* Centered Footer Navigation */}
        <footer className="mt-16 pt-8 border-t border-white/10 text-center">
          <p className="text-xs text-white/60 mb-4">Official Hungers Marketing Legal Documentation</p>
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-white/70">
            <Link href="/privacy-policy" className="hover:text-brand transition">Privacy Policy</Link>
            <span className="text-white/60">&bull;</span>
            <Link href="/terms" className="hover:text-brand transition">Terms of Service</Link>
            <span className="text-white/60">&bull;</span>
            <span className="text-brand font-semibold">User Data Deletion Instructions</span>
            <span className="text-white/60">&bull;</span>
            <Link href="/contact" className="hover:text-brand transition">Contact Agency</Link>
          </div>
        </footer>
      </div>
    </article>
  );
}
