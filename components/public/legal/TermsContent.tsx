import Link from 'next/link';
import { SITE } from '@/constants/site';

export default function TermsContent() {
  const lastUpdated = 'November 4, 2026';
  const effectiveDate = 'January 1, 2026';

  const sections = [
    { id: 'agreement', title: '1. Agreement & Agency Scope' },
    { id: 'sow-services', title: '2. Statements of Work & Deliverables' },
    { id: 'client-responsibilities', title: '3. Client Obligations & Platform Access' },
    { id: 'fees-billing', title: '4. Fees, Retainers & Payment Terms' },
    { id: 'ad-spend', title: '5. Advertising Spend & Direct Platform Billing' },
    { id: 'intellectual-property', title: '6. Intellectual Property & Deliverable Ownership' },
    { id: 'performance-disclaimers', title: '7. Marketing Results & Performance Disclaimers' },
    { id: 'confidentiality', title: '8. Confidentiality & Portfolio Usage' },
    { id: 'warranties-liability', title: '9. Warranties & Limitation of Liability' },
    { id: 'cancellation-termination', title: '10. Term, Notice & Termination (30 Days)' },
    { id: 'third-parties', title: '11. Third-Party Platforms (Shopify, Meta, Google)' },
    { id: 'governing-law', title: '12. Governing Law & Dispute Resolution' },
    { id: 'contact', title: '13. Legal Inquiries & Notices' },
  ];

  return (
    <article className="py-16 sm:py-24 bg-[#0A0A0A] text-white">
      <div className="container-max max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header Section */}
        <header className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-brand/30 bg-brand/10 text-white/90 text-xs font-semibold uppercase tracking-wider mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
            International Commercial Service Terms
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-5">
            Terms of <span className="text-brand">Service</span>
          </h1>

          <p className="text-white/70 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Standard contractual terms governing e-commerce development, performance marketing retainers, creative
            strategy, and digital growth engagements delivered by Hungers Marketing.
          </p>

          {/* Centered Metadata Glass Card */}
          <div className="mt-8 mx-auto max-w-2xl p-4 rounded-2xl surface-card border border-white/10 flex flex-wrap items-center justify-around gap-4 text-xs text-white/75">
            <div><span className="text-white/60 block uppercase tracking-wider text-[10px]">Effective Date</span>{effectiveDate}</div>
            <div className="h-6 w-px bg-white/10 hidden sm:block" />
            <div><span className="text-white/60 block uppercase tracking-wider text-[10px]">Last Updated</span>{lastUpdated}</div>
            <div className="h-6 w-px bg-white/10 hidden sm:block" />
            <div><span className="text-white/60 block uppercase tracking-wider text-[10px]">Governing Law</span>England &amp; Wales</div>
            <div className="h-6 w-px bg-white/10 hidden sm:block" />
            <div><span className="text-white/60 block uppercase tracking-wider text-[10px]">Inquiries</span><a href={`mailto:${SITE.email}`} className="text-brand hover:underline font-semibold">{SITE.email}</a></div>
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
          <section id="agreement" className="scroll-mt-24">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">1. Agreement &amp; Agency Scope</h2>
            <p>
              These Terms of Service (&quot;Terms&quot;, &quot;Agreement&quot;) constitute a legally binding agreement between
              <strong> Hungers Marketing</strong> (&quot;Agency&quot;, &quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) and the client
              (&quot;Client&quot;, &quot;you&quot;, or &quot;your&quot;) named in an applicable Statement of Work (SOW), proposal, or invoice.
            </p>
            <p>
              By signing a proposal, authorizing a digital project kickoff, executing an invoice payment, or engaging our services,
              you acknowledge that you have read, understood, and agreed to be bound by these Terms.
            </p>
          </section>

          <section id="sow-services" className="scroll-mt-24">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">2. Statements of Work &amp; Deliverables</h2>
            <p>
              Our engagements are structured through specific project proposals or ongoing monthly retainers encompassing:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 mt-2">
              <li><strong>Shopify Architecture &amp; Development:</strong> Custom Liquid/React storefronts, theme customization, performance speed optimization, third-party app integration, and checkout enhancements.</li>
              <li><strong>Paid Performance Media:</strong> Strategic planning, execution, campaign scaling, audience building, and media buying across Meta Ads (Facebook &amp; Instagram), Google Ads (Search, Shopping, Performance Max), TikTok Ads, and LinkedIn Ads.</li>
              <li><strong>Creative Production &amp; CRO:</strong> Direct-response ad creatives, UGC editing, landing page design, conversion rate audits, and A/B split testing.</li>
            </ul>
            <p className="mt-2 text-xs text-white/60">
              Any work requested outside the agreed SOW scope requires a written change order and supplemental fee authorization prior to commencement.
            </p>
          </section>

          <section id="client-responsibilities" className="scroll-mt-24">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">3. Client Obligations &amp; Platform Access</h2>
            <p>To enable timely milestone completion, the Client agrees to:</p>
            <ul className="list-disc pl-5 space-y-1.5 mt-2">
              <li>Supply necessary brand assets, product imagery, copy, and vector logos in high-resolution formats.</li>
              <li>Grant appropriate access privileges via official partner channels (e.g., Shopify Collaborator Request, Meta Business Portfolio partner access, Google Ads Manager link). <em>Clients should never share raw root passwords.</em></li>
              <li>Designate a primary project representative with authority to provide feedback and sign off on milestone deliveries within 5 business days of submission.</li>
              <li>Ensure all advertised products and merchant claims comply with applicable consumer protection, trademark, and safety laws.</li>
            </ul>
          </section>

          <section id="fees-billing" className="scroll-mt-24">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">4. Fees, Retainers &amp; Payment Terms</h2>
            <ul className="list-disc pl-5 space-y-1.5 mt-2">
              <li><strong>Fixed-Price Projects:</strong> Require an upfront commitment deposit (typically 50%) prior to project kickoff, with milestone balances due upon delivery and sign-off.</li>
              <li><strong>Monthly Growth Retainers:</strong> Invoiced monthly in advance on or before the monthly renewal date.</li>
              <li><strong>Payment Methods:</strong> Electronic bank wire (BACS/CHAPS/SWIFT), Stripe, or PayPal in British Pounds (&pound; GBP) or US Dollars ($ USD) as indicated on the invoice.</li>
              <li><strong>Late Invoices:</strong> Overdue invoices incur interest at 4% per annum above the Bank of England base rate. In the event of non-payment exceeding 14 calendar days, Agency reserves the right to pause active ad management and development operations.</li>
            </ul>
          </section>

          <section id="ad-spend" className="scroll-mt-24">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">5. Advertising Spend &amp; Direct Platform Billing</h2>
            <div className="p-4 rounded-xl border border-brand/30 bg-brand/10 text-xs text-white/80 mb-2">
              <strong>Direct Billing Standard:</strong> All advertising spend (media budget) is paid directly by the Client to advertising networks (Meta, Google, TikTok, LinkedIn) through the Client&apos;s own billing profiles. Agency service fees strictly cover strategic, creative, and technical management.
            </div>
            <p>The Agency is never liable for advertising spend charges or billing disputes between the Client and third-party advertising networks.</p>
          </section>

          <section id="intellectual-property" className="scroll-mt-24">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">6. Intellectual Property &amp; Deliverable Ownership</h2>
            <p>
              <strong>100% Client Ownership Upon Final Payment:</strong> Upon full settlement of all outstanding invoices relating to an engagement, the Client owns all custom code, UI designs, bespoke ad creatives, copy, and landing pages developed specifically for the Client&apos;s brand.
            </p>
            <p className="mt-2">
              <strong>Pre-Existing Agency Materials:</strong> The Agency retains all proprietary rights in our underlying frameworks, reusable code snippets, boilerplates, internal algorithms, and marketing methodologies developed prior to or independently of the engagement.
            </p>
          </section>

          <section id="performance-disclaimers" className="scroll-mt-24">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">7. Marketing Results &amp; Performance Disclaimers</h2>
            <p>
              Hungers Marketing executes all marketing services with premier professional care, utilizing modern data-driven methodologies and creative testing. However, e-commerce commercial results are subject to market forces beyond agency control:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 mt-2">
              <li>Consumer purchasing power, seasonality, and overall macroeconomic shifts.</li>
              <li>Client store pricing, product-market fit, inventory availability, and customer service reviews.</li>
              <li>Unannounced ad network algorithm adjustments and competitive bidding dynamics.</li>
            </ul>
            <p className="mt-2 text-xs text-white/70">
              Accordingly, the Agency makes no speculative guarantees of exact revenue figures, ROAS multipliers, or sales volumes. Past case study performance does not constitute an explicit promise of identical future outcomes.
            </p>
          </section>

          <section id="confidentiality" className="scroll-mt-24">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">8. Confidentiality &amp; Portfolio Usage</h2>
            <p>
              Both parties agree to treat all proprietary business data, customer records, and commercial strategies disclosed during
              the partnership as strictly confidential.
            </p>
            <p className="mt-2">
              <strong>Portfolio Attribution:</strong> Unless a Client explicitly requests an advance Non-Disclosure Agreement (NDA),
              the Agency retains the right to display the Client&apos;s brand logo, store imagery, and non-confidential growth milestones in our portfolio and marketing materials.
            </p>
          </section>

          <section id="warranties-liability" className="scroll-mt-24">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">9. Warranties &amp; Limitation of Liability</h2>
            <p>
              <strong>30-Day Development Warranty:</strong> Custom Shopify themes and web code developed by Hungers Marketing include a 30-day bug-fixing warranty from delivery, covering defects directly attributable to our custom code.
            </p>
            <p className="mt-2">
              <strong>Liability Cap:</strong> To the maximum extent permitted under applicable law, the Agency&apos;s total aggregate liability arising out of any engagement shall strictly not exceed the total agency service fees actually paid by the Client to Hungers Marketing in the <strong>three (3) months</strong> immediately preceding the claim.
            </p>
            <p className="mt-2 text-xs text-white/60">
              In no event shall either party be liable for indirect, special, incidental, or consequential damages, including loss of profits, data loss, or business interruption.
            </p>
          </section>

          <section id="cancellation-termination" className="scroll-mt-24">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">10. Term, Notice &amp; Termination (30 Days)</h2>
            <ul className="list-disc pl-5 space-y-1.5 mt-2">
              <li><strong>Monthly Retainers:</strong> Either party may terminate an active retainer engagement by providing <strong>thirty (30) calendar days written notice</strong> via email following the completion of any initial minimum commitment term specified in the SOW.</li>
              <li><strong>Project Contracts:</strong> Fixed-price project deposits are non-refundable once work has commenced. In the event of early Client cancellation, Client remains liable for all work executed up to the termination date.</li>
              <li><strong>Termination for Cause:</strong> Either party may immediately terminate an engagement upon material breach of these Terms if not cured within 14 calendar days of formal notice.</li>
            </ul>
          </section>

          <section id="third-parties" className="scroll-mt-24">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">11. Third-Party Platforms (Shopify, Meta, Google)</h2>
            <p>
              Client acknowledges that the Agency utilizes third-party platforms (Shopify, Meta, Google, TikTok, Klaviyo). The Agency is not liable for platform downtime, policy enforcement actions, ad account rejections, or merchant account holds enforced by external networks.
            </p>
          </section>

          <section id="governing-law" className="scroll-mt-24">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">12. Governing Law &amp; Dispute Resolution</h2>
            <p>
              These Terms, their interpretation, and any commercial disputes arising out of them shall be governed by and construed in accordance with the <strong>laws of England and Wales</strong>.
            </p>
            <p className="mt-2">
              The parties agree to first attempt resolution of any dispute through good-faith executive discussion within thirty (30) days. Failing amicable settlement, disputes shall be submitted to the exclusive jurisdiction of the Courts of England and Wales.
            </p>
          </section>

          <section id="contact" className="scroll-mt-24">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">13. Legal Inquiries &amp; Notices</h2>
            <p>Formal notices, contractual correspondence, and legal inquiries should be directed to:</p>
            <div className="p-5 rounded-2xl surface-card border border-white/10 text-xs sm:text-sm space-y-1.5 mt-3">
              <p><strong>Legal Entity:</strong> Hungers Marketing</p>
              <p><strong>Official Inquiries:</strong> <a href={`mailto:${SITE.email}`} className="text-brand underline">{SITE.email}</a></p>
              <p><strong>United Kingdom Office:</strong> {SITE.locationUK}</p>
              <p><strong>Operations Centre:</strong> {SITE.locationPK}</p>
              <p><strong>UK Direct:</strong> <a href={`tel:${SITE.phoneUK}`} className="hover:text-white transition">{SITE.phoneUK}</a></p>
              <p><strong>PK Direct:</strong> <a href={`tel:${SITE.phonePK}`} className="hover:text-white transition">{SITE.phonePK}</a></p>
            </div>
          </section>
        </div>

        {/* Centered Footer Navigation */}
        <footer className="mt-16 pt-8 border-t border-white/10 text-center">
          <p className="text-xs text-white/60 mb-4">Official Hungers Marketing Legal Documentation</p>
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-white/70">
            <Link href="/privacy-policy" className="hover:text-brand transition">Privacy Policy</Link>
            <span className="text-white/60">&bull;</span>
            <span className="text-brand font-semibold">Terms of Service</span>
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
