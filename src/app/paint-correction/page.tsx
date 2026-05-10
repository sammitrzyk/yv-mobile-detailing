import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Phone } from "lucide-react";
import { FloatingQuoteBtn } from "@/components/floating-quote-btn";
import { LocationSection } from "@/components/location-section";

export const metadata: Metadata = {
  title: "Paint Correction — YV Detail | Lemoyne, PA",
  description:
    "Professional paint correction in Lemoyne, PA. Single-stage and two-step correction packages include full interior detail, exterior prep, and ceramic protection.",
};

const defects = [
  { num: "01", name: "Swirl Marks",      body: "Circular wash marks that show up under sunlight or shop lighting." },
  { num: "02", name: "Light Scratches",  body: "Surface-level clear coat marks that can often be reduced through polishing." },
  { num: "03", name: "Water Spots",      body: "Mineral deposits that can bond to paint or glass and dull the finish." },
  { num: "04", name: "Oxidation & Haze", body: "Cloudy, faded-looking paint that has lost gloss and depth." },
  { num: "05", name: "Buffer Trails",    body: "Holograms or machine marks left behind by poor polishing." },
  { num: "06", name: "Dull Clear Coat",  body: "Paint that looks flat even when the vehicle is clean." },
];

const included = [
  "Full interior detail",
  "Exterior hand wash and bug removal",
  "Clay bar and paint decontamination",
  "Machine paint correction",
  "Gloss enhancement and defect reduction",
  "Ceramic protection after correction",
  "Shop service for proper lighting and controlled conditions",
];

const levels = [
  {
    badge: "Level 1",
    title: "Single-Stage Polish",
    bestFor: "Light haze, light swirls, and improving gloss.",
    desc: "A single polishing step designed to clean up the finish, improve clarity, and bring back more depth.",
    pairing: "Commonly paired with 1-Year Ceramic.",
    featured: false,
  },
  {
    badge: "Level 2",
    title: "Two-Step Correction",
    bestFor: "Heavier swirl marks, dull paint, oxidation, buffer trails, and stronger clarity improvement.",
    desc: "A deeper correction process using compound and polish to improve defects more aggressively before protection.",
    pairing: "Commonly paired with 5-Year Ceramic.",
    featured: true,
  },
];

const bridgeSteps = [
  { num: "01", title: "Full Detail Prep",   desc: "Interior and exterior are cleaned before correction begins." },
  { num: "02", title: "Paint Correction",   desc: "The paint is polished to improve clarity, gloss, and visible defects." },
  { num: "03", title: "Ceramic Protection", desc: "Ceramic is applied after correction to help maintain the finish." },
];

const cannotFix = [
  "Deep scratches may only be reduced",
  "Rock chips are not corrected by polishing",
  "Failing clear coat cannot be restored with correction",
  "Some defects require repaint or body repair",
];

