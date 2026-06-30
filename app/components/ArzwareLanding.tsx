"use client";

import { useEffect, useState } from "react";

const navItems = [
  { label: "Direction", href: "#direction" },
  { label: "Market", href: "#market" },
  { label: "Model", href: "#model" },
  { label: "Impact", href: "#impact" },
  { label: "Contact", href: "#contact" },
] as const;

const services = [
  ["Business diagnosis", "Find the real friction behind the request before building anything."],
  ["Business connections", "Connect companies with trusted partners, mentors, startups, and support."],
  ["Growth websites", "Websites and pages built for trust, lead capture, and clear action."],
  ["CRM-lite systems", "Simple customer and inquiry tracking without enterprise complexity."],
  ["Dashboards", "Make operations, tasks, leads, and bottlenecks visible."],
  ["Automation + AI agents", "Reduce repetitive work while keeping human review in control."],
] as const;

const stats = [
  ["91.6%", "internet penetration in Lebanon", "A digitally reachable market already exists."],
  ["93–95%", "of enterprises are SMEs", "Small and medium businesses are the core opportunity."],
  ["22.7%", "youth unemployment, ages 15–24", "Youth need real project experience to become job-ready."],
] as const;

const method = [
  ["01", "Diagnose", "Understand what is blocking growth: follow-up, trust, visibility, operations, or connections."],
  ["02", "Connect", "Bring the right partners, mentors, startups, service providers, or youth support around the business."],
  ["03", "Build", "Create the smallest useful digital system: website, CRM-lite tool, dashboard, automation, or AI agent."],
  ["04", "Improve", "Measure what changed, refine the system, and grow step by step."],
] as const;

const outcomes = [
  "Businesses supported",
  "Youth trained",
  "Systems delivered",
  "Portfolio pieces created",
  "Time saved for clients",
  "Business problems solved",
] as const;

function ArrowIcon() {
  return <svg className="arrow" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11m0 0-4-4m4 4-4 4" /></svg>;
}

function LogoMark() {
  return <span className="brand-mark" aria-hidden="true"><svg viewBox="0 0 36 36"><path d="M18 3 31 10.5v15L18 33 5 25.5v-15L18 3Z"/><path d="m11.8 23 6.2-13.7L24.2 23h-3.1l-1-2.5h-4.2l-1 2.5h-3.1Zm5-4.8h2.4L18 15.1l-1.2 3.1Z"/></svg></span>;
}

function Button({ children, href, variant = "primary" }: { children: React.ReactNode; href: string; variant?: "primary" | "secondary" }) {
  return <a className={`btn ${variant === "secondary" ? "btn-secondary" : "btn-primary"}`} href={href}>{children}<ArrowIcon /></a>;
}

function SectionHeader({ eyebrow, title, body, dark = false }: { eyebrow: string; title: string; body?: string; dark?: boolean }) {
  return <div className="section-header direct-header" data-reveal><p className="eyebrow"><span />{eyebrow}</p><h2>{title}</h2>{body ? <p className={dark ? "section-body on-dark" : "section-body"}>{body}</p> : null}</div>;
}

function EcosystemVisual() {
  return <div className="ecosystem-visual" data-reveal aria-label="Arzware ecosystem model">
    <div className="eco-node eco-business"><strong>Businesses</strong><span>growth needs</span></div>
    <div className="eco-node eco-youth"><strong>Youth</strong><span>real experience</span></div>
    <div className="eco-node eco-partners"><strong>Partners</strong><span>trusted support</span></div>
    <div className="eco-center"><LogoMark /><strong>Arzware</strong><span>diagnosis · connection · delivery · supervision</span></div>
  </div>;
}

function SystemMockup() {
  return <div className="new-system-mockup" data-reveal aria-label="Digital system preview">
    <div className="mock-card mock-card-main"><small>Business diagnosis</small><strong>Lead loss found</strong><span>Follow-up system needed</span></div>
    <div className="mock-card"><small>Connection</small><strong>Partner matched</strong><span>Trusted support</span></div>
    <div className="mock-card"><small>Digital tool</small><strong>CRM-lite + AI agent</strong><span>Human-reviewed workflow</span></div>
    <div className="mock-flow"><i /><i /><i /><i /></div>
  </div>;
}

