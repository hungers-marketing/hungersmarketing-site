import Link from 'next/link';
import { SITE } from '@/constants/site';

export default function PrivacyPolicyContent() {
  const lastUpdated = 'November 4, 2026';
  const effectiveDate = 'January 1, 2026';

  const sections = [
    { id: 'controller', title: '1. Data Controller & Scope' },
    { id: 'legal-bases', title: '2. Legal Bases for Processing (GDPR Art. 6)' },
    { id: 'data-collected', title: '3. Personal Data We Collect' },
    { id: 'social-meta-google', title: '4. Meta, Google & Social Platform Integrations' },
    { id: 'data-usage', title: '5. How We Use Personal Data' },
    { id: 'cookies-tracking', title: '6. Cookies, Pixels & Tracking Technologies' },
    { id: 'subprocessors', title: '7. Sub-Processors & Data Sharing (No Sale of Data)' },
    { id: 'international-transfers', title: '8. International Data Transfers (UK / EEA / Global)' },
    { id: 'security', title: '9. Security Measures & Encryption at Rest' },
    { id: 'retention', title: '10. Data Retention & Archival' },
    { id: 'rights', title: '11. Your Legal Rights (UK GDPR, EU GDPR, CCPA)' },
    { id: 'children', title: '12. Protection of Minors' },
    { id: 'contact', title: '13. Data Protection Inquiries & Contacts' },
  ];

  return (
    <article className="py-16 sm:py-24 bg-[#0A0A0A] text-white">
      <div className="container-max max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header Section */}
        <header className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-brand/30 bg-brand/10 text-white/90 text-xs font-semibold uppercase tracking-wider mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
            Global Privacy &amp; Data Protection Standard
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-5">
            Privacy <span className="text-brand">Policy</span>
          </h1>

          <p className="text-white/70 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Transparent disclosure of how Hungers Marketing collects, processes, encrypts, and protects your personal
            data across our e-commerce marketing platform and agency services.
          </p>

          {/* Centered Metadata Glass Card */}
          <div className="mt-8 mx-auto max-w-2xl p-4 rounded-2xl surface-card border border-white/10 flex flex-wrap items-center justify-around gap-4 text-xs text-white/75">
            <div><span className="text-white/60 block uppercase tracking-wider text-[10px]">Effective Date</span>{effectiveDate}</div>
            <div className="h-6 w-px bg-white/10 hidden sm:block" />
            <div><span className="text-white/60 block uppercase tracking-wider text-[10px]">Last Updated</span>{lastUpdated}</div>
            <div className="h-6 w-px bg-white/10 hidden sm:block" />
            <div><span className="text-white/60 block uppercase tracking-wider text-[10px]">Compliance</span>UK GDPR &bull; EU GDPR &bull; CCPA</div>
            <div className="h-6 w-px bg-white/10 hidden sm:block" />
            <div><span className="text-white/60 block uppercase tracking-wider text-[10px]">Direct Request</span><Link href="/data-deletion" className="text-brand hover:underline font-semibold">Data Deletion</Link></div>
          </div>
        </header>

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
          <section id="controller" className="scroll-mt-24">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">1. Data Controller &amp; Scope</h2>
            <p>
              Hungers Marketing (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) operates as a premier e-commerce growth agency
              specializing in custom Shopify development, performance marketing (Meta, Google, TikTok, and LinkedIn Ads), and conversion
              rate optimization (CRO).
            </p>
            <p>
              This Privacy Policy applies to personal data collected via our website (<strong>hungersmarketing.com</strong>), client
              management systems, consultation booking workflows, and proprietary social advertising tools.
            </p>
            <div className="p-4 rounded-xl surface-card border border-white/10 text-xs text-white/75 mt-3 space-y-1">
              <p><strong>UK Headquarters:</strong> {SITE.locationUK}</p>
              <p><strong>Operations Office:</strong> {SITE.locationPK}</p>
              <p><strong>Designated Privacy Officer:</strong> <a href={`mailto:${SITE.email}`} className="text-brand underline">{SITE.email}</a></p>
            </div>
          </section>

          <section id="legal-bases" className="scroll-mt-24">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">2. Legal Bases for Processing (GDPR Art. 6)</h2>
            <p>We only collect and process personal data when permitted under applicable international data protection frameworks:</p>
            <ul className="list-disc pl-5 space-y-1.5 mt-2">
              <li><strong>Contractual Performance:</strong> Providing services, managing Shopify stores, running paid campaigns, and processing project deliverables.</li>
              <li><strong>Explicit Consent:</strong> Opting in to email newsletters, receiving marketing audits, and granting OAuth account permissions.</li>
              <li><strong>Legitimate Interests:</strong> Securing our infrastructure, preventing fraud, optimizing agency performance, and measuring advertising effectiveness.</li>
              <li><strong>Legal Obligation:</strong> Maintaining accounting, corporate tax, and billing compliance with UK HMRC and relevant global tax bodies.</li>
            </ul>
          </section>

          <section id="data-collected" className="scroll-mt-24">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">3. Personal Data We Collect</h2>
            <p>Depending on your interaction with Hungers Marketing, we collect the following categories of data:</p>
            <ul className="list-disc pl-5 space-y-1.5 mt-2">
              <li><strong>Contact &amp; Identification Data:</strong> Full name, professional email address, phone number, company name, billing details, and physical business address.</li>
              <li><strong>Business &amp; Project Data:</strong> Store URLs, existing advertising spend, revenue targets, target consumer demographics, and scope requirements.</li>
              <li><strong>Technical &amp; Usage Data:</strong> Anonymized IP addresses, device identifiers, browser types, referral paths, and on-site engagement analytics.</li>
              <li><strong>Billing &amp; Transactional Data:</strong> Invoicing histories and transaction references. <em>We never store raw credit card numbers; all payments are processed through PCI-DSS Level 1 compliant processors (Stripe / PayPal / Authorized Wire).</em></li>
            </ul>
          </section>

          <section id="social-meta-google" className="scroll-mt-24">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">4. Meta, Google &amp; Social Platform Integrations</h2>
            <p>
              When clients grant our team authorized access to manage their Meta (Facebook / Instagram) or LinkedIn pages,
              ad accounts, or performance reporting with their permission:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 mt-2">
              <li><strong>Data Accessed:</strong> Page IDs, business account handles, anonymized post engagement metrics, and authorized posting permissions.</li>
              <li><strong>Encryption Standard:</strong> All OAuth tokens and refresh tokens are encrypted at rest using military-grade <strong>AES-256-GCM</strong> encryption.</li>
              <li><strong>No Password Access:</strong> We never receive, request, or store your personal platform passwords.</li>
              <li><strong>Revocation &amp; Deletion:</strong> You can disconnect your social accounts at any moment via the client portal or submit an erasure request following our <Link href="/data-deletion" className="text-brand underline font-medium">User Data Deletion Instructions</Link>.</li>
            </ul>
          </section>

          <section id="data-usage" className="scroll-mt-24">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">5. How We Use Personal Data</h2>
            <p>Collected data is deployed strictly for business purposes:</p>
            <ul className="list-disc pl-5 space-y-1.5 mt-2">
              <li>Delivering bespoke performance marketing, Shopify theme development, and creative strategy.</li>
              <li>Delivering requested e-commerce audits, project quotes, and strategy consultations.</li>
              <li>Issuing milestone invoices, service agreements, and tax compliance documentation.</li>
              <li>Maintaining system security, logging administrative events, and mitigating cyber threats.</li>
            </ul>
          </section>

          <section id="cookies-tracking" className="scroll-mt-24">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">6. Cookies, Pixels &amp; Tracking Technologies</h2>
            <p>
              Our website uses cookies and similar technologies to enhance user navigation and measure conversion attribution:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 mt-2">
              <li><strong>Strictly Necessary Cookies:</strong> Essential for session routing, load balancing, and secure authentication.</li>
              <li><strong>Analytics Cookies:</strong> Google Analytics 4 (configured with IP masking) to evaluate aggregate site traffic.</li>
              <li><strong>Marketing &amp; Retargeting Pixels:</strong> Meta Pixel, Google Tag, and LinkedIn Insight Tag to measure our advertising efficacy.</li>
            </ul>
            <p className="mt-2 text-xs text-white/60">
              You can adjust cookie settings via your browser preferences or opt out of Google Analytics at{' '}
              <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="underline text-brand">tools.google.com/dlpage/gaoptout</a>.
            </p>
          </section>

          <section id="subprocessors" className="scroll-mt-24">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">7. Sub-Processors &amp; Data Sharing (No Sale of Data)</h2>
            <div className="p-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-200 text-xs mb-3">
              <strong>Zero Data Monetization Guarantee:</strong> Hungers Marketing has never sold, rented, or bartered user or client personal data to data brokers, advertising aggregators, or third parties for commercial gain, and will never do so.
            </div>
            <p>Data is shared strictly with vetted infrastructure sub-processors essential to service execution:</p>
            <ul className="list-disc pl-5 space-y-1 mt-2 text-xs text-white/70">
              <li>Cloud &amp; Frontend Infrastructure: Vercel Inc., Node.js enterprise hosting.</li>
              <li>Platform APIs: Shopify API, Meta Graph API, Google Cloud Services.</li>
              <li>Financial Gateways: Stripe Payments Europe Ltd., PayPal UK.</li>
              <li>Transactional Messaging: Dedicated authenticated SMTP relay providers.</li>
            </ul>
          </section>

          <section id="international-transfers" className="scroll-mt-24">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">8. International Data Transfers (UK / EEA / Global)</h2>
            <p>
              As a global agency with offices in the United Kingdom and Pakistan, cross-border data transfers are safeguarded through:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 mt-2">
              <li>Standard Contractual Clauses (SCCs) approved by the European Commission and UK International Data Transfer Agreements (IDTA).</li>
              <li>End-to-end TLS 1.3 encryption in transit and AES-256-GCM encryption at rest.</li>
              <li>Strict least-privilege role-based access control (RBAC).</li>
            </ul>
          </section>

          <section id="security" className="scroll-mt-24">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">9. Security Measures &amp; Encryption at Rest</h2>
            <p>
              We enforce multi-tiered defense protocols: perimeter firewalls, automated rate limiting, HTTP security headers
              (Strict-Transport-Security, X-Frame-Options, Content Security Policy), continuous database backups, and encrypted token stores.
            </p>
          </section>

          <section id="retention" className="scroll-mt-24">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">10. Data Retention &amp; Archival</h2>
            <p>
              Personal data is retained only as long as necessary to fulfill the purposes outlined in this policy or satisfy legal requirements:
            </p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li><strong>Client Accounts &amp; Work Records:</strong> Retained for the active relationship plus up to 6 years for UK statutory tax / accounting audits.</li>
              <li><strong>Lead &amp; Quote Inquiries:</strong> Retained for 24 months from submission unless deletion is requested earlier.</li>
              <li><strong>OAuth Access Tokens:</strong> Instantly revoked and purged upon account disconnection.</li>
            </ul>
          </section>

          <section id="rights" className="scroll-mt-24">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">11. Your Legal Rights (UK GDPR, EU GDPR, CCPA)</h2>
            <p>Under international privacy laws, you possess enforceable rights:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3 text-xs">
              <div className="p-3 rounded-xl surface-card border border-white/10"><strong className="text-white block mb-0.5">Right of Access (SAR)</strong>Request a full copy of personal data we maintain concerning you.</div>
              <div className="p-3 rounded-xl surface-card border border-white/10"><strong className="text-white block mb-0.5">Right to Rectification</strong>Update or correct inaccurate or incomplete records.</div>
              <div className="p-3 rounded-xl surface-card border border-white/10"><strong className="text-white block mb-0.5">Right to Erasure</strong>Request complete deletion via our <Link href="/data-deletion" className="text-brand underline">Data Deletion</Link> route.</div>
              <div className="p-3 rounded-xl surface-card border border-white/10"><strong className="text-white block mb-0.5">Right to Restrict &amp; Object</strong>Halt direct marketing or limit specific processing activities.</div>
              <div className="p-3 rounded-xl surface-card border border-white/10"><strong className="text-white block mb-0.5">Right to Data Portability</strong>Receive your data in a structured, machine-readable format.</div>
              <div className="p-3 rounded-xl surface-card border border-white/10"><strong className="text-white block mb-0.5">CCPA Non-Discrimination</strong>Never experience altered service rates for exercising privacy rights.</div>
            </div>
            <p className="mt-3">We respond to all verified Subject Access and Deletion Requests within <strong>30 calendar days</strong> without charge.</p>
          </section>

          <section id="children" className="scroll-mt-24">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">12. Protection of Minors</h2>
            <p>
              Hungers Marketing provides services exclusively to commercial enterprises and adults aged 18 and older. We do not knowingly solicit or collect data from children under 16. If you believe a minor has submitted personal information, please notify us immediately for prompt erasure.
            </p>
          </section>

          <section id="contact" className="scroll-mt-24">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">13. Data Protection Inquiries &amp; Contacts</h2>
            <p>To exercise your statutory privacy rights, submit inquiries, or communicate with our Data Protection Officer:</p>
            <div className="p-5 rounded-2xl surface-card border border-white/10 text-xs sm:text-sm space-y-1.5 mt-3">
              <p><strong>Entity Name:</strong> Hungers Marketing</p>
              <p><strong>Primary Privacy Email:</strong> <a href={`mailto:${SITE.email}`} className="text-brand underline">{SITE.email}</a></p>
              <p><strong>UK Postal Address:</strong> {SITE.locationUK}</p>
              <p><strong>UK Direct Line:</strong> <a href={`tel:${SITE.phoneUK}`} className="hover:text-white transition">{SITE.phoneUK}</a></p>
              <p><strong>Pakistan Direct Line:</strong> <a href={`tel:${SITE.phonePK}`} className="hover:text-white transition">{SITE.phonePK}</a></p>
              <p className="pt-2 text-[11px] text-white/60 border-t border-white/10 mt-2">
                UK residents have the right to lodge a complaint with the UK Information Commissioner&apos;s Office (ICO) at <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">ico.org.uk</a>.
              </p>
            </div>
          </section>
        </div>

        {/* Centered Footer Navigation */}
        <footer className="mt-16 pt-8 border-t border-white/10 text-center">
          <p className="text-xs text-white/60 mb-4">Official Hungers Marketing Legal Documentation</p>
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-white/70">
            <span className="text-brand font-semibold">Privacy Policy</span>
            <span className="text-white/60">&bull;</span>
            <Link href="/terms" className="hover:text-brand transition">Terms of Service</Link>
            <span className="text-white/60">&bull;</span>
            <Link href="/data-deletion" className="hover:text-brand transition">User Data Deletion Instructions</Link>
            <span className="text-white/60">&bull;</span>
            <Link href="/contact" className="hover:text-brand transition">Contact Agency</Link>
          </div>
        </footer>
      </div>
    </article>
  );
}
