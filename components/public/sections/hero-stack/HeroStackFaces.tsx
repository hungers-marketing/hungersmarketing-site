import type { ReactNode } from 'react';

export type FaceKind =
  | 'terminal'
  | 'barn'
  | 'gallery'
  | 'gripper'
  | 'poster'
  | 'clinic'
  | 'mesh'
  | 'foundry'
  | 'audio'
  | 'serif'
  | 'candy'
  | 'sponsor';

export const FACE_ORDER: FaceKind[] = [
  'terminal',
  'barn',
  'gallery',
  'gripper',
  'poster',
  'clinic',
  'mesh',
  'foundry',
  'audio',
  'serif',
  'candy',
  'sponsor',
];

/** Photos live in public/images/hero-stack (see scripts/extract-hero-stack-photos.mjs). */
const img = (key: string) => `url(/images/hero-stack/${key}.webp)`;

function Nav({ logo, links, cta, dark }: { logo: ReactNode; links: string[]; cta?: string; dark?: boolean }) {
  return (
    <div className={'cs-nav' + (dark ? ' cs-nav-dark' : '')}>
      <span className="cs-nav-logo">{logo}</span>
      <span className="cs-nav-links">
        {links.map((l) => (
          <span key={l}>{l}</span>
        ))}
      </span>
      {cta && <span className="cs-nav-cta">{cta}</span>}
    </div>
  );
}