export default function ArzwareLanding() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add("js");
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (reduced || !("IntersectionObserver" in window)) nodes.forEach((node) => node.classList.add("is-visible"));
    else {
      const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
      }), { threshold: 0.12, rootMargin: "0px 0px -80px" });
      nodes.forEach((node) => observer.observe(node));
      return () => { window.removeEventListener("scroll", onScroll); observer.disconnect(); };
    }
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return <>
    <a className="skip-link" href="#main">Skip to main content</a>
    <header className={scrolled ? "site-header is-scrolled" : "site-header"}>
      <nav className="nav shell" aria-label="Primary navigation">
        <a className="brand" href="#top"><LogoMark />Arzware</a>
        <button className="menu-button" type="button" aria-expanded={menuOpen} aria-controls="nav-links" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}><span/><span/><span/></button>
        <div className={menuOpen ? "nav-links is-open" : "nav-links"} id="nav-links">
          {navItems.map((item) => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>)}
          <a className="nav-cta" href="https://cal.com/arzware" target="_blank" rel="noreferrer">Book a Call</a>
        </div>
      </nav>
    </header>

    <main id="main">
      <section className="hero new-hero dark-section" id="top" aria-labelledby="hero-title">
        <div className="shell hero-layout">
          <div className="hero-copy" data-reveal>
            <p className="eyebrow"><span/>Business development · Digital innovation · Social impact</p>
            <h1 id="hero-title"><span>Connecting Businesses.</span><span>Building Futures.</span></h1>
            <p>Arzware turns real business problems into practical growth opportunities. We help SMEs diagnose what is blocking growth, connect with the right support, and build the digital systems they actually need.</p>
            <div className="hero-actions"><Button href="https://cal.com/arzware">Book a business diagnosis</Button><Button href="#direction" variant="secondary">See the new direction</Button></div>
          </div>
          <SystemMockup />
        </div>
      </section>

      <section className="direction-section" id="direction">
        <div className="shell split">
          <div data-reveal>
            <p className="eyebrow"><span/>New direction</p>
            <h2>More than a digital service provider.</h2>
            <p>Arzware is a business development and digital innovation company. We do not just sell websites or software; we diagnose the root cause of business friction, connect the right people around the problem, and build what is truly needed.</p>
            <p className="strong-line">Businesses connect and grow. Youth gain supervised experience. The local economy becomes stronger.</p>
          </div>
          <EcosystemVisual />
        </div>
      </section>

      <section className="market-section dark-section" id="market">
        <div className="shell">
          <SectionHeader eyebrow="Why this matters" title="Lebanon is connected. Businesses still need better systems." body="The market signal is clear: digital adoption is high, SMEs drive the economy, and youth need real work experience." dark />
          <div className="stat-grid">
            {stats.map(([value, label, copy]) => <article key={label} data-reveal><strong>{value}</strong><h3>{label}</h3><p>{copy}</p></article>)}
          </div>
          <p className="source-note">Sources: DataReportal 2025; Lebanon SME Strategy, Ministry of Economy / UNDP; World Bank / ILO 2023.</p>
        </div>
      </section>

      <section className="services-section" id="services">
        <div className="shell">
          <SectionHeader eyebrow="What Arzware does" title="We diagnose, connect, build, and improve." body="Every solution starts from a business problem, not a fixed menu of services." />
          <div className="service-list direct-list">
            {services.map(([title, copy], index) => <article key={title} data-reveal><span>{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{copy}</p></article>)}
          </div>
        </div>
      </section>

      <section className="process-section dark-section" id="model">
        <div className="shell">
          <SectionHeader eyebrow="Operating model" title="Diagnose → Connect → Build → Improve." body="A business may ask for a website, but the real problem may be lost leads, poor follow-up, no visibility, or missing connections." dark />
          <div className="timeline direct-timeline">
            {method.map(([number, title, copy]) => <article key={title} data-reveal><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}
          </div>
        </div>
      </section>

      <section className="impact-section" id="impact">
        <div className="shell split">
          <div data-reveal>
            <p className="eyebrow"><span/>Youth-powered impact</p>
            <h2>A sustainable ecosystem, not charity.</h2>
            <p>Youth contribute to scoped, supervised business and digital projects: research, testing, content drafting, data organization, simple development tasks, internal R&D, and client support.</p>
            <p>That gives youth portfolio evidence, professional communication habits, and job-ready discipline while businesses receive practical supervised support.</p>
          </div>
          <div className="impact-card" data-reveal>
            <h3>Triple win</h3>
            <ul>
              <li><strong>Businesses</strong><span>better systems, trusted connections, and growth support</span></li>
              <li><strong>Youth</strong><span>real project experience and career-ready skills</span></li>
              <li><strong>Economy</strong><span>stronger local capacity and practical digital inclusion</span></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="funder-section dark-section">
        <div className="shell">
          <SectionHeader eyebrow="For funders and partners" title="Help scale a model with measurable outcomes." body="Funding and partnerships help Arzware expand youth training, business outreach, supervision systems, lead-generating demos, and digital delivery infrastructure." dark />
          <div className="outcome-grid">
            {outcomes.map((item) => <article key={item} data-reveal><span>✓</span>{item}</article>)}
          </div>
          <div className="center-cta"><Button href="#contact">Partner with Arzware</Button></div>
        </div>
      </section>

      <section className="final-cta dark-section" id="contact">
        <div className="shell split">
          <div data-reveal>
            <p className="eyebrow"><span/>Start here</p>
            <h2>Bring the business problem. We will name the system.</h2>
            <p>Whether you are a business, funder, partner, mentor, startup, or youth applicant, Arzware starts with one question: what needs to work better?</p>
            <div className="hero-actions"><Button href="https://cal.com/arzware">Book a call</Button><Button href="mailto:arzware.lb@gmail.com" variant="secondary">Email Arzware</Button></div>
          </div>
          <div className="contact-panel" data-reveal>
            <LogoMark />
            <h3>Arzware</h3>
            <p>Business development through digital innovation and social impact.</p>
            <a href="https://arzware.net">arzware.net</a>
            <a href="mailto:arzware.lb@gmail.com">arzware.lb@gmail.com</a>
          </div>
        </div>
      </section>
    </main>

    <footer className="footer dark-section"><div className="shell footer-grid"><div><a className="brand" href="#top"><LogoMark />Arzware</a><p>Connecting Businesses. Building Futures.</p></div><div className="footer-links"><a href="#direction">Direction</a><a href="#market">Market</a><a href="#model">Model</a><a href="#impact">Impact</a><a href="mailto:arzware.lb@gmail.com">Email</a></div></div></footer>
  </>;
}