export default function PaintCorrectionPage() {
  return (
    <>
      <FloatingQuoteBtn />

      {/* ── S1 HERO ──────────────────────────────────────────────────────────── */}
      <section className="cc2-hero">
        <div className="cc2-hero-photo">
          <video
            src="/uploads/yonibuff.MOV"
            autoPlay
            muted
            loop
            playsInline
            className="cc2-hero-video"
          />
        </div>
        <div className="cc2-hero-overlay" />
        <div className="cc2-hero-rule-top" />

        <div className="cc2-hero-content">
          <div className="cc2-hero-eyebrow-row animate-fade-up-1">
            <span className="yvd-rule" />
            <span className="cc2-hero-eyebrow">Paint Correction · Lemoyne, PA</span>
          </div>
          <h1 className="cc2-hero-h1 animate-fade-up-2">
            Restore gloss,<br />clarity, and depth.
          </h1>
          <p className="cc2-hero-sub animate-fade-up-3">
            Swirl marks, haze, light scratches, oxidation, and buffer trails can make clean
            paint still look dull. Paint correction refines the clear coat to improve
            reflection, depth, and overall finish before protection goes on.
          </p>
          <div className="cc2-hero-actions animate-fade-up-4">
            <Link href="/contact" className="yvd-btn-primary">
              REQUEST PAINT CORRECTION QUOTE
            </Link>
            <a href="#defects" className="yvd-btn-outline cc2-hero-btn-secondary">
              SEE WHAT IT FIXES
            </a>
          </div>
          <p className="cc2-hero-trust animate-fade-up-5">
            117+ Five-Star Reviews &nbsp;·&nbsp; Full Detail Included &nbsp;·&nbsp; Ceramic Protection Available
          </p>
        </div>
      </section>

      {/* ── S2 WHAT IT FIXES ─────────────────────────────────────────────────── */}
      <section id="defects" className="pc2-defects-section">
        <div className="pc2-defects-bg" aria-hidden="true">
          <Image
            src="/uploads/swirl.jpeg"
            alt=""
            fill
            className="pc2-defects-bg-img"
            sizes="100vw"
          />
          <div className="pc2-defects-bg-overlay" />
        </div>

        <div className="pc2-defects-inner">
          <div className="pc2-defects-header">
            <div className="cc3-bridge-eyebrow-row">
              <span className="yvd-rule" />
              <span className="yvd-eyebrow">What It Fixes</span>
            </div>
            <h2 className="cc3-bridge-heading">
              When clean paint still<br />does not look clean.
            </h2>
            <p className="pc2-defects-intro">
              Some paint problems do not come off with a normal wash or wax. They sit in the
              clear coat and affect the way light reflects off the surface.
            </p>
          </div>

          <div className="pc2-defects-grid">
            {defects.map((d) => (
              <div key={d.num} className="pc2-defect-cell">
                <span className="pc2-defect-num">{d.num}</span>
                <div className="pc2-defect-title">{d.name}</div>
                <p className="pc2-defect-body">{d.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── S3 HOW IT WORKS ──────────────────────────────────────────────────── */}
      <section className="cc3-bridge-section">
        <div className="cc3-bridge-bg" aria-hidden="true">
          <Image
            src="/uploads/vssharp.jpg"
            alt=""
            fill
            className="cc3-bridge-bg-img"
            sizes="100vw"
            style={{ objectPosition: "center center" }}
          />
          <div className="cc3-bridge-bg-overlay" />
        </div>
        <div className="cc3-bridge-inner">
          <div className="cc3-bridge-eyebrow-row">
            <span className="yvd-rule" />
            <span className="yvd-eyebrow">How It Works</span>
          </div>
          <h2 className="cc3-bridge-heading">
            Correction happens in the clear coat.
          </h2>
          <p className="cc3-bridge-body">
            Most visible swirls, haze, and light scratches sit in the clear coat — the
            transparent layer above the color. Paint correction uses machine polishing to
            carefully refine that surface so light reflects more evenly.
          </p>
          <p className="cc3-bridge-support">
            The goal is not to hide defects with wax. The goal is to improve the paint surface itself.
          </p>
        </div>
      </section>

      {/* ── S4 UNDER THE LIGHTS ──────────────────────────────────────────────── */}
      <section className="cc2-benefit-section">
        <div className="cc2-benefit-img-col">
          <Image
            src="/uploads/camaroblue.jpg"
            alt="Detailer inspecting paint under shop hex lights — YV Detail"
            fill
            className="cc2-benefit-img"
            style={{ objectFit: "cover", objectPosition: "center 30%" }}
            sizes="(max-width: 900px) 100vw, 58vw"
          />
          <div className="cc2-benefit-img-overlay" />
        </div>
        <div className="cc2-benefit-copy-col">
          <div className="cc2-benefit-eyebrow-row">
            <span className="yvd-rule" />
            <span className="yvd-eyebrow">Under the Lights</span>
          </div>
          <h2 className="cc2-benefit-heading">
            The defects show up before the correction begins.
          </h2>
          <p className="cc2-benefit-body">
            Paint correction starts with inspection. Under proper lighting, swirl marks, haze,
            water spots, and buffer trails become easier to see, which helps determine how much
            correction the paint actually needs.
          </p>
          <p className="cc2-benefit-secondary">
            Some vehicles only need a single-stage polish. Others need a deeper two-step
            correction for better clarity and defect reduction.
          </p>
          <Link href="/contact" className="yvd-btn-outline cc2-benefit-cta">
            Request Paint Correction Quote
          </Link>
        </div>
      </section>

      {/* ── S5 WHAT'S INCLUDED ───────────────────────────────────────────────── */}
      <section className="cc5p-section">
        <div className="cc5p-bg">
          <Image
            src="/uploads/mateials.jpeg"
            alt=""
            fill
            className="cc5p-bg-img"
            sizes="100vw"
            aria-hidden="true"
          />
          <div className="cc5p-overlay" />
          <div className="cc5p-vignette" />
        </div>

        <div className="pc2-included-inner">
          <div>
            <div className="cc5p-eyebrow-row">
              <span className="yvd-rule" />
              <span className="yvd-eyebrow">What&apos;s Included</span>
            </div>
            <h2 className="cc5p-h2" style={{ maxWidth: "420px" }}>
              More than<br />
              <span className="cc5p-h2-red">polishing the paint.</span>
            </h2>
            <p className="cc5p-subhead">
              Paint correction is done as part of a full vehicle reset. Before correction
              begins, the vehicle is cleaned and prepped. After correction, ceramic protection
              is applied to help protect the improved finish.
            </p>
            <Link href="/contact" className="yvd-btn-primary" style={{ display: "inline-flex" }}>
              REQUEST PAINT CORRECTION QUOTE
            </Link>
          </div>

          <ul className="pc2-included-list">
            {included.map((item) => (
              <li key={item} className="pc2-included-item">
                <CheckCircle2 size={13} className="pc2-included-check" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── S6 CORRECTION LEVELS ─────────────────────────────────────────────── */}
      <section className="cc5p-section" id="levels">
        <div className="cc5p-bg">
          <Image
            src="/uploads/2024-10-20.jpg"
            alt=""
            fill
            className="cc5p-bg-img"
            sizes="100vw"
            aria-hidden="true"
            style={{ objectPosition: "center 40%" }}
          />
          <div className="cc5p-overlay" />
          <div className="cc5p-vignette" />
        </div>

        <div className="pc2-levels-inner">
          <div className="cc5p-eyebrow-row">
            <span className="yvd-rule" />
            <span className="yvd-eyebrow">Correction Levels</span>
          </div>
          <h2 className="cc5p-h2" style={{ marginBottom: "0.75rem" }}>
            The right level depends<br />
            <span className="cc5p-h2-red">on the paint.</span>
          </h2>
          <p className="cc5p-subhead">
            Some vehicles need a light gloss enhancement. Others need deeper correction to
            reduce heavier swirls, haze, oxidation, or buffer trails. We recommend the level
            based on the paint condition and the result you want.
          </p>

          <div className="pc2-levels-grid">
            {levels.map((level) => (
              <div
                key={level.title}
                className={`pc2-level-card${level.featured ? " pc2-level-card--featured" : ""}`}
              >
                <div className="pc2-level-header">
                  <span style={{
                    fontFamily: "var(--font-outfit)",
                    fontSize: "10px",
                    fontWeight: 700,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase" as const,
                    padding: "4px 10px",
                    background: level.featured ? "rgba(196,28,28,0.12)" : "rgba(255,255,255,0.04)",
                    color: level.featured ? "rgba(220,80,80,0.95)" : "#605A54",
                    border: level.featured ? "1px solid rgba(196,28,28,0.28)" : "1px solid rgba(255,255,255,0.08)",
                    alignSelf: "flex-start" as const,
                  }}>
                    {level.badge}
                  </span>
                  <h3 className="pc2-level-title">{level.title}</h3>
                </div>
                <div className={`pc2-level-divider${level.featured ? " pc2-level-divider--accent" : ""}`} />
                <div className="pc2-level-body">
                  <div>
                    <div className="pc2-level-best-label">Best for</div>
                    <p className="pc2-level-best-text">{level.bestFor}</p>
                  </div>
                  <p className="pc2-level-desc">{level.desc}</p>
                  <p className="pc2-level-pairing">{level.pairing}</p>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: "2.5rem" }}>
            <Link href="/contact" className="yvd-btn-primary">
              REQUEST PAINT CORRECTION QUOTE
            </Link>
          </div>
        </div>
      </section>

      {/* ── S7 CORRECTION + PROTECTION ───────────────────────────────────────── */}
      <section className="cc3-bridge-section">
        <div className="cc3-bridge-bg" aria-hidden="true">
          <Image
            src="/uploads/redbead.jpg"
            alt=""
            fill
            className="cc3-bridge-bg-img"
            sizes="100vw"
            style={{ objectPosition: "center 60%" }}
          />
          <div className="cc3-bridge-bg-overlay" />
        </div>

        <div className="pc2-bridge-inner">
          <div className="cc3-bridge-eyebrow-row">
            <span className="yvd-rule" />
            <span className="yvd-eyebrow">Correction + Protection</span>
          </div>
          <h2 className="cc3-bridge-heading">
            Correct the finish.<br />Then protect it.
          </h2>
          <p className="cc3-bridge-body">
            Paint correction improves gloss, clarity, swirl marks, haze, and light defects in
            the clear coat. Ceramic coating is applied after correction to help protect the
            improved finish and make the vehicle easier to maintain.
          </p>
          <p className="cc3-bridge-support">
            That is why YV paint correction packages are built as full ceramic details — the
            vehicle is cleaned, corrected, and protected together.
          </p>

          <div className="pc2-steps-grid">
            {bridgeSteps.map((s) => (
              <div key={s.num} className="pc2-step-block">
                <span className="pc2-step-num">{s.num}</span>
                <div className="pc2-step-title">{s.title}</div>
                <p className="pc2-step-desc">{s.desc}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: "3rem" }}>
            <Link
              href="/ceramic-coating"
              className="yvd-btn-outline"
              style={{ borderColor: "#2a2a2a", color: "var(--foreground)" }}
            >
              More Info on Ceramic Coating
            </Link>
          </div>
        </div>
      </section>

      {/* ── S8 WHAT IT CANNOT FIX ────────────────────────────────────────────── */}
      <section className="pc2-cannot-section">
        <div className="pc2-cannot-inner">
          <div>
            <div className="cc2-eyebrow-row">
              <span className="yvd-rule" />
              <span className="yvd-eyebrow">Realistic Expectations</span>
            </div>
            <h2 className="cc2-section-h2">
              Not every scratch<br />
              <span className="cc2-red">can be polished out.</span>
            </h2>
            <p className="pc2-cannot-body">
              If a scratch goes through the clear coat or catches your fingernail, correction
              may reduce how noticeable it is, but it may not fully remove it. Deep chips,
              peeling clear coat, severe paint failure, and body damage usually need repair or
              repainting.
            </p>
            <p className="pc2-cannot-support">
              The goal is to safely improve the finish without chasing defects that should not be removed.
            </p>
          </div>

          <ul className="pc2-cannot-list">
            {cannotFix.map((item) => (
              <li key={item} className="pc2-cannot-item">
                <span className="pc2-cannot-dash">—</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <LocationSection />

      {/* ── S9 FINAL CTA ────────────────────────────────────────────────────── */}
      <section className="cc2-cta-section">
        <div className="cc2-cta-photo">
          <Image
            src="/uploads/2021-01-17-1.jpg"
            alt="Paint correction result — restored gloss and clarity"
            fill
            className="object-cover"
            style={{ objectPosition: "center 40%" }}
            sizes="100vw"
          />
        </div>
        <div className="cc2-cta-overlay" />

        <div className="cc2-cta-content">
          <div className="cc2-cta-copy">
            <span className="yvd-eyebrow">Ready for a Paint Check?</span>
            <h2 className="cc2-cta-h2">
              NOT SURE HOW MUCH<br />
              <span className="cc2-red">CORRECTION</span><br />
              YOUR PAINT NEEDS?
            </h2>
            <p className="cc2-body-text cc2-cta-body-text">
              Send photos or request an inspection. We&apos;ll recommend the right correction
              level based on your paint condition, goals, and whether ceramic protection makes
              sense for your vehicle.
            </p>
          </div>

          <div className="cc2-cta-actions">
            <Link href="/contact" className="yvd-btn-primary">
              REQUEST PAINT CORRECTION QUOTE
            </Link>
            <a href="tel:+12232892022" className="cc2-cta-phone-link">
              <Phone size={14} />
              CALL NOW — (223) 289-2022
            </a>
            <p className="cc2-cta-note">Photos help us recommend the right level faster.</p>
          </div>
        </div>
      </section>
    </>
  );
}
