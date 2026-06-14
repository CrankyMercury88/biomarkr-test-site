/* Biomarkr — Home page. Three switchable hero concepts (for review),
   then thesis, metrics, hardware/software teasers, device showcase,
   in-practice teaser, team, and CTA. Composes design-system primitives
   plus the shared chrome. */

const { Avatar, BiomarkerReadout, Card, Badge } = window.BiomarkrDesignSystem_734cca;
/* ArrowRight, Reveal, Lockup, SiteHeader, SiteFooter are global declarations from chrome.jsx */

/* ArrowRight, Reveal, Lockup, SiteHeader, SiteFooter, Trajectory are global declarations from chrome.jsx */

const HERO_TRAJ = [
  { data: [12, 11, 13, 12, 14, 13, 15, 19, 28, 41, 38], dash: '0' },
  { data: [10, 11, 10, 12, 11, 10, 11, 12, 11, 12, 11], dash: '5 5' },
];

/* ============================================================
   HERO CONCEPT 01 — The hand (refined current site)
   ============================================================ */
function HeroHand() {
  const lines = ['Save 30M lives each year.', 'Catch disease before symptoms.', 'Make blood testing daily.'];
  const [i, setI] = React.useState(0);
  React.useEffect(() => { const t = setInterval(() => setI((p) => (p + 1) % lines.length), 3400); return () => clearInterval(t); }, []);
  return (
    <section style={{ position: 'relative', minHeight: '90vh', overflow: 'hidden', paddingBottom: '14vh' }}>
      <div style={{ position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)', height: '80vh', display: 'flex', alignItems: 'flex-end', zIndex: 1 }}>
        <img src="assets/website-hand.png" alt="" style={{ height: '100%', width: 'auto', objectFit: 'contain', objectPosition: 'bottom center', filter: 'drop-shadow(0 24px 60px rgba(0,0,0,0.12))', animation: 'heroRise 1.4s var(--ease-out) both' }} />
      </div>
      <div className="bm-mist" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '50vh', zIndex: 3, pointerEvents: 'none' }} />
      <div className="wrap" style={{ position: 'absolute', left: 0, right: 0, top: '64vh', zIndex: 10, display: 'flex', justifyContent: 'space-between', gap: 40, flexWrap: 'wrap' }}>
        <div>
          <div className="eyebrow" style={{ marginBottom: 12 }}>Biomarkr</div>
          <div style={{ fontSize: 'clamp(26px,3vw,34px)', fontWeight: 300, lineHeight: 1.25, letterSpacing: '-0.02em' }}>Immune monitoring</div>
          <div className="eyebrow" style={{ marginTop: 10 }}>For biological intelligence</div>
        </div>
        <div style={{ width: 360, maxWidth: '100%' }}>
          <div className="eyebrow" style={{ marginBottom: 12 }}>Our mission is to</div>
          <div style={{ position: 'relative', height: '2.6em' }}>
            {lines.map((l, idx) => (
              <div key={idx} style={{ position: 'absolute', top: 0, left: 0, fontSize: 'clamp(24px,2.6vw,30px)', fontWeight: 300, lineHeight: 1.25, letterSpacing: '-0.02em', opacity: i === idx ? 1 : 0, transform: i === idx ? 'translateY(0)' : 'translateY(16px)', transition: 'opacity .6s var(--ease-out), transform .6s var(--ease-out)' }}>{l}</div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   HERO CONCEPT 02 — Editorial statement + device
   ============================================================ */
function HeroStatement() {
  return (
    <section style={{ position: 'relative', minHeight: '88vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', overflow: 'hidden', padding: '14vh 8% 0' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 70% 60% at 50% 64%, var(--surface-raised) 0%, var(--surface-page) 70%)', zIndex: 0 }} />
      <div style={{ position: 'relative', zIndex: 2, maxWidth: 1000 }}>
        <div className="eyebrow" style={{ marginBottom: 26 }}>Proactive healthcare · silicon photonics</div>
        <h1 style={{ margin: 0, fontSize: 'clamp(44px,8vw,108px)', fontWeight: 300, letterSpacing: '-0.035em', lineHeight: 0.98 }}>
          From reactive<br/>to <span className="serif" style={{ fontWeight: 300, fontStyle: 'italic' }}>proactive.</span>
        </h1>
        <p className="lead" style={{ maxWidth: 580, margin: '32px auto 0', color: 'var(--text-secondary)' }}>
          A laboratory-grade immunoassay on a chip the size of a fingernail. A five-cytokine panel from a finger-prick, in under ten minutes.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 34, flexWrap: 'wrap' }}>
          <a className="btn btn-primary" href="technology.html">Explore the technology <ArrowRight/></a>
          <a className="btn btn-ghost" href="inflammation.html">Why inflammation</a>
        </div>
      </div>
      <img src="assets/device-reader.png" alt="Q-SENS reader" style={{ position: 'relative', zIndex: 2, width: 'min(560px,80%)', marginTop: 'clamp(24px,5vh,64px)', filter: 'drop-shadow(0 30px 60px rgba(0,0,0,0.14))', animation: 'heroRise 1.3s var(--ease-out) both' }} />
    </section>
  );
}

/* ============================================================
   HERO CONCEPT 03 — The signal (data forward)
   ============================================================ */
function HeroSignal() {
  return (
    <section style={{ position: 'relative', minHeight: '84vh', display: 'flex', alignItems: 'center', padding: '12vh 0 8vh' }}>
      <div className="wrap" style={{ display: 'grid', gridTemplateColumns: 'minmax(320px,1fr) minmax(360px,1.05fr)', gap: 'clamp(40px,6vw,90px)', alignItems: 'center' }}>
        <div>
          <div className="eyebrow" style={{ marginBottom: 22 }}>Immune monitoring</div>
          <h1 style={{ margin: 0, fontSize: 'clamp(38px,5vw,64px)', fontWeight: 300, letterSpacing: '-0.03em', lineHeight: 1.04 }}>
            Your immune system is talking. <span style={{ color: 'var(--text-tertiary)' }}>We made it measurable.</span>
          </h1>
          <p className="lead" style={{ maxWidth: 480, marginTop: 26, color: 'var(--text-secondary)' }}>
            Biomarkr reads a five-cytokine panel from a finger-prick in ten minutes — turning a single snapshot into a personal immune trajectory.
          </p>
          <div style={{ display: 'flex', gap: 12, marginTop: 32, flexWrap: 'wrap' }}>
            <a className="btn btn-primary" href="cytokine.html">See the model <ArrowRight/></a>
            <a className="btn btn-ghost" href="technology.html">How it works</a>
          </div>
        </div>
        <Card padding="lg" elevation="float" style={{ background: 'var(--surface-page)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 18 }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, letterSpacing: '0.04em' }}>IL-6 · Interleukin-6</div>
              <div style={{ fontSize: 11.5, color: 'var(--text-tertiary)', marginTop: 3 }}>14-day trajectory vs. personal baseline</div>
            </div>
            <Badge tone="caution" dot>Deviation</Badge>
          </div>
          <Trajectory width={520} height={210} lines={HERO_TRAJ} labels={['Day 1', '', '', '', '', '', '', '', '', '', 'Day 14']} />
          <div style={{ display: 'flex', gap: 20, marginTop: 16, fontSize: 11.5, color: 'var(--text-tertiary)', fontFamily: 'var(--font-mono)' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}><span style={{ width: 16, height: 2, background: 'var(--text-primary)' }} /> Measured</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}><span style={{ width: 16, height: 0, borderTop: '2px dashed var(--text-tertiary)' }} /> Baseline</span>
          </div>
        </Card>
      </div>
    </section>
  );
}

const HEROES = [
  { key: 'hand', label: 'The hand', node: HeroHand },
  { key: 'statement', label: 'Statement', node: HeroStatement },
  { key: 'signal', label: 'The signal', node: HeroSignal },
];

/* ---------- Hero switcher (review affordance) ---------- */
function HeroSwitcher({ value, onChange }) {
  return (
    <div style={{ position: 'fixed', left: 20, bottom: 20, zIndex: 150, display: 'flex', alignItems: 'center', gap: 8, padding: '8px 10px 8px 14px', background: 'var(--surface-overlay)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-pill)', boxShadow: 'var(--shadow-md)' }}>
      <span className="eyebrow" style={{ fontSize: 10 }}>Hero</span>
      <div style={{ display: 'flex', gap: 3 }}>
        {HEROES.map((h, i) => (
          <button key={h.key} onClick={() => onChange(h.key)} title={h.label}
            style={{ cursor: 'pointer', border: '1px solid ' + (value === h.key ? 'var(--border-strong)' : 'var(--border-default)'), background: value === h.key ? 'var(--text-primary)' : 'transparent', color: value === h.key ? 'var(--surface-page)' : 'var(--text-secondary)', borderRadius: 'var(--radius-pill)', fontSize: 12, fontWeight: 600, padding: '5px 11px', fontFamily: 'var(--font-mono)' }}>
            {String(i + 1).padStart(2, '0')}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------- Metric band ---------- */
function Metrics() {
  const stats = [
    ['25×', 'faster & cheaper than central-lab testing'],
    ['<10 min', 'from finger-prick to five-cytokine result'],
    ['32', 'biomarkers measurable per single chip'],
    ['97.5%', 'accuracy validated against Luminex'],
  ];
  return (
    <section className="hairline-top" style={{ padding: '5rem 0' }}>
      <div className="wrap" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '40px 32px' }}>
        {stats.map((s, i) => (
          <Reveal key={s[0]} delay={i * 80}>
            <div style={{ fontSize: 'clamp(44px,5vw,64px)', fontWeight: 300, letterSpacing: '-0.03em', lineHeight: 1 }} className="tabular">{s[0]}</div>
            <div className="prose" style={{ marginTop: 14, fontSize: 14.5, maxWidth: 220 }}>{s[1]}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- Teaser row (alternating) ---------- */
function Teaser({ eyebrow, title, body, href, cta, children, flip }) {
  return (
    <section className="hairline-top" style={{ padding: '6.5rem 0' }}>
      <div className="wrap" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(40px,6vw,88px)', alignItems: 'center' }}>
        <Reveal style={{ order: flip ? 2 : 1 }}>
          <Lockup eyebrow={eyebrow} title={title} />
          <div className="prose" style={{ marginTop: 24, maxWidth: 460 }}>{body}</div>
          <a className="btn btn-ghost" href={href} style={{ marginTop: 30 }}>{cta} <ArrowRight/></a>
        </Reveal>
        <Reveal delay={120} style={{ order: flip ? 1 : 2 }}>{children}</Reveal>
      </div>
    </section>
  );
}

/* ---------- Team ---------- */
function Team() {
  const team = [
    { src: 'assets/team-dylan.jpg', name: 'Dylan Brownstein', title: 'Chief Executive Officer', bio: 'Serial entrepreneur. Previously founded a VC-backed, AI-driven SaaS company. Former investor at Karcher Ventures.' },
    { src: 'assets/team-reuven.jpg', name: 'Dr. Reuven Duer, PhD', title: 'Chief Science Officer', bio: 'Inventor of the Q-SENS platform. PhD in Physics, Technion. 22 issued US patents. Led BARDA-funded prototype development.' },
    { src: 'assets/team-aren.jpg', name: 'Dr. Aren Giske, MD', title: 'Chief Operating Officer', bio: 'Twice-appointed medical director. Board member, Kadlec Medical Center. Occupational & Environmental Medicine specialist.' },
  ];
  return (
    <section className="hairline-top" style={{ padding: '6.5rem 0' }}>
      <div className="wrap">
        <Reveal><Lockup eyebrow="Our" title="Team" sub="A founder team spanning silicon photonics, medicine, and company building — backed by an ISO 13485 manufacturing partner and an IQVIA regulatory team." /></Reveal>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '40px 36px', marginTop: 56 }}>
          {team.map((m, i) => (
            <Reveal key={m.name} delay={i * 90}>
              <div style={{ display: 'flex', gap: 18, alignItems: 'flex-start' }}>
                <Avatar src={m.src} name={m.name} size="lg" />
                <div>
                  <div style={{ fontSize: 16, fontWeight: 600 }}>{m.name}</div>
                  <div style={{ fontSize: 13.5, fontWeight: 500, color: 'var(--text-secondary)', marginBottom: 8 }}>{m.title}</div>
                  <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: 'var(--text-secondary)' }}>{m.bio}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Device showcase ---------- */
function DeviceShowcase() {
  return (
    <section style={{ position: 'relative', minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', padding: '6rem 8%', background: 'radial-gradient(ellipse at center, var(--surface-page) 0%, var(--surface-raised) 36%, var(--grey-200) 56%, var(--surface-page) 84%)' }}>
      <h2 style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', fontSize: 'clamp(4rem,13vw,12rem)', fontWeight: 300, opacity: 0.16, textAlign: 'center', lineHeight: 1.5, letterSpacing: '-0.03em', margin: 0, zIndex: 1, pointerEvents: 'none' }}>Lab-grade.<br/>Fingernail-sized.</h2>
      <img src="assets/device-reader.png" alt="Q-SENS reader" style={{ position: 'relative', zIndex: 2, maxWidth: 720, width: '100%' }} />
    </section>
  );
}

/* ---------- CTA ---------- */
function CTA() {
  return (
    <section style={{ background: 'var(--surface-inverse)', color: 'var(--text-inverse)', padding: '7rem 8%' }}>
      <div style={{ maxWidth: 1240, margin: '0 auto', display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 48, alignItems: 'center' }}>
        <div>
          <span className="rule" style={{ background: 'var(--white)', marginBottom: 24 }} />
          <h2 style={{ margin: 0, fontSize: 'clamp(32px,4.4vw,52px)', fontWeight: 300, letterSpacing: '-0.025em', lineHeight: 1.08, color: 'var(--white)' }}>Biomarkr is what proactive healthcare actually looks like.</h2>
        </div>
        <div>
          <p style={{ fontSize: 16, lineHeight: 1.8, color: 'var(--grey-250)', marginTop: 0 }}>We're partnering with pharma and biotech for research programs, and meeting investors for our seed round. If immune trajectory is the missing layer, let's talk.</p>
          <div style={{ display: 'flex', gap: 12, marginTop: 26, flexWrap: 'wrap' }}>
            <a className="btn" href="mailto:dylan@biomarkr.health" style={{ background: 'var(--white)', color: 'var(--black)' }}>Request a conversation <ArrowRight/></a>
            <a className="btn" href="practice.html" style={{ border: '1px solid var(--paper-a12)', color: 'var(--white)' }}>See it in practice</a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   PAGE
   ============================================================ */
function HomePage() {
  const [hero, setHero] = React.useState(() => { try { return localStorage.getItem('bm-hero') || 'statement'; } catch (e) { return 'statement'; } });
  React.useEffect(() => { try { localStorage.setItem('bm-hero', hero); } catch (e) {} }, [hero]);
  const HeroNode = (HEROES.find((h) => h.key === hero) || HEROES[1]).node;
  return (
    <div>
      <SiteHeader active="home" />
      <HeroNode />
      {/* Thesis */}
      <section className="hairline-top" style={{ padding: '6.5rem 0' }}>
        <div className="wrap column">
          <Reveal><Lockup eyebrow="Our" title="Thesis" /></Reveal>
          <Reveal delay={80}>
            <p className="lead" style={{ marginTop: 36 }}>The future of healthcare is proactive, continuous, and personalized — diseases caught before they become harmful.</p>
            <div className="prose" style={{ marginTop: 22 }}>
              <p>We believe inflammation holds the key. The WHO ranks chronic inflammation as the greatest threat to human health globally — <strong>three out of five people</strong> die from inflammation-driven conditions. Yet it's managed reactively: a flare presents, a treatment is adjusted, and damage has already occurred.</p>
              <p>The CGM transformed diabetes not because glucose was a new biomarker, but because frequency turned a snapshot into a trajectory. <strong>Biomarkr does the same for the immune system.</strong></p>
            </div>
          </Reveal>
        </div>
      </section>
      <Metrics />
      <Teaser eyebrow="Technology" title="Hardware" href="technology.html" cta="Inside the chip"
        body={<React.Fragment><p style={{ marginTop: 0 }}>We miniaturized a laboratory-grade immunoassay onto a silicon photonic chip the size of a fingernail — <strong>ELISA on a chip</strong>, manufactured at semiconductor scale.</p><p>Single pg/mL sensitivity in whole blood, no centrifuge, no cold chain, no lab.</p></React.Fragment>}>
        <img src="assets/device-reader.png" alt="Q-SENS reader" style={{ width: '100%', maxWidth: 460, margin: '0 auto', display: 'block', filter: 'drop-shadow(0 24px 50px rgba(0,0,0,0.12))' }} />
      </Teaser>
      <Teaser flip eyebrow="Technology" title="Software" href="cytokine.html" cta="Open the model"
        body={<React.Fragment><p style={{ marginTop: 0 }}><strong>AI that gets smarter with every test.</strong> A single cytokine value is meaningless without context — it depends on your baseline, age, stress, and time of day.</p><p>We build personalized immune intelligence from high-frequency longitudinal data, measured against your unique baseline.</p></React.Fragment>}>
        <div style={{ display: 'grid', gap: 14 }}>
          <BiomarkerReadout marker="IL-6" name="Interleukin-6" value="22" status="elevated" series={[8, 9, 7, 10, 12, 18, 22]} />
          <BiomarkerReadout marker="TNF-α" name="Tumor Necrosis Factor" value="9.3" status="watch" series={[7, 7, 8, 8, 9, 9, 9.3]} />
          <BiomarkerReadout marker="IL-10" name="Interleukin-10" value="4.1" status="low" series={[6, 5.5, 5, 4.8, 4.4, 4.2, 4.1]} />
        </div>
      </Teaser>
      <DeviceShowcase />
      {/* In practice teaser */}
      <section className="hairline-top" style={{ padding: '6.5rem 0' }}>
        <div className="wrap">
          <Reveal><Lockup eyebrow="In practice" title="What it looks like" sub="Illustrative scenarios that show how a cytokine trajectory changes a decision — at 2 AM in an ED, and on a Monday morning at home." /></Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: 24, marginTop: 52 }}>
            {[
              { tag: 'Emergency · biothreat', title: 'The hour that mattered', body: 'A returning traveler with hours-old fever. PCR is days from reliable — but a cytokine trajectory paired with a flat procalcitonin rules out bacterial sepsis and triggers isolation 18 hours early.', href: 'practice.html#ebola' },
              { tag: 'Chronic · at home', title: 'The space between flares', body: "A 23-year-old managing Crohn's switches biologics. Four weeks in, her weekly read shows TNF-α falling and IL-10 rising — her doctor calls it working, three months before symptoms would.", href: 'practice.html#ibd' },
            ].map((c, i) => (
              <Reveal key={c.title} delay={i * 100}>
                <a href={c.href} style={{ textDecoration: 'none', display: 'block', height: '100%' }}>
                  <Card padding="lg" interactive style={{ height: '100%' }}>
                    <span className="pill-tag">{c.tag}</span>
                    <h3 style={{ fontSize: 24, fontWeight: 300, letterSpacing: '-0.02em', margin: '20px 0 12px' }}>{c.title}</h3>
                    <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.7, color: 'var(--text-secondary)' }}>{c.body}</p>
                    <div style={{ marginTop: 20, display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13.5, fontWeight: 500 }}>Read the scenario <ArrowRight size={15}/></div>
                  </Card>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <Team />
      <CTA />
      <SiteFooter />
      <HeroSwitcher value={hero} onChange={setHero} />
    </div>
  );
}

window.HomePage = HomePage;