export function Face({ kind }: { kind: FaceKind }) {
  switch (kind) {
    case 'terminal':
      return (
        <div className="cs-face cs-f-terminal">
          <Nav logo="permitly" links={['Solutions', 'Pricing', 'Docs', 'Contact', 'FAQ']} cta="Get access" dark />
          <div className="cs-f-terminal-in">
            <div className="cs-f-terminal-eye">
              <svg viewBox="0 0 13 9" width="230" height="160" aria-hidden="true">
                <path d="M4 0h5v1H4zM2 1h2v1H2zm7 0h2v1H9zM1 2h1v1H1zm10 0h1v1h-1zM0 3h1v3H0zm12 0h1v3h-1zM5 3h3v3H5zM1 6h1v1H1zm10 0h1v1h-1zM2 7h2v1H2zm7 0h2v1H9zM4 8h5v1H4z" />
              </svg>
            </div>
            <div className="cs-f-terminal-copy">
              <b>AI-POWERED<br />PERMIT REVIEW</b>
              <p>Automatically check every drawing set against local building code before it reaches the city desk.</p>
              <ul>
                <li><i>01</i>Detects missing structural elements</li>
                <li><i>02</i>Highlights inconsistencies in schedules</li>
                <li><i>03</i>Drafts the reviewer&apos;s comment sheet</li>
              </ul>
            </div>
          </div>
        </div>
      );
    case 'barn':
      return (
        <div className="cs-face cs-f-barn">
          <Nav logo="FH" links={['Farms', 'Machines', 'Journal']} cta="Book a visit" dark />
          <div className="cs-f-barn-cols">
            <span>Harvest<br />Spring 26</span>
            <span>Machines<br />Autonomous</span>
            <span>Language<br />EN / FR</span>
          </div>
          <b className="cs-f-barn-tag">Fieldhouse<br />Robotics</b>
          <p className="cs-f-barn-sub">Autonomous tractors for small, stubborn fields.</p>
        </div>
      );
    case 'gallery':
      return (
        <div className="cs-face cs-f-gallery">
          <Nav logo="olive press" links={['Watch', 'Listen', 'Shop', 'About']} dark />
          <div className="cs-f-gallery-row">
            <div className="cs-f-gallery-tile" style={{ backgroundImage: img('p-11116100') }}>
              <span className="cs-play" />
            </div>
            <div className="cs-f-gallery-disc" style={{ backgroundImage: img('u-1717913521927-e42591d63ca0') }} />
            <div className="cs-f-gallery-tile cs-f-gallery-round" style={{ backgroundImage: img('p-4841519') }} />
          </div>
          <b className="cs-f-gallery-h">Stories pressed fresh, every week.</b>
        </div>
      );
    case 'gripper':
      return (
        <div className="cs-face cs-f-gripper">
          <Nav logo="grasp" links={['Product', 'Research', 'Careers']} cta="Request a demo" />
          <span className="cs-f-gripper-count">1 / 4</span>
          <b className="cs-f-gripper-h">AI powered<br />robotic gripper</b>
          <div className="cs-f-gripper-img" style={{ backgroundImage: img('u-1684858061160-4b3a2ca48fac') }} />
          <span className="cs-f-gripper-mark">G</span>
        </div>
      );
    case 'poster':
      return (
        <div className="cs-face cs-f-poster">
          <Nav logo="ledger civic" links={['How it works', 'Blog', 'Docs']} cta="Book a call" />
          <div className="cs-f-poster-band">
            <b>
              <span className="cs-dot" />
              Sell your<br />software to<br />the government
            </b>
          </div>
          <p className="cs-f-poster-sub">One contract vehicle. Every agency. Zero procurement theatre.</p>
        </div>
      );
    case 'clinic':
      return (
        <div className="cs-face cs-f-clinic">
          <Nav logo={<span className="cs-ring" />} links={['Clinic', 'Doctors', 'Team', 'Contact']} cta="Book an appointment" />
          <b className="cs-f-clinic-h">Vela Clinic</b>
          <div className="cs-f-clinic-row">
            <p>Same-week care for the whole family, with doctors who actually call back.</p>
            <div className="cs-f-clinic-img" style={{ backgroundImage: img('p-29612114') }} />
          </div>
        </div>
      );
    case 'mesh':
      return (
        <div className="cs-face cs-f-mesh">
          <Nav logo={<span>MESHLINE<i>.</i>IO</span>} links={['Services', 'Examples', 'Benefits', 'How it works']} cta="Book a consultation" dark />
          <b className="cs-f-mesh-h">
            We use AI<br />to build <em>interoperable</em>
            <br />systems<span className="cs-caret" />
          </b>
          <div className="cs-f-mesh-grid" />
        </div>
      );
    case 'foundry':
      return (
        <div className="cs-face cs-f-foundry">
          <div className="cs-f-foundry-top">
            <span className="cs-f-foundry-logo"><i /><i />QF</span>
            <span className="cs-f-foundry-name">Qubit<br />Foundry</span>
            <b>Scaling chips down<br />to their physical<br />limits, 15x faster</b>
          </div>
          <div className="cs-f-foundry-img" style={{ backgroundImage: img('u-1650943574955-ac02c65cfc71') }} />
        </div>
      );
    case 'audio':
      return (
        <div className="cs-face cs-f-audio" style={{ backgroundImage: img('u-1770031079091-c6356e82ea9b') }}>
          <Nav logo={<span className="cs-f-audio-logo">● halo</span>} links={['Speakers', 'Studio', 'Stories', 'Support']} cta="Pre-order" dark />
          <b className="cs-f-audio-h">Modular sound,<br />bold design.</b>
          <p className="cs-f-audio-sub">A speaker you build like a shelf: one core, any number of rings.</p>
          <span className="cs-f-audio-btn">Explore Halo</span>
          <div className="cs-f-audio-card">
            <i style={{ backgroundImage: img('u-1618172193763-c511deb635ca') }} />
            <span>Halo Ring 2<br />now shipping</span>
          </div>
        </div>
      );
    case 'serif':
      return (
        <div className="cs-face cs-f-serif">
          <Nav logo="Lathe & Co" links={['Capabilities', 'Materials', 'Quote']} cta="Upload a part" />
          <b className="cs-f-serif-h">
            Precision <em>machined</em> parts
            <br />
            shipped as fast as Friday
          </b>
          <div className="cs-f-serif-img" style={{ backgroundImage: img('u-1621619856624-42fd193a0661') }} />
        </div>
      );
    case 'candy':
      return (
        <div className="cs-face cs-f-candy">
          <Nav logo="GUMMIO" links={['Shop', 'Flavours', 'Bundles', 'Story']} cta="Cart (2)" />
          <i className="cs-c1" />
          <i className="cs-c2" />
          <i className="cs-c3" />
          <i className="cs-c4" />
          <b className="cs-f-candy-h">GUMMIO</b>
        </div>
      );
    case 'sponsor':
      return (
        <div className="cs-face cs-f-sponsor">
          <Nav logo={<span className="cs-f-sponsor-logo">▦ patronage</span>} links={['Home', 'Creators', 'Pricing', 'Blog']} cta="Get started" />
          <div className="cs-f-sponsor-row">
            <b>Get a sponsor<br />in a week, not a year</b>
            <div className="cs-f-sponsor-img" style={{ backgroundImage: img('u-1792702174422-a6958ea16786') }} />
          </div>
        </div>
      );
  }
}
